import type { L10n } from '../lib/l10n';

/** Strings owned by the layout (head metadata, skip link). Section copy lives next to each section in src/data. */
export const ui = {
  siteName: 'Javier Ojeda',
  skipToContent: { es: 'Ir al contenido', en: 'Skip to content' },
  title: {
    es: 'Javier Ojeda · Frontend y Mobile Developer',
    en: 'Javier Ojeda · Frontend & Mobile Developer',
  },
  description: {
    es: 'Frontend y mobile con conocimiento de backend. Producto de punta a punta, con IA integrada para mejorar la productividad. React, React Native, Next.js y TypeScript.',
    en: 'Frontend and mobile developer with backend knowledge. End-to-end product work with AI built in to boost productivity. React, React Native, Next.js and TypeScript.',
  },
} satisfies {
  siteName: string;
  skipToContent: L10n;
  title: L10n;
  description: L10n;
};

export const contact = {
  email: 'richardjavierojeda2021@gmail.com',
  linkedin: 'https://linkedin.com/in/javier-ojeda-728356241',
  github: 'https://github.com/Javier-ojeda24',
  whatsappNumber: '5491134106104',
  phoneDisplay: '+54 11 3410 6104',
  cv: '/Javier-Ojeda-CV-Frontend-Mobile.pdf',
  cvFileName: 'Javier-Ojeda-CV-Frontend-Mobile.pdf',
} as const;

export const whatsappUrl = (locale: 'es' | 'en', withMessage = true): string => {
  const base = `https://wa.me/${contact.whatsappNumber}`;
  if (!withMessage) return base;
  const text =
    locale === 'es'
      ? 'Hola Javier, vi tu portfolio y me gustaría hablar.'
      : 'Hi Javier, I saw your portfolio and would like to talk.';
  return `${base}?text=${encodeURIComponent(text)}`;
};
