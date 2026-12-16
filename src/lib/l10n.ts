export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'es';

/** A value that exists in every supported language. */
export type L10n<T = string> = Record<Locale, T>;

/** Pick the value for a locale. */
export const pick = <T>(value: L10n<T>, locale: Locale): T => value[locale];

/** The other supported language (used by the language switch and hreflang). */
export const otherLocale = (locale: Locale): Locale => (locale === 'es' ? 'en' : 'es');

export const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && (locales as readonly string[]).includes(value);

/** Absolute-path URL of the home page in a given language. */
export const homePath = (locale: Locale): string => `/${locale}/`;

/** Section anchors, shared by the navigation, the footer and the "ask" buttons. */
export const sectionIds = {
  top: 'top',
  cases: 'casos',
  projects: 'proyectos',
  /** The ask box in the hero: it is also where the conversation happens. */
  chat: 'hero-ask',
  experience: 'experiencia',
  stack: 'stack',
  contact: 'contacto',
} as const;
