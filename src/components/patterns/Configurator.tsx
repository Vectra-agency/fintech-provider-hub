'use client';

import { type FormEvent, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import {
  BUSINESS_IDS,
  BUSINESS_LABELS,
  LEAD_LIMITS,
  OPTIONS,
  PRODUCT_IDS,
  RECOMMENDED,
  VOLUMES,
  formatLead,
  parseLead,
  type BusinessId,
  type CalcLang,
  type OptionGroup,
  type ProductId,
} from '@/content/products';
import type { Dict } from '@/content/types';
import { track } from '@/lib/analytics';
import { PUNCT, TG_HANDLE, tgUrl } from '@/lib/i18n';
import { BusinessIcon, CheckIcon, TelegramIcon } from '@/components/ui/icons';

export type CalcProduct = { id: ProductId; name: string; short: string; terms: string; pts: readonly string[] };

export type ConfiguratorProps = {
  lang: CalcLang;
  labels: Dict['calc'];
  products: readonly CalcProduct[];
  privacyHref: string;
  /** product of the page the calculator sits on: ticked from the start */
  initialProduct?: ProductId;
  /** /build/?business=…&product=… preselects (the audience cases link there) */
  readQuery?: boolean;
};

type Opts = Partial<Record<ProductId, Record<string, string[]>>>;
type Form = { project: string; volume: number; contact: string; comment: string; website: string };
const EMPTY_FORM: Form = { project: '', volume: -1, contact: '', comment: '', website: '' };
const STEPS = 4;

const fill = (tpl: string, vars: Record<string, string | number>) => tpl.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ''));
const inPortfolioOrder = (ids: readonly ProductId[]) => PRODUCT_IDS.filter((id) => ids.includes(id));
const isBusiness = (v: string | null): v is BusinessId => !!v && (BUSINESS_IDS as readonly string[]).includes(v);
const isProduct = (v: string | null): v is ProductId => !!v && (PRODUCT_IDS as readonly string[]).includes(v);

// query string, read without useSearchParams (static export) and without a hydration mismatch
const noSubscribe = () => () => {};
const getSearch = () => window.location.search;
const getServerSearch = () => '';

/**
 * Calculator ("Build your fintech solution"): business → products → details → request.
 * The request goes to /api/lead (Vercel Function → the team's Telegram group). If that fails or isn't configured,
 * the visitor gets the request text to copy and send to us on Telegram (PRD §7.6 fallback).
 */
