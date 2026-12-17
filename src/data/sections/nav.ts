import type { L10n } from '../../lib/l10n';
import { sectionIds } from '../../lib/l10n';

/** Section links shared by the navigation bar and the footer. */
export const sectionLinks: { id: string; label: L10n }[] = [
  // Same order as the page, so the highlighted link (scrollspy) moves down the menu while scrolling down the page.
  { id: sectionIds.chat, label: { es: 'Preguntale al perfil', en: 'Ask the profile' } },
  { id: sectionIds.cases, label: { es: 'Casos', en: 'Cases' } },
  { id: sectionIds.projects, label: { es: 'Proyectos', en: 'Projects' } },
  { id: sectionIds.experience, label: { es: 'Experiencia', en: 'Experience' } },
  { id: sectionIds.stack, label: { es: 'Stack', en: 'Stack' } },
  { id: sectionIds.contact, label: { es: 'Contacto', en: 'Contact' } },
];

export const nav = {
  logoLabel: { es: 'Javier Ojeda, inicio', en: 'Javier Ojeda, home' },
  linksLabel: { es: 'Principal', en: 'Main' },
  langGroupLabel: { es: 'Idioma', en: 'Language' },
  themeLabel: { es: 'Cambiar a modo claro', en: 'Switch to light mode' },
  cta: { es: 'Preguntale a mi perfil', en: 'Ask my profile' },
  menu: { es: 'Menú', en: 'Menu' },
} satisfies Record<string, L10n>;

// The accessible name starts with the visible text ("ES" / "EN") so voice-control users can say what they see.
export const langLabels = { es: 'ES · Español', en: 'EN · English' } as const;

export const cvLabel: L10n = {
  es: 'Descargar CV en PDF (español)',
  en: 'Download CV as PDF (Spanish)',
};
export const cvText: L10n = { es: 'Descargar CV', en: 'Download CV' };
