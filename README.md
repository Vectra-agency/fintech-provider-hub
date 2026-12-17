# Fintech Provider Hub — website

Bilingual (EN/RU) marketing site: static pages plus one Cloudflare Pages Function for calculator requests. Spec: [PRD.md](PRD.md). Content reference: [docs/design-reference/prototype/index.html](docs/design-reference/prototype/index.html). Design reference snapshot: [docs/design-reference/](docs/design-reference/README.md).

Next.js 16 (App Router, `output: 'export'`) · Tailwind CSS v4 · TypeScript strict · Cloudflare Pages (static export + `functions/api/lead.ts`).

**URLs:** English is the default at the root without a prefix (`/`, `/wallet/`, …), Russian under `/ru/` (`/ru/`, `/ru/wallet/`, …). Old `/en/…` URLs redirect 301 to the unprefixed pages (`public/_redirects`).

**Pages:** home · 7 products — `/wallet/` Wallet Infrastructure API, `/cards/` Card Issuing API, `/qr-payments/` QR Payments API, `/payouts/` International Payouts C2C API, `/on-off-ramp/` Fiat On/Off-Ramp API, `/aml/` AML API, `/white-label/` White Label Fintech Solutions · `/build/` calculator · projects · about · contact · privacy · terms. The old `/payments/` and `/development/` redirect 301 to `/payouts/` and `/white-label/`.

**Calculator** (`src/components/patterns/Configurator.tsx`): business → products → details → request. It sits on `/build/` and at the bottom of every content page (a product page ticks its own product); `/build/?business=<id>&product=<id>` preselects, and the audience cases on the home page link there. Products, business types, recommendations and option groups live in `src/content/products.ts`, shared with the function. The request is POSTed to `/api/lead`, which validates it and sends it to the team's Telegram chat. If the function isn't configured or fails, the visitor gets the request text to copy and send to @fintechprovider, so no request is lost.

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` | Dev server |
| `pnpm build` | Static export to `out/` + CSP finalisation (`connect-src` += analytics origin) |
| `pnpm build:prod` | `check:placeholders` + build — the release gate (PRD §9.6) |
| `pnpm preview:cf` | Serve `out/` with `_redirects`/`_headers` the way Cloudflare Pages does (port 8788) |
| `pnpm typecheck` / `pnpm lint` | route types + TS / ESLint |
| `pnpm check:content` | EN/RU dictionaries have the same keys; two-part headings are clean; meta descriptions ≤ 160 chars; no "Hong Kong" outside the footer/legal pages and BIN lists; no "админка" in Russian; no prices; every product has a page, copy and calculator options |
| `pnpm check:placeholders` | Fails while `[Company legal name]`-style placeholders or "to be published" remain |
| `pnpm check:js-budget` | ≤ 150 KB gz JS per page (PRD §12) |
| `pnpm test:e2e` | Playwright + axe (starts `wrangler pages dev` itself; run `pnpm build` first) |
| `pnpm lhci` | Lighthouse CI against `out/` (mobile) |
| `pnpm extract:reference [--only=screens,tokens,hero]` | Snapshot of the design reference into `docs/design-reference/` |
| `pnpm make:brand-assets` | `logo-512.png`, `apple-touch-icon.png`, `og/{en,ru}.png` from our logo |

pnpm ≥ 11 enforces a minimum release age for dependencies; build scripts are allowed only for `esbuild`, `workerd`, `sharp` (`pnpm-workspace.yaml`).

## Calculator requests (Cloudflare Pages secrets)

Set in Cloudflare Pages → project → Settings → Variables and Secrets (production and preview), as encrypted secrets:

| Variable | Purpose |
|---|---|
| `TG_BOT_TOKEN` | Bot token from @BotFather |
| `TG_CHAT_ID` | Chat that receives requests; the bot must be a member |
| `LEAD_WEBHOOK_URL` | Optional: CRM endpoint that receives each validated request as JSON |

Without `TG_BOT_TOKEN` / `TG_CHAT_ID` the function answers 503 and the calculator falls back to copy + Telegram. Locally: put them in `.dev.vars` (git-ignored) and run `pnpm preview:cf`.

## Build-time configuration

| Variable | Purpose | Open question |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical/hreflang/sitemap/OG/JSON-LD base. Fallback `https://fintech-provider-hub.pages.dev` | Q3 |
| `NEXT_PUBLIC_ANALYTICS_PROVIDER` | `plausible` or `umami`; unset → events go to `window.dataLayer` only | Q2 |
| `NEXT_PUBLIC_ANALYTICS_ENDPOINT` | Provider API origin (also added to CSP `connect-src`) | Q2 |
| `NEXT_PUBLIC_ANALYTICS_SITE` | Plausible domain / Umami website id | Q2 |

Analytics adapters call the providers' HTTP APIs directly — no third-party script, no cookies.

## Layout

