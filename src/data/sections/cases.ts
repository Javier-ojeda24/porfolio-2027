import type { L10n } from '../../lib/l10n';

export type CaseFilter = 'all' | 'fintech' | 'ecommerce' | 'mobile' | 'gestion';

export const casesHead = {
  eyebrow: { es: 'Casos', en: 'Cases' },
  title: { es: '¿Qué necesitás resolver?', en: 'What do you need to solve?' },
  lead: {
    es: 'Elegí el tipo de producto y te muestro dónde Javier ya lo hizo.',
    en: "Pick the type of product and I'll show you where Javier has already done it.",
  },
  filterLabel: { es: 'Filtrar casos', en: 'Filter cases' },
  ask: { es: 'Preguntale sobre este caso', en: 'Ask about this case' },
} satisfies Record<string, L10n>;

export const filters: { id: CaseFilter; label: L10n; desc: L10n }[] = [
  { id: 'all', label: { es: 'Todos', en: 'All' }, desc: { es: 'Los seis casos de su CV.', en: 'The six cases from his CV.' } },
  { id: 'fintech', label: { es: 'Fintech', en: 'Fintech' }, desc: { es: 'Operaciones donde un dato mal mostrado cuesta caro.', en: 'Operations where a wrongly displayed number is costly.' } },
  { id: 'ecommerce', label: { es: 'E-commerce', en: 'E-commerce' }, desc: { es: 'Experiencias de compra pensadas para vender.', en: 'Shopping experiences designed to sell.' } },
  { id: 'mobile', label: { es: 'Mobile', en: 'Mobile' }, desc: { es: 'React Native para iOS y Android.', en: 'React Native for iOS and Android.' } },
  { id: 'gestion', label: { es: 'Paneles de gestión', en: 'Management dashboards' }, desc: { es: 'Paneles, tablas, filtros y formularios críticos.', en: 'Dashboards, tables, filters and critical forms.' } },
];

export interface CaseItem {
  tags: CaseFilter[];
  tag: L10n;
  /** Trusted HTML: headline figure plus a <small> caption. */
  num: L10n;
  title: L10n;
  text: L10n;
  stack: L10n[];
  ask: string;
}

const t = (v: string): L10n => ({ es: v, en: v });

export const cases: CaseItem[] = [
  {
    tags: ['fintech', 'mobile'],
    tag: { es: 'Fintech · Fiserv · actual', en: 'Fintech · Fiserv · current' },
    num: { es: 'Mastercard<small>app de tarjetas</small>', en: 'Mastercard<small>card app</small>' },
    title: { es: 'Gestión de tarjetas, consumos y cuotificaciones', en: 'Card management, purchases and installments' },
    text: {
      es: 'Flujos en tiempo real para dar de baja, denunciar, pausar y deshabilitar tarjetas, más un chatbot con IA que redujo la carga del equipo de soporte.',
      en: "Real-time flows to block, report, pause and disable cards, plus an AI chatbot that reduced the support team's load.",
    },
    stack: [t('React Native'), t('Next.js'), { es: 'APIs REST', en: 'REST APIs' }],
    ask: 'fintech',
  },
  {
    tags: ['ecommerce'],
    tag: t('E-commerce · Roots'),
    num: { es: '+150%<small>ventas online</small>', en: '+150%<small>online sales</small>' },
    title: { es: 'Plataforma de compra desde cero', en: 'Shopping platform built from scratch' },
    text: {
      es: 'Experiencia de compra con React, Next.js y Tailwind CSS, con SEO técnico y optimización de recursos.',
      en: 'Shopping experience with React, Next.js and Tailwind CSS, with technical SEO and resource optimization.',
    },
    stack: [t('React'), t('Next.js'), t('Tailwind CSS')],
    ask: 'ecommerce',
  },
  {
    tags: ['gestion', 'ecommerce'],
    tag: { es: 'Panel de gestión · Roots', en: 'Management dashboard · Roots' },
    num: { es: '+60%<small>eficiencia operativa</small>', en: '+60%<small>operational efficiency</small>' },
    title: { es: 'Panel administrativo', en: 'Admin panel' },
    text: {
      es: 'Gestión de productos, usuarios y reseñas, que redujo los errores manuales.',
      en: 'Management of products, users and reviews, which reduced manual errors.',
    },
    stack: [t('React'), t('TypeScript'), t('REST')],
    ask: 'paneles',
  },
  {
    tags: ['fintech'],
    tag: t('Fintech · Roots'),
    num: { es: 'Lideró<small>el frontend</small>', en: 'Led<small>the frontend</small>' },
    title: { es: 'Plataforma con usuarios, entrevistas y calendario', en: 'Platform with users, interviews and calendar' },
    text: {
      es: 'Gestión de usuarios y calendario dinámico, coordinando con producto y negocio.',
      en: 'User management and a dynamic calendar, coordinating with product and business.',
    },
    stack: [t('React'), t('TypeScript')],
    ask: 'roots',
  },
  {
    tags: ['mobile'],
    tag: { es: 'Tiempo real · Roots', en: 'Real time · Roots' },
    num: { es: 'Chat<small>en vivo + notificaciones</small>', en: 'Chat<small>live + notifications</small>' },
    title: { es: 'Red social tipo LinkedIn', en: 'LinkedIn-style social network' },
    text: {
      es: 'Roles, permisos, notificaciones en tiempo real y mensajería entre usuarios.',
      en: 'Roles, permissions, real-time notifications and messaging between users.',
    },
    stack: [t('React'), { es: 'Tiempo real', en: 'Real time' }, { es: 'Roles y permisos', en: 'Roles and permissions' }],
    ask: 'redsocial',
  },
  {
    tags: ['gestion'],
    tag: { es: 'Migración · TSG-SYSTEM', en: 'Migration · TSG-SYSTEM' },
    num: { es: '−70%<small>tiempos de procesamiento</small>', en: '−70%<small>processing time</small>' },
    title: { es: 'De escritorio a web', en: 'From desktop to web' },
    text: {
      es: 'Accesibilidad del 0% al 100% desde múltiples dispositivos, con CRUD complejos, Redux y TypeScript.',
      en: 'Accessibility from 0% to 100% across multiple devices, with complex CRUD, Redux and TypeScript.',
    },
    stack: [t('React'), t('Redux'), t('TypeScript')],
    ask: 'tsg',
  },
];
