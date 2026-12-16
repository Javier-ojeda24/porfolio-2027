import type { L10n } from '../../lib/l10n';

export const footerCopy = {
  label: { es: 'Pie de página', en: 'Page footer' },
  logoLabel: { es: 'Javier Ojeda, volver al inicio', en: 'Javier Ojeda, back to top' },
  about: {
    es: 'Frontend y mobile con conocimiento de backend. Producto de punta a punta con React, React Native, Next.js, TypeScript e IA.',
    en: 'Frontend and mobile with backend knowledge. End-to-end product work with React, React Native, Next.js, TypeScript and AI.',
  },
  sections: { es: 'Secciones', en: 'Sections' },
  social: { es: 'Redes', en: 'Social' },
  linkedin: { es: 'LinkedIn de Javier Ojeda (se abre en otra pestaña)', en: 'Javier Ojeda on LinkedIn (opens in a new tab)' },
  github: { es: 'GitHub de Javier Ojeda (se abre en otra pestaña)', en: 'Javier Ojeda on GitHub (opens in a new tab)' },
  whatsapp: { es: 'WhatsApp de Javier Ojeda (se abre en otra pestaña)', en: 'Javier Ojeda on WhatsApp (opens in a new tab)' },
  email: { es: 'Enviar un email a Javier Ojeda', en: 'Email Javier Ojeda' },
  legal: { es: '© Javier Ojeda · Frontend Developer', en: '© Javier Ojeda · Frontend Developer' },
  top: { es: 'Volver arriba ↑', en: 'Back to top ↑' },
} satisfies Record<string, L10n>;

export const stickyCopy = {
  label: { es: 'Acción rápida', en: 'Quick action' },
  text: { es: '¿Dudas sobre Javier?', en: 'Questions about Javier?' },
  cta: { es: 'Preguntar', en: 'Ask' },
} satisfies Record<string, L10n>;
