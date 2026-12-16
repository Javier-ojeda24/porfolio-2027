/* Chat engine: PURE functions, no DOM. Local keyword matching (S7: no AI model yet).
   Production note: replace `answerFor` with a call to a model that receives this knowledge base as context. */
import type { Locale } from '../lib/l10n';
import { KB, KB_FALLBACK, KB_GREETING } from './kb.es';
import { KB_EN, KB_FALLBACK_EN, KB_GREETING_EN } from './kb.en';
import { isKbId, type AnswerView, type KbEntry, type KbId, type SpecialEntry } from './types';

export { isKbId };

/** Lowercase, no accents, only [a-z0-9] and single spaces. */
export const normalize = (s: string): string =>
  String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const byId = new Map<string, KbEntry>(KB.map((e) => [e.id, e]));

/** Spanish and English keywords unioned, so a question in either language matches. */
const allKeywords = (e: KbEntry): readonly string[] => [...e.kw, ...KB_EN[e.id].kw];

/** Best entry for a free-text question, or null when nothing matches. Ties keep the first entry. */
export function findEntry(question: string): KbEntry | null {
  const n = ` ${normalize(question)} `;
  let best: KbEntry | null = null;
  let top = 0;
  for (const e of KB) {
    let score = 0;
    for (const k of allKeywords(e)) {
      const hit = k.length < 4 ? n.includes(` ${k} `) : n.includes(k);
      if (hit) score += k.length > 5 ? 3 : 2;
    }
    if (score > top) {
      top = score;
      best = e;
    }
  }
  return best;
}

/** Entry resolved for a language (English falls back to Spanish). */
export function entryFor(id: KbId, lang: Locale): AnswerView {
  const e = byId.get(id);
  if (!e) throw new Error(`Unknown knowledge-base id: ${id}`);
  if (lang === 'en') {
    const en = KB_EN[id];
    return { id, label: en.label, html: en.html, src: en.src, follow: e.follow };
  }
  return { id, label: e.label, html: e.html, src: e.src, follow: e.follow };
}

const special = (es: SpecialEntry, en: { html: string }, lang: Locale): AnswerView =>
  lang === 'en'
    ? { id: es.id, label: '', html: en.html, src: '', follow: es.follow }
    : { id: es.id, label: '', html: es.html, src: es.src, follow: es.follow };

export const greeting = (lang: Locale): AnswerView => special(KB_GREETING, KB_GREETING_EN, lang);
export const fallback = (lang: Locale): AnswerView => special(KB_FALLBACK, KB_FALLBACK_EN, lang);

/** Localized question text of an entry (used for chips and as the user message when asking by id). */
export const labelFor = (id: KbId, lang: Locale): string => entryFor(id, lang).label;

/** The answer to a question: the entry given by id if valid, else the best keyword match, else the fallback. */
export function answerFor(question: string, lang: Locale, id?: KbId): AnswerView {
  if (id && isKbId(id)) return entryFor(id, lang);
  const found = findEntry(question);
  return found ? entryFor(found.id, lang) : fallback(lang);
}
