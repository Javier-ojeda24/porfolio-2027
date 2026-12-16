import type { L10n } from '../../lib/l10n';

export const hero = {
  /** Title lines; each letter is split into a span at build time. */
  titleLines: ['Javier', 'Ojeda'],
  titleLabel: 'Javier Ojeda',
  /** Trusted HTML (bold segments). */
  role: {
    es: '<b>Frontend y mobile</b> con conocimiento de <b>backend</b>. Producto de punta a punta, con <b>IA</b> integrada para mejorar la productividad.',
    en: '<b>Frontend and mobile</b> with <b>backend</b> knowledge. End-to-end product work, with <b>AI</b> built in to boost productivity.',
  },
  inputLabel: { es: 'Preguntale algo al perfil de Javier', en: "Ask Javier's profile something" },
  placeholder: { es: 'Preguntale a mi perfil…', en: 'Ask my profile…' },
  submit: { es: 'Preguntar', en: 'Ask' },
  try: { es: 'Probá con:', en: 'Try:' },
  chips: [
    { id: 'fortalezas', label: { es: '¿Por qué contratarlo?', en: 'Why hire him?' } },
    { id: 'ecommerce', label: { es: '¿Cómo logró +150% en ventas online?', en: 'How did he achieve +150% online sales?' } },
    { id: 'fiserv', label: { es: '¿Qué hace hoy en Fiserv?', en: 'What does he do today at Fiserv?' } },
    { id: 'ia', label: { es: '¿Cómo usa la inteligencia artificial?', en: 'How does he use artificial intelligence?' } },
  ] as { id: string; label: L10n }[],
};
