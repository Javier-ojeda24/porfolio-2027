import type { L10n } from '../../lib/l10n';

const t = (v: string): L10n => ({ es: v, en: v });

export const experienceHead = {
  eyebrow: { es: 'Experiencia', en: 'Experience' },
  /** Trusted HTML (line break). */
  title: { es: 'Cuatro etapas,<br>un mismo criterio.', en: 'Four stages,<br>one standard.' },
  details: { es: 'Ver detalle en el chat', en: 'See details in the chat' },
  current: { es: 'actual', en: 'current' },
} satisfies Record<string, L10n>;

export interface Job {
  current?: boolean;
  /** Earliest entry: rendered as a wide card so the grid has no orphan. */
  first?: boolean;
  when: L10n;
  company: string;
  where: L10n;
  bullets: L10n[];
  ask: string;
}

export const jobs: Job[] = [
  {
    current: true,
    when: { es: 'Ago 2025 – Presente', en: 'Aug 2025 – Present' },
    company: 'Fiserv',
    where: { es: 'Encargado del frontend · Buenos Aires', en: 'Frontend lead · Buenos Aires' },
    bullets: [
      { es: 'Lidera el frontend del proyecto junto con producto y organiza las tareas del equipo.', en: 'Leads the project frontend together with product and organizes the team tasks.' },
      { es: 'Desarrollo frontend de una app fintech para el ecosistema Mastercard.', en: 'Frontend development of a fintech app for the Mastercard ecosystem.' },
      { es: 'Gestión de tarjetas en tiempo real: dar de baja, denunciar, pausar y deshabilitar.', en: 'Real-time card management: block, report, pause and disable.' },
      { es: 'Chatbot con IA que redujo la carga del equipo de soporte.', en: "AI chatbot that reduced the support team's load." },
      { es: 'React Native para iOS y Android y componentes Next.js con SSR.', en: 'React Native for iOS and Android and Next.js components with SSR.' },
    ],
    ask: 'fiserv',
  },
  {
    when: { es: 'Ago 2023 – Ago 2025', en: 'Aug 2023 – Aug 2025' },
    company: 'Roots',
    where: { es: 'Frontend Developer · Remoto', en: 'Frontend Developer · Remote' },
    bullets: [
      { es: 'Arquitectura y desarrollo integral (frontend y backend) de una plataforma fintech escalable.', en: 'End-to-end architecture and development (frontend and backend) of a scalable fintech platform.' },
      { es: 'Magneto HR, red social profesional con Next.js, Node.js y WebSockets: chat y notificaciones en tiempo real.', en: 'Magneto HR, a professional social network with Next.js, Node.js and WebSockets: live chat and real-time notifications.' },
      { es: 'E-commerce Vogue El Salvador desde cero (+150% ventas) y panel administrativo (+60% de eficiencia).', en: 'Vogue El Salvador, an e-commerce store from scratch (+150% sales), and an admin panel (+60% efficiency).' },
      { es: 'APIs REST con PostgreSQL, aplicando Clean Code y principios SOLID.', en: 'REST APIs with PostgreSQL, applying Clean Code and SOLID principles.' },
    ],
    ask: 'roots',
  },
  {
    when: { es: 'Jul 2022 – Ago 2023', en: 'Jul 2022 – Aug 2023' },
    company: 'TSG-SYSTEM',
    where: t('Frontend Developer · Buenos Aires'),
    bullets: [
      { es: 'Migración completa (frontend y backend) de un sistema de escritorio a web: −70% en tiempos de procesamiento.', en: 'Complete migration (frontend and backend) of a desktop system to the web: −70% processing time.' },
      { es: 'Backend con Node.js y base de datos estructurada para grandes volúmenes de datos.', en: 'Node.js backend and a structured database for large volumes of data.' },
      { es: 'Redux y refactorización completa a TypeScript.', en: 'Redux and a complete refactor to TypeScript.' },
    ],
    ask: 'tsg',
  },
  {
    first: true,
    when: { es: 'Dic 2021 – Jun 2022', en: 'Dec 2021 – Jun 2022' },
    company: 'Henry',
    where: { es: 'Full Stack (académico) · Remoto', en: 'Full Stack (academic) · Remote' },
    bullets: [
      { es: 'Not-Waste: app para buscar y reservar comidas en Buenos Aires, creada en equipo con SCRUM.', en: 'Not-Waste: an app to find and book meals in Buenos Aires, built as a team with SCRUM.' },
      { es: 'Countries-App: SPA para consultar países y crear actividades, con React, Redux, Node.js, Express y PostgreSQL.', en: 'Countries-App: an SPA to look up countries and create activities, with React, Redux, Node.js, Express and PostgreSQL.' },
    ],
    ask: 'henry',
  },
];
