import type { L10n } from '../../lib/l10n';

const t = (v: string): L10n => ({ es: v, en: v });
const rest: L10n = { es: 'APIs REST', en: 'REST APIs' };

export const stackHead = {
  eyebrow: { es: 'Stack', en: 'Stack' },
  title: { es: 'Con qué trabaja.', en: 'What he works with.' },
  lead: {
    es: 'Núcleo: React, Next.js y TypeScript en web y mobile, con backend en Node.js y NestJS.',
    en: 'Core: React, Next.js and TypeScript on web and mobile, with a Node.js / NestJS backend.',
  },
} satisfies Record<string, L10n>;

export const skillGroups: { title: L10n; items: L10n[] }[] = [
  { title: t('Frontend'), items: ['React', 'React Native', 'Next.js', 'TypeScript', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Tailwind CSS', 'Material UI', 'Bootstrap'].map(t) },
  { title: { es: 'Estado y datos', en: 'State and data' }, items: [t('Redux'), t('Zustand'), t('React Query'), t('SWR'), rest, t('GraphQL')] },
  {
    title: t('Backend'),
    items: [t('Node.js'), t('NestJS'), rest, t('TypeORM'), { es: 'Microservicios', en: 'Microservices' }, { es: 'Autenticación y autorización', en: 'Authentication & authorization' }],
  },
  { title: { es: 'Bases de datos', en: 'Databases' }, items: [t('PostgreSQL'), t('MongoDB'), { es: 'Diseño y modelado de datos', en: 'Data design and modeling' }] },
  {
    title: { es: 'Seguridad y calidad', en: 'Security and quality' },
    items: [
      t('OWASP'), t('JWT'), { es: 'Validación de inputs', en: 'Input validation' }, t('Clean Code'), t('SOLID'), t('Jest'), t('React Testing Library'),
      { es: 'Accesibilidad', en: 'Accessibility' }, { es: 'SEO técnico', en: 'Technical SEO' }, { es: 'Rendimiento web', en: 'Web performance' },
    ],
  },
  {
    title: { es: 'DevOps y herramientas', en: 'DevOps and tools' },
    items: ['Docker', 'CI/CD', 'Git', 'GitHub', 'GitLab', 'Figma', 'Vite', 'Astro', 'WordPress', 'Azure', 'Trello', 'ClickUp'].map(t),
  },
  { title: { es: 'IA aplicada', en: 'Applied AI' }, items: ['Cursor', 'Codex', 'Claude', 'LLMs', 'MCP'].map(t) },
  {
    title: { es: 'Metodologías', en: 'Methodologies' },
    items: [
      t('Agile / Scrum'), { es: 'Resolución de problemas', en: 'Problem solving' }, { es: 'Pensamiento analítico', en: 'Analytical thinking' },
      { es: 'Trabajo en equipo', en: 'Teamwork' }, { es: 'Comunicación efectiva', en: 'Effective communication' }, { es: 'Aprendizaje continuo', en: 'Continuous learning' },
    ],
  },
  {
    title: { es: 'Educación y certificaciones', en: 'Education and certifications' },
    items: [{ es: 'Ing. en Informática · Siglo 21', en: 'Computer Eng. · Siglo 21' }, t('OpenAI'), t('Claude'), t('GitHub Copilot')],
  },
];