```
src/app/(en)/              English routes at the root (route group, own root layout)
src/app/ru/                Russian routes under /ru/ (own root layout)
src/app/global-not-found.tsx  one static 404 for both languages (/ru/… → RU, else EN)
src/views/                 page components shared by both route trees (<WalletPage lang="en" /> …)
src/content/               en.ts, ru.ts (site copy), screens.ts (SS) + wallet-strings.ts (WS): phone copy, admin.ts (ADM), types.ts,
                           meta.ts (metaDesc), added-strings.ts (UI strings not in the prototype),
                           products.ts (portfolio ids, calculator options, request validation/text; no @/ imports)
functions/api/lead.ts      POST /api/lead: calculator request → Telegram chat (+ optional CRM webhook)
src/components/
  layout/                  SiteLayout (document shell), Header (island), Footer, FrameLines, SkipLink, RevealObserver, AnalyticsListener
  hero/                    HeroProduct: the wallet home screen (YOURBRAND) in front of its admin panel (greyscale)
  patterns/                PageHero (P1b), ShowcaseTabs (P4), Marquee (P2), Configurator (calculator island)
  sections/                home sections, LeadSection, shared blocks, StackPipeline
  mockups/                 Phone + screens (white-label-wallet screens as HTML builders), widgets, AdminShell, ScaleToFit, BrandSwitcher
  ui/                      Button, TwoPartHeading, Pill, Frame, Bits, icons, Logo
src/styles/                tokens.css (from the reference), globals/chrome/components/mockups.css
public/_headers            security headers, CSP, noindex on *.pages.dev
public/_redirects          /en/* → unprefixed English pages (301)
scripts/                   extract-reference, prepare-hero-media, make-brand-assets, check-*, finalize-headers
tests/                     Playwright: smoke, navigation, home, calculator, lead-api (the function), a11y (axe), external requests
```

## Deviations from the PRD (agreed or forced)

- Portfolio (2026-12-17): the four solutions of the PRD became the owner's seven products, each with its own page; the home page lists them and the audience cases ("Who it's for"), and the feature bento is gone (its claims, e.g. "physical cards planned", no longer held). The calculator replaces the topic-chip lead block, and the site now has one server endpoint (PRD §3 said "no forms, no backend"); the Privacy Policy says what the calculator collects. EN states the same facts as RU, Russia and SBP included (PRD §8 kept RUB/SBP in RU only). No prices are shown: every product says "individual terms".

- Home hero (2026-11-19): the reference's abstract canvas loop is gone. The hero shows the product: the wallet home screen in a phone in front, its admin panel behind in greyscale. Pure HTML/CSS, no video, so Q9 (footage licence) no longer applies. Inner pages have a plain dark hero.
- Phone mockups (2026-12-17): every wallet screen, the hero included, is drawn after the white-label-wallet app (dark theme, aurora backdrop, white action discs, floating tab bar), with the placeholder logo YOURBRAND instead of the client's. The brand switcher recolours the aurora, the card art and the accent; the default palette is the wallet's own green. The prototype's light glass screens and the Parus hero phone are gone.
- Copy (2026-11-19): the dictionaries are no longer verbatim prototype text; the owner edits them directly. Status pills (Included / Via partner / Add-on), solution-card tags and the "demo data" notes under mockups are removed; partner dependency is stated in the copy and the footer disclaimer, demo data in the Terms. Hong Kong is mentioned only in the footer and on the legal pages; Russian says "панель управления", not "админка".
- Frames: the reference's double hairlines (outer ring + inner card, paired page-frame lines, two-line section dividers) are reduced to one line. Action buttons keep theirs.
- URL scheme (decided 2026-11-14, replaces PRD §5): English at the root without a prefix, Russian under `/ru/`; no `Accept-Language` redirect on `/`, so the Pages Function is gone. `x-default` points to the English page. Two root layouts (`(en)` and `ru`), so switching languages is a full page load.
- 404 is `app/global-not-found.tsx` (with two root layouts there is no single layout for `app/not-found.tsx`).
- Fonts: the reference declares Google Sans but never loads it (visitors see Helvetica/Arial). We self-host Google Sans (has Cyrillic → Q11 closed); body text stays on the system stack. A size-matched fallback face keeps CLS at 0.
- Contrast: the reference muted grey (#757168, 4.3:1) and white/40 text fail WCAG AA; lifted to #837f76 and white/55.
- Showcase tabs: the active tab's details sit under the numbered list (a tab panel can't live inside a `tablist`).
- Prototype is at `docs/design-reference/prototype/` (PRD says `docs/prototype/`).

## Release blockers

`pnpm check:placeholders` lists them; currently: company legal data (Q1), privacy/terms dates and analytics provider name (Q2, Q8). Also required: production domain (Q3), the calculator's Telegram bot secrets (otherwise requests go through the copy fallback), manual pass in the Telegram in-app browser on iOS and Android (navigation, calculator, copy fallback, opening Telegram).

## CI

`.github/workflows/ci.yml`: install → typecheck → lint → check-content → check-placeholders (main only; a warning until launch, the release gate is `pnpm build:prod`) → build → JS budget → Playwright + axe → Lighthouse → deploy.
Deploy needs repo variable `CF_PAGES_PROJECT` and secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`; without them the deploy job is skipped. Optional repo variables: `SITE_URL`, `ANALYTICS_PROVIDER`, `ANALYTICS_ENDPOINT`, `ANALYTICS_SITE`.