export function Configurator({ lang, labels: L, products, privacyHref, initialProduct, readQuery }: ConfiguratorProps) {
  const start = initialProduct ? [initialProduct] : [];
  const [step, setStep] = useState(0);
  const [business, setBusiness] = useState<BusinessId | null>(null);
  const [selected, setSelected] = useState<ProductId[]>(start);
  const [touched, setTouched] = useState(false);
  const [opts, setOpts] = useState<Opts>({});
  const [form, setForm] = useState<Form>(EMPTY_FORM);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<null | 'sent' | 'manual'>(null);
  const [manual, setManual] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fail'>('idle');

  const uid = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const manualRef = useRef<HTMLTextAreaElement>(null);
  const moved = useRef(false);

  // preselect from the query once it is known (adjusting state during render, not in an effect)
  const search = useSyncExternalStore(noSubscribe, getSearch, getServerSearch);
  const [appliedSearch, setAppliedSearch] = useState('');
  // a product from the query (the link of a product without a page) stays ticked like the page's own one
  const [queryProduct, setQueryProduct] = useState<ProductId | null>(null);
  if (readQuery && search !== appliedSearch) {
    setAppliedSearch(search);
    const q = new URLSearchParams(search);
    const b = q.get('business');
    const p = q.get('product');
    const fromQuery = isProduct(p) ? [p] : start;
    if (isBusiness(b)) {
      setBusiness(b);
      setSelected(inPortfolioOrder([...fromQuery, ...RECOMMENDED[b]]));
      setStep(1);
    } else if (isProduct(p)) {
      setSelected([p]);
      setQueryProduct(p);
    }
  }

  // after the visitor moves between steps: focus the new heading, bring the calculator into view
  useEffect(() => {
    if (!moved.current) return;
    headRef.current?.focus({ preventScroll: true });
    const root = rootRef.current;
    if (root && root.getBoundingClientRect().top < 0) {
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      root.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'auto' });
    }
  }, [step, done]);

  const byId = Object.fromEntries(products.map((p) => [p.id, p])) as Record<ProductId, CalcProduct>;
  const recommended = business ? RECOMMENDED[business] : [];

  const pickBusiness = (b: BusinessId) => {
    setBusiness(b);
    setError('');
    if (!touched) setSelected(inPortfolioOrder([...start, ...(queryProduct ? [queryProduct] : []), ...RECOMMENDED[b]]));
    track('calc_business', { business: b });
  };

  const toggleProduct = (id: ProductId) => {
    setTouched(true);
    setError('');
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : inPortfolioOrder([...s, id])));
  };

  const toggleOption = (id: ProductId, g: OptionGroup, choice: string) =>
    setOpts((o) => {
      const cur = o[id]?.[g.id] ?? [];
      const next = g.multi ? (cur.includes(choice) ? cur.filter((c) => c !== choice) : [...cur, choice]) : [choice];
      return { ...o, [id]: { ...o[id], [g.id]: next } };
    });

  const go = (n: number) => {
    if (n > step && step === 0 && !business) return setError(L.needBusiness);
    if (n > step && n >= 2 && !selected.length) return setError(L.needProduct);
    setError('');
    moved.current = true;
    setStep(n);
    track('calc_step', { step: n + 1 });
  };

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (k === 'contact') setError('');
  };

  const request = () =>
    parseLead({
      lang,
      page: window.location.pathname,
      business: business ?? 'other',
      products: selected.map((id) => ({ id, options: opts[id] ?? {} })),
      project: form.project,
      volume: form.volume,
      contact: form.contact,
      comment: form.comment,
    });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const r = request();
    if (!r) {
      setError(form.contact.trim() ? L.needProduct : L.contactReq);
      contactRef.current?.focus();
      return;
    }
    setSending(true);
    setError('');
    const props = { business: r.business, products: r.products.map((p) => p.id).join(',') };
    let ok = false;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 12_000);
      const res = await fetch('/api/lead/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...r, website: form.website }),
        signal: ctrl.signal,
      });
      clearTimeout(timer);
      ok = res.ok;
    } catch {
      ok = false;
    }
    setSending(false);
    moved.current = true;
    if (ok) {
      setDone('sent');
      track('calc_submit', { ...props, status: 'sent' });
    } else {
      setManual(formatLead(r, lang));
      setCopyStatus('idle');
      setDone('manual');
      track('calc_submit', { ...props, status: 'manual' });
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(manual);
      setCopyStatus('copied');
      track('copy_message', { topic: 'calculator' });
      return;
    } catch {
      /* Clipboard API missing or denied (in-app browsers, insecure context) */
    }
    const ta = manualRef.current;
    if (ta) {
      ta.focus();
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      if (ok) {
        setCopyStatus('copied');
        track('copy_message', { topic: 'calculator' });
        return;
      }
    }
    setCopyStatus('fail');
  };

  const reset = () => {
    moved.current = true;
    setDone(null);
    setStep(0);
    setBusiness(null);
    setSelected(start);
    setTouched(false);
    setOpts({});
    setForm(EMPTY_FORM);
  };

  const ids = { head: `${uid}-h`, project: `${uid}-p`, volume: `${uid}-v`, contact: `${uid}-c`, comment: `${uid}-m`, err: `${uid}-e` };
  const stepLabel = <span className="sr-only">{fill(L.stepOf, { n: step + 1, t: STEPS })}. </span>;
  const nextLabel = step === 1 && selected.length ? `${L.next} (${selected.length})` : L.next;

  const navButtons = (
    <div className="calc-nav">
      {step > 0 && (
        <button type="button" className="btn btn-outline btn-md" onClick={() => go(step - 1)}>
          <span className="btn-star-fill" aria-hidden="true" />
          <span className="btn-label">{L.back}</span>
        </button>
      )}
      {step < STEPS - 1 ? (
        <button type="button" className="btn btn-solid btn-md calc-next" onClick={() => go(step + 1)}>
          <span className="btn-solid-highlight" aria-hidden="true" />
          <span className="btn-label">{nextLabel}</span>
        </button>
      ) : (
        <button type="submit" className="btn btn-solid btn-md calc-next" disabled={sending}>
          <span className="btn-solid-highlight" aria-hidden="true" />
          <span className="btn-label">{sending ? L.sending : L.send}</span>
        </button>
      )}
    </div>
  );

  const errorLine = (
    <p id={ids.err} className="calc-error" role="status" aria-live="polite">
      {error}
    </p>
  );

  return (
    <div ref={rootRef} id={`${uid}-calc`} className="calc" data-step={done ?? step + 1}>
      <ol className="calc-steps">
        {L.steps.map((s, i) => {
          const on = done !== null || i <= step;
          const current = done === null && i === step;
          return (
            <li key={s} className={on ? 'is-on' : undefined} aria-current={current ? 'step' : undefined}>
              {done === null && i < step ? (
                <button type="button" onClick={() => go(i)}>
                  {s}
                </button>
              ) : (
                <span>{s}</span>
              )}
            </li>
          );
        })}
      </ol>

      {done === 'sent' && (
        <div className="calc-done">
          <span className="calc-done-icon" aria-hidden="true">
            <CheckIcon size={22} />
          </span>
          <h3 ref={headRef} tabIndex={-1} className="calc-q">
            {L.sentH}
          </h3>
          <p className="calc-hint">{L.sentP}</p>
          <button type="button" className="arrow-link mt-2" onClick={reset}>
            {L.again}
          </button>
        </div>
      )}

      {done === 'manual' && (
        <div className="flex flex-col gap-5">
          <div>
            <h3 ref={headRef} tabIndex={-1} className="calc-q">
              {L.manualH}
            </h3>
            <p className="calc-hint">{L.manualP}</p>
          </div>
          <textarea
            ref={manualRef}
            aria-label={L.manualH}
            rows={10}
            value={manual}
            onChange={(e) => {
              setManual(e.target.value);
              setCopyStatus('idle');
            }}
            className="lead-textarea calc-manual"
          />
          <div className="calc-nav">
            <button type="button" className="btn btn-outline btn-md flex-1" onClick={copy}>
              <span className="btn-star-fill" aria-hidden="true" />
              <span className="btn-label">{L.copy}</span>
            </button>
            <a href={tgUrl()} target="_blank" rel="noopener" className="btn btn-solid btn-md flex-1" data-ev="request_demo" data-placement="calculator">
              <span className="btn-solid-highlight" aria-hidden="true" />
              <span className="btn-label">
                <TelegramIcon size={16} />
                {L.open}
              </span>
            </a>
          </div>
          <p className={`lead-status ${copyStatus === 'fail' ? 'is-fail' : ''}`} role="status" aria-live="polite">
            {copyStatus === 'copied' ? `${L.copied} ✓` : copyStatus === 'fail' ? L.copyFail : ''}
          </p>
          <button
            type="button"
            className="arrow-link self-start"
            onClick={() => {
              moved.current = true;
              setDone(null);
            }}
          >
            {L.edit}
          </button>
        </div>
      )}

      {done === null && step === 0 && (
        <div className="flex flex-col gap-5">
          <h3 ref={headRef} id={ids.head} tabIndex={-1} className="calc-q">
            {stepLabel}
            {L.q1}
          </h3>
          <div role="radiogroup" aria-labelledby={ids.head} className="calc-tiles">
            {BUSINESS_IDS.map((b) => (
              <label key={b} className={`calc-tile${business === b ? ' is-on' : ''}`}>
                <input
                  type="radio"
                  name={`${uid}-business`}
                  value={b}
                  checked={business === b}
                  onChange={() => pickBusiness(b)}
                  className="sr-only"
                />
                <BusinessIcon id={b} size={22} />
                <span>{BUSINESS_LABELS[lang][b]}</span>
              </label>
            ))}
          </div>
          {errorLine}
          {navButtons}
        </div>
      )}

      {done === null && step === 1 && (
        <div className="flex flex-col gap-5">
          <div>
            <h3 ref={headRef} id={ids.head} tabIndex={-1} className="calc-q">
              {stepLabel}
              {L.q2}
            </h3>
            <p className="calc-hint">
              {business && recommended.length ? fill(L.recHint, { b: BUSINESS_LABELS[lang][business] }) : L.otherHint}
            </p>
          </div>
          <div role="group" aria-labelledby={ids.head} className="calc-list">
            {products.map((p) => {
              const on = selected.includes(p.id);
              return (
                <label key={p.id} className={`calc-row${on ? ' is-on' : ''}`}>
                  <input type="checkbox" checked={on} onChange={() => toggleProduct(p.id)} className="sr-only" />
                  <span className="calc-check" aria-hidden="true">
                    <CheckIcon size={13} />
                  </span>
                  <span className="calc-row-body">
                    <span className="calc-row-name">{p.name}</span>
                    <span className="calc-row-short">{p.short}</span>
                    <span className="calc-row-terms">{p.terms}</span>
                    {recommended.includes(p.id) && <span className="calc-row-fit">{L.fit}</span>}
                  </span>
                </label>
              );
            })}
          </div>
          {errorLine}
          {navButtons}
        </div>
      )}

      {done === null && step === 2 && (
        <div className="flex flex-col gap-5">
          <div>
            <h3 ref={headRef} id={ids.head} tabIndex={-1} className="calc-q">
              {stepLabel}
              {L.q3}
            </h3>
            <p className="calc-hint">{L.q3sub}</p>
          </div>
          <div className="calc-prods">
            {selected.map((id) => {
              const p = byId[id];
              const hid = `${uid}-${id}`;
              return (
                <section key={id} className="calc-prod" aria-labelledby={hid}>
                  <h4 id={hid} className="calc-prod-name">
                    {p.name}
                  </h4>
                  <div className="flex flex-col gap-2.5">
                    <p className="calc-legend">{L.included}</p>
                    <ul className="calc-inc">
                      {p.pts.map((t) => (
                        <li key={t}>
                          <CheckIcon size={14} />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {OPTIONS[id].map((g) => (
                    <fieldset key={g.id} className="calc-group">
                      <legend className="calc-legend">{g.label[lang]}</legend>
                      <div className="calc-chips">
                        {g.choices.map((ch) => {
                          const on = (opts[id]?.[g.id] ?? []).includes(ch.id);
                          return (
                            <label key={ch.id} className={`chip calc-chip${on ? ' is-on' : ''}`}>
                              <input
                                type={g.multi ? 'checkbox' : 'radio'}
                                name={`${uid}-${id}-${g.id}`}
                                checked={on}
                                onChange={() => toggleOption(id, g, ch.id)}
                                className="sr-only"
                              />
                              {ch.label[lang]}
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  ))}
                </section>
              );
            })}
          </div>
          {errorLine}
          {navButtons}
        </div>
      )}

      {done === null && step === 3 && (
        <form className="flex flex-col gap-5" onSubmit={submit} noValidate>
          <h3 ref={headRef} id={ids.head} tabIndex={-1} className="calc-q">
            {stepLabel}
            {L.q4}
          </h3>
          <div className="calc-summary">
            <p className="calc-legend">{L.summary}</p>
            {business && <p className="calc-summary-biz">{BUSINESS_LABELS[lang][business]}</p>}
            <ul>
              {selected.map((id) => {
                const picked = OPTIONS[id]
                  .flatMap((g) => g.choices.filter((ch) => opts[id]?.[g.id]?.includes(ch.id)).map((ch) => ch.label[lang]))
                  .join(', ');
                return (
                  <li key={id}>
                    <CheckIcon size={14} />
                    <span>
                      {byId[id].name}
                      {picked && <span className="calc-summary-opts"> · {picked}</span>}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="calc-fields">
            <div className="calc-field">
              <label htmlFor={ids.project} className="lead-label">
                {L.project}
              </label>
              <input
                id={ids.project}
                className="calc-input"
                value={form.project}
                maxLength={LEAD_LIMITS.project}
                placeholder={L.projectPh}
                autoComplete="organization"
                onChange={(e) => set('project', e.target.value)}
              />
            </div>
            <div className="calc-field">
              <label htmlFor={ids.volume} className="lead-label">
                {L.volume}
              </label>
              <select id={ids.volume} className="calc-input calc-select" value={form.volume} onChange={(e) => set('volume', Number(e.target.value))}>
                <option value={-1}>{L.volumePh}</option>
                {VOLUMES[lang].map((v, i) => (
                  <option key={v} value={i}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="calc-field sm:col-span-2">
              <label htmlFor={ids.contact} className="lead-label">
                {L.contact} <span aria-hidden="true">*</span>
              </label>
              <input
                ref={contactRef}
                id={ids.contact}
                className="calc-input"
                value={form.contact}
                maxLength={LEAD_LIMITS.contact}
                placeholder={L.contactPh}
                required
                aria-required="true"
                aria-invalid={error === L.contactReq || undefined}
                aria-describedby={error ? ids.err : undefined}
                autoComplete="email"
                onChange={(e) => set('contact', e.target.value)}
              />
            </div>
            <div className="calc-field sm:col-span-2">
              <label htmlFor={ids.comment} className="lead-label">
                {L.comment}
              </label>
              <textarea
                id={ids.comment}
                className="lead-textarea calc-comment"
                rows={3}
                value={form.comment}
                maxLength={LEAD_LIMITS.comment}
                placeholder={L.commentPh}
                onChange={(e) => set('comment', e.target.value)}
              />
            </div>
            {/* honeypot: people never see or fill it */}
            <div className="calc-hp" aria-hidden="true">
              <label>
                Website
                <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set('website', e.target.value)} />
              </label>
            </div>
          </div>
          <p className="calc-consent">
            {L.consentPre}
            {PUNCT[lang].gap}
            <a href={privacyHref} target="_blank" rel="noopener">
              {L.consentLink}
            </a>
            {PUNCT[lang].stop}
          </p>
          {errorLine}
          {navButtons}
        </form>
      )}

      <p className="text-sm text-white/55">
        {L.direct}{' '}
        <a
          href={tgUrl()}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1.5 font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
          data-ev="contact_click"
          data-placement="calculator"
        >
          <TelegramIcon size={14} />@{TG_HANDLE}
        </a>
      </p>
    </div>
  );
}
