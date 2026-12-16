import type { ImageMetadata } from 'astro';
import type { L10n } from '../lib/l10n';
import vogue from '../assets/projects/vogue.jpg';
import misconsultas from '../assets/projects/misconsultas.jpg';
import magneto from '../assets/projects/magneto.jpg';
import cafe from '../assets/projects/cafe.jpg';

/** A technology chip: a plain string (same in both languages) or an `L10n`. */
export type Tech = string | L10n;

export interface Project {
  /** Id of the knowledge-base topic used by the "ask" button (`data-ask`). */
  askId: 'vogue' | 'misconsultas' | 'magneto' | 'cafe';
  name: string;
  tag: L10n;
  description: L10n;
  result?: { value: string; label: L10n };
  tech: Tech[];
  url: string;
  /** Text shown in the fake browser address bar. */
  host: string;
  image: ImageMetadata;
  alt: L10n;
}

const plain = (text: string): L10n => ({ es: text, en: text });

/** Order matters (S8): Café Ritual is last. */
export const projects: Project[] = [
  {
    askId: 'vogue',
    name: 'Vogue El Salvador',
    tag: plain('E-commerce · Roots'),
    description: {
      es: 'Plataforma moderna de e-commerce. Desarrollo integral (Full Stack) con carrito de compras, gestión de inventario, pasarela de pagos y panel de administración.',
      en: 'Modern e-commerce platform. Full Stack development with shopping cart, inventory management, payment gateways and admin dashboard.',
    },
    result: { value: '+150%', label: { es: 'ventas online', en: 'online sales' } },
    tech: ['React', 'TypeScript', 'Node.js', 'NestJS', 'PostgreSQL', 'GitLab'],
    url: 'https://vogueelsalvador.com/',
    host: 'vogueelsalvador.com',
    image: vogue,
    alt: {
      es: 'Recorrido por la página de inicio de Vogue El Salvador: portada de lanzamientos, nuevos productos, ofertas y catálogo digital',
      en: 'Walkthrough of the Vogue El Salvador home page: launch banner, new products, deals and digital catalog',
    },
  },
  {
    askId: 'misconsultas',
    name: 'Mis Consultas',
    tag: { es: 'Fintech · Fiserv', en: 'Fintech · Fiserv' },
    description: {
      es: 'Plataforma tecnológica financiera enfocada en seguridad y alto rendimiento. Primero en web y ahora en app nativa: la llevó desde cero hasta iOS y Play Store, con todo el flujo de cuotificación.',
      en: 'Fintech platform focused on security and high performance. Web first and now a native app: built from scratch and shipped to iOS and the Play Store, with the full installment-plan flow.',
    },
    tech: [
      'TypeScript',
      'React Native',
      { es: 'App iOS y Android', en: 'iOS and Android app' },
      { es: 'Cuotificación', en: 'Installment plans' },
    ],
    url: 'https://misconsultas.com.ar/home',
    host: 'misconsultas.com.ar',
    image: misconsultas,
    alt: {
      es: 'Recorrido por la página de inicio de Mis Consultas: gestión de tarjetas, app móvil y entidades adheridas',
      en: 'Walkthrough of the Mis Consultas home page: card management, mobile app and member institutions',
    },
  },
  {
    askId: 'magneto',
    name: 'Magneto HR',
    tag: { es: 'Red social profesional · Roots', en: 'Professional social network · Roots' },
    description: {
      es: 'Red social profesional enfocada en la búsqueda de empleo. Diseño UI/UX avanzado, interfaces interactivas y pruebas unitarias para garantizar la estabilidad.',
      en: 'Professional social network focused on job seeking. Advanced UI/UX design, interactive interfaces and unit tests to ensure stability.',
    },
    tech: [
      'React',
      'Next.js',
      'UI/UX',
      { es: 'Pruebas unitarias', en: 'Unit testing' },
      'Tailwind CSS',
      'WebSockets',
      { es: 'Chat en vivo', en: 'Live chat' },
    ],
    url: 'https://magnetohr.com/es/jobseeker',
    host: 'magnetohr.com',
    image: magneto,
    alt: {
      es: 'Recorrido por la página de inicio de Magneto HR: portada «Connecting Talent and Opportunity», agente de IA Polaris y funciones premium',
      en: 'Walkthrough of the Magneto HR home page: «Connecting Talent and Opportunity» hero, the Polaris AI agent and premium features',
    },
  },
  {
    askId: 'cafe',
    name: 'Café Ritual',
    tag: { es: 'Sitio web · Roots', en: 'Website · Roots' },
    description: {
      es: 'Demo de un encargo real (el proyecto original no puede mostrarse por política de seguridad): portada con propuesta de valor, carta interactiva con filtros, galería y reserva de mesa con Firebase.',
      en: 'Demo of a real commission (the original project cannot be shown because of a security policy): hero with value proposition, interactive menu with filters, gallery and table booking with Firebase.',
    },
    tech: [
      'React',
      'Firebase',
      { es: 'Carta interactiva', en: 'Interactive menu' },
      { es: 'Formulario de reservas', en: 'Booking form' },
      { es: 'Galería', en: 'Gallery' },
    ],
    url: 'https://cafe-ritual.netlify.app/',
    host: 'cafe-ritual.netlify.app',
    image: cafe,
    alt: {
      es: 'Recorrido por el sitio de Café Ritual: portada «Donde el café se convierte en ritual», historia del local, carta con filtros, galería y formulario de reservas',
      en: "Walkthrough of the Café Ritual site: «Where coffee becomes a ritual» hero, the venue's story, a menu with filters, a gallery and a booking form",
    },
  },
];

/** Section copy (texts verbatim from the boceto). */
export const projectsCopy = {
  eyebrow: { es: 'Proyectos', en: 'Projects' },
  title: { es: 'Mirá cómo se ven.', en: 'See how they look.' },
  lead: {
    es: 'Cuatro proyectos reales. Seguí bajando para recorrer cada sitio, o preguntale al perfil por el detalle.',
    en: 'Four real projects. Keep scrolling to walk through each site, or ask the profile for the detail.',
  },
  hint: { es: 'Seguí bajando', en: 'Keep scrolling' },
  note: {
    es: 'Los proyectos de Fiserv y TSG-SYSTEM son de uso interno y se explican en Casos.',
    en: 'The Fiserv and TSG-SYSTEM projects are internal and are explained in Cases.',
  },
  visit: { es: 'Visitar sitio ↗', en: 'Visit site ↗' },
  ask: { es: 'Preguntar sobre este proyecto', en: 'Ask about this project' },
  navLabel: { es: 'Proyectos', en: 'Projects' },
  slideLabel: (n: number, total: number, name: string): L10n => ({
    es: `Proyecto ${n} de ${total}: ${name}`,
    en: `Project ${n} of ${total}: ${name}`,
  }),
  goLabel: (n: number, name: string): L10n => ({
    es: `Ir al proyecto ${n}: ${name}`,
    en: `Go to project ${n}: ${name}`,
  }),
  visitLabel: (name: string): L10n => ({
    es: `Visitar sitio: ${name} (se abre en otra pestaña)`,
    en: `Visit site: ${name} (opens in a new tab)`,
  }),
};
