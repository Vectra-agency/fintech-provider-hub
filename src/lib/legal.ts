/**
 * Legal documents: markdown files in src/content/legal/<lang>/<doc>.md, read at build time (static
 * export). The format is the one the lawyer delivered: "# Title", then the company lines, then
 * "## Section" blocks of paragraphs. Inline: **bold**, [text](/path or https://…), bare https URLs and
 * bare site paths ("/terms"). Text is never rendered as HTML.
 */
import 'server-only';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { Lang } from './i18n';
import type { LegalPageKey } from './routes';

/** Page key → file name. */
const FILE: Record<LegalPageKey, string> = {
  terms: 'terms',
  privacy: 'privacy',
  amlPolicy: 'aml',
  risk: 'risk',
  refund: 'refund',
  cookies: 'cookies',
};

export type Inline =
  | { kind: 'text'; text: string }
  | { kind: 'bold'; text: string }
  | { kind: 'link'; text: string; href: string };
export type Paragraph = Inline[];
export interface LegalSection {
  heading: string;
  paragraphs: Paragraph[];
}
export interface LegalDoc {
  title: string;
  /** The lines between the title and the first section: company, address, website, version. */
  meta: Paragraph[];
  sections: LegalSection[];
}

const SITE_PATHS = Object.values(FILE).join('|');
// full-width punctuation (Chinese) ends a bare URL or path like ASCII punctuation does
const CJK_PUNCT = '）。，；：、';
// **bold** | [text](href) | bare https URL | bare site path such as "/terms" after a space, a CJK character or at the start
const TOKEN = new RegExp(
  String.raw`\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s)${CJK_PUNCT}]+)|(?<=^|\s|[\u3000-\u9fff\uff00-\uffef])(\/(?:${SITE_PATHS}))(?=[\s.,;:)${CJK_PUNCT}]|$)`,
  'g',
);

export function parseInline(line: string): Paragraph {
  const out: Paragraph = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    const at = m.index ?? 0;
    let [whole] = m;
    if (at > last) out.push({ kind: 'text', text: line.slice(last, at) });
    if (m[1] !== undefined) out.push({ kind: 'bold', text: m[1] });
    else if (m[2] !== undefined && m[3] !== undefined) out.push({ kind: 'link', text: m[2], href: m[3] });
    else {
      // a bare URL keeps its trailing full stop or comma outside the link
      let url = (m[4] ?? m[5])!;
      const tail = /[.,;:]+$/.exec(url)?.[0] ?? '';
      if (tail) {
        url = url.slice(0, -tail.length);
        whole = whole.slice(0, -tail.length);
      }
      out.push({ kind: 'link', text: url, href: url });
    }
    last = at + whole.length;
  }
  if (last < line.length) out.push({ kind: 'text', text: line.slice(last) });
  return out;
}

export function parseLegal(source: string): LegalDoc {
  const doc: LegalDoc = { title: '', meta: [], sections: [] };
  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('# ')) doc.title = line.slice(2).trim();
    else if (line.startsWith('## ')) doc.sections.push({ heading: line.slice(3).trim(), paragraphs: [] });
    else {
      const current = doc.sections.at(-1);
      (current ? current.paragraphs : doc.meta).push(parseInline(line));
    }
  }
  if (!doc.title || !doc.sections.length) throw new Error('legal document without a title or sections');
  return doc;
}

const cache = new Map<string, LegalDoc>();

export function loadLegal(lang: Lang, page: LegalPageKey): LegalDoc {
  const key = `${lang}/${FILE[page]}`;
  let doc = cache.get(key);
  if (!doc) {
    doc = parseLegal(readFileSync(path.join(process.cwd(), 'src/content/legal', `${key}.md`), 'utf8'));
    cache.set(key, doc);
  }
  return doc;
}
