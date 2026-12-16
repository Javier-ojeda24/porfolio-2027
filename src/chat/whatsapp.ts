import type { Locale } from '../lib/l10n';

/** Javier's WhatsApp number in international format, without "+" (confirmed by him). */
export const WHATSAPP_NUMBER = '5491134106104';

const MAX_QUESTION = 300;

const INTRO: Record<Locale, string> = {
  es: 'Hola Javier, vi tu portfolio y quería preguntarte: ',
  en: 'Hi Javier, I saw your portfolio and wanted to ask: ',
};

/** A wa.me link that opens WhatsApp with the visitor's unanswered question already written. */
export function whatsappLink(question: string, locale: Locale): string {
  const clean = question.replace(/\s+/g, ' ').trim().slice(0, MAX_QUESTION);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(INTRO[locale] + clean)}`;
}

/** Answers that admit the information is not loaded yet offer to forward the question. */
export const offersWhatsapp = (answerId: string): boolean => answerId === 'fallback' || answerId === 'fuera';
