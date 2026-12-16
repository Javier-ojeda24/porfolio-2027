import type { L10n } from '../../lib/l10n';

export const contactCopy = {
  eyebrow: { es: 'Contacto', en: 'Contact' },
  title: { es: 'Hablemos.', en: "Let's talk." },
  lead: {
    es: 'Si tenés un producto web o móvil que necesita llegar de punta a punta, escribile.',
    en: 'If you have a web or mobile product that needs to go end to end, write to him.',
  },
  whatsappLabel: {
    es: 'Escribir por WhatsApp al +54 11 3410 6104 (se abre en otra pestaña)',
    en: 'Message on WhatsApp at +54 11 3410 6104 (opens in a new tab)',
  },
  whatsappText: { es: 'WhatsApp · +54 11 3410 6104', en: 'WhatsApp · +54 11 3410 6104' },
} satisfies Record<string, L10n>;
