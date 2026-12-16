import type { L10n } from '../lib/l10n';

/** UI strings of the conversation inside the hero box (the answers themselves live in the knowledge base). */
export const chatUi = {
  bot: { es: 'Perfil de Javier', en: "Javier's profile" },
  user: { es: 'Vos', en: 'You' },
  srcPrefix: { es: 'Fuente: ', en: 'Source: ' },
  follow: { es: 'Seguí preguntando', en: 'Keep asking' },
  typing: { es: 'Escribiendo la respuesta…', en: 'Writing the answer…' },
  subtitle: { es: 'Respuestas armadas con su CV y su portfolio', en: 'Answers built from his CV and portfolio' },
  reset: { es: 'Nueva conversación', en: 'New conversation' },
  leave: { es: 'Dejale tu pregunta a Javier por WhatsApp', en: 'Send your question to Javier on WhatsApp' },
  leaveHint: { es: 'Se abre WhatsApp con tu pregunta ya escrita.', en: 'WhatsApp opens with your question already written.' },
  logLabel: { es: 'Conversación', en: 'Conversation' },
  note: {
    es: 'Si falta algo, todavía no está cargado: seguimos completando esta base.',
    en: "If something is missing it is not loaded yet: we keep filling in this knowledge base.",
  },
} satisfies Record<string, L10n>;
