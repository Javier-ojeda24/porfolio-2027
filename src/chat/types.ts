import type { Locale } from '../lib/l10n';

/** Every valid knowledge-base id (used by `data-ask` / `data-hero-q`). */
export const KB_IDS = [
  'perfil', 'fortalezas', 'logros', 'vogue', 'misconsultas', 'magneto', 'cafe', 'backend', 'stack', 'estado',
  'calidad', 'ia', 'educacion', 'contacto', 'fuera', 'experiencia', 'fiserv', 'roots', 'tsg', 'fintech',
  'ecommerce', 'rendimiento', 'paneles', 'redsocial', 'mobile', 'busca', 'idiomas', 'metodologia', 'henry',
] as const;
export type KbId = (typeof KB_IDS)[number];

export const isKbId = (value: unknown): value is KbId =>
  typeof value === 'string' && (KB_IDS as readonly string[]).includes(value);

/** Spanish entry: the source of truth. `html` is trusted static content. */
export interface KbEntry {
  id: KbId;
  /** The question shown as a suggestion chip. */
  label: string;
  /** Normalized keywords (lowercase, no accents, no punctuation). Short ones (<4 chars) match whole words only. */
  kw: readonly string[];
  html: string;
  /** Where in the CV the answer comes from. */
  src: string;
  /** Ids of suggested follow-up questions. */
  follow: readonly KbId[];
}

/** English layer, keyed by entry id. `kw` are added to the Spanish keywords. */
export interface KbEnglish {
  label: string;
  kw: readonly string[];
  src: string;
  html: string;
}

/** Greeting and fallback: never matched by keywords. */
export interface SpecialEntry {
  id: 'greeting' | 'fallback';
  html: string;
  src: string;
  follow: readonly KbId[];
}

/** An entry resolved for one language, ready to render. */
export interface AnswerView {
  id: KbId | SpecialEntry['id'];
  /** Empty for greeting and fallback. */
  label: string;
  html: string;
  src: string;
  follow: readonly KbId[];
}

/** A question sent to the chat: a knowledge-base id and/or free text. */
export interface AskDetail {
  id?: KbId;
  text?: string;
}

export type { Locale };

declare global {
  interface Window {
    /** Questions asked before the chat island hydrated. The island drains it on mount. */
    __askQueue?: AskDetail[];
  }
  interface WindowEventMap {
    'profile:ask': CustomEvent<AskDetail>;
  }
}
