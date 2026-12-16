import type { L10n } from '../../lib/l10n';

export const metrics: { count: number; sign: '+' | '−'; text: L10n }[] = [
  { count: 150, sign: '+', text: { es: 'ventas online en un e-commerce construido desde cero (Roots)', en: 'online sales from an e-commerce store built from scratch (Roots)' } },
  { count: 40, sign: '−', text: { es: 'tiempo de carga, con SEO técnico y lazy loading (Roots)', en: 'load time, with technical SEO and lazy loading (Roots)' } },
  { count: 80, sign: '+', text: { es: 'de tráfico orgánico (Roots)', en: 'organic traffic (Roots)' } },
  { count: 70, sign: '−', text: { es: 'tiempos de procesamiento en un sistema de gestión (TSG-SYSTEM)', en: 'processing time in a management system (TSG-SYSTEM)' } },
];

export const metricsLabel: L10n = { es: 'Resultados declarados en el CV', en: 'Results stated in the CV' };
export const metricsNote: L10n = { es: 'Cifras tal como figuran en el CV de Javier.', en: "Figures as stated in Javier's CV." };
