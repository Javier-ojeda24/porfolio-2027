import type { L10n } from '../../lib/l10n';

export const hero = {
  /** Small line above the title. */
  name: 'Javier Ojeda',
  /** Big title, one entry per line. Each word is kept together and each letter is split into a span at build time. */
  title: {
    es: { lines: ['Frontend Engineer', 'con IA'], text: 'Frontend Engineer con IA' },
    en: { lines: ['AI-powered', 'Frontend Engineer'], text: 'AI-powered Frontend Engineer' },
  } as L10n<{ lines: string[]; text: string }>,
  /** Trusted HTML (bold segments). */
  role: {
    es: '<b>Frontend y mobile</b> con conocimiento de <b>backend</b>. Creando experiencias digitales <b>seguras</b>, con <b>IA</b> integrada para potenciar productos y productividad.',
    en: '<b>Frontend and mobile</b> with <b>backend</b> knowledge. Building <b>secure</b> digital experiences, with <b>AI</b> built in to boost products and productivity.',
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
