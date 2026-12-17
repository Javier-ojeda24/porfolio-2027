import type { KbEntry, SpecialEntry } from './types';

/* Spanish knowledge base. Source of truth: Javier Ojeda's CV. Ported as-is from reference/boceto-src/knowledge-base.js.
   The html answers are trusted static content. Only change: the CV link points at /Javier-Ojeda-CV-Frontend-Mobile.pdf (site root) instead of the relative assets/ path. */
export const KB: readonly KbEntry[] = [
  {
    id: 'perfil',
    label: '¿Quién es Javier y qué hace?',
    kw: ['quien es', 'quien sos', 'perfil', 'resumen', 'presentate', 'presentacion', 'sobre javier', 'sobre el', 'describe', 'a que se dedica', 'que hace javier', 'sobre javier', 'about', 'presentame', '5 anos', 'cinco anos'],
    html: `<p>Javier Ojeda es <strong>Frontend Developer (web y mobile) con conocimiento de backend</strong>, con <strong>5 años de experiencia</strong> creando interfaces web y aplicaciones móviles escalables, de alto rendimiento y orientadas a las necesidades del negocio.</p>
<p>Se especializa en <strong>React, React Native, Next.js y TypeScript</strong> y suma experiencia en backend con <strong>Node.js y NestJS</strong>, bases de datos (<strong>PostgreSQL y MongoDB</strong>), integración de APIs REST, pruebas y paneles de gestión. Trabajó en <strong>fintech y e-commerce</strong>, además de mantenimiento y migración de aplicaciones.</p>
<p>Su forma de trabajar: entender el producto de punta a punta y construir soluciones <strong>claras, mantenibles y centradas en la experiencia de usuario</strong>, con diseño «pixel-perfect» y Clean Code. También aplica inteligencia artificial para mejorar la productividad.</p>
<p>Hoy trabaja en <strong>Fiserv</strong> (desde agosto de 2025) como <strong>encargado del frontend</strong>, liderando el proyecto junto con producto. Cursa Ingeniería en Informática en la Universidad Siglo 21 y planea recibirse en 2027.</p>
<p>Busca roles de <strong>frontend, mobile (nativo) y también full stack</strong>, y está abierto a ofertas.</p>`,
    src: 'Resumen profesional · Portfolio',
    follow: ['logros', 'backend', 'experiencia'],
  },
  {
    id: 'fortalezas',
    label: '¿Por qué contratarlo?',
    kw: ['contratar', 'contratarlo', 'por que', 'fortalezas', 'fortaleza', 'valor', 'aporta', 'aportar', 'diferencial', 'ventajas', 'ventaja', 'candidato', 'fit', 'destaca', 'mejor'],
    html: `<p>Sobre la base de lo que declara su CV, estas son las razones más sólidas:</p>
<ul>
<li><strong>Resultados medibles.</strong> +150% en ventas online, −40% en tiempo de carga, más de 80% de tráfico orgánico, +60% de eficiencia operativa con un panel administrativo y −70% en tiempos de procesamiento en un sistema de gestión.</li>
<li><strong>Experiencia en contextos donde el error cuesta.</strong> Flujos de consumos, abonos y cuotificaciones en una app fintech del ecosistema Mastercard, cuidando la precisión de los datos y la seguridad frontend.</li>
<li><strong>Web y mobile.</strong> Trabaja tanto con React/Next.js como con React Native para iOS y Android, así que puede cubrir ambos mundos con una misma base de conocimiento.</li>
<li><strong>Frontend con conocimiento de backend.</strong> Además de React y Next.js, conoce el servidor (Node.js y NestJS), bases de datos PostgreSQL y MongoDB y buenas prácticas de seguridad (OWASP, JWT), así que entiende el producto de punta a punta.</li>
<li><strong>Arquitectura ordenada.</strong> TypeScript, Redux/Zustand y React Query para organizar estado, datos remotos y componentes reutilizables.</li>
<li><strong>Visión de producto.</strong> Coordinó con equipos de producto y negocio para alinear interfaces, flujos y métricas con los objetivos del proyecto.</li>
<li><strong>IA con criterio.</strong> Usa Cursor, Codex y Claude para acelerar análisis y desarrollo, manteniendo la revisión técnica.</li>
</ul>
<p>Las cifras son las que figuran en su CV; si querés profundizar en alguna, preguntame por el caso concreto.</p>`,
    src: 'Logros destacados · Experiencia profesional',
    follow: ['logros', 'backend', 'ia'],
  },
  {
    id: 'logros',
    label: '¿Qué logros y proyectos destacan?',
    kw: ['proyecto', 'proyectos', 'logro', 'logros', 'destacado', 'destacados', 'resultados', 'resultado', 'metricas', 'metrica', 'hizo', 'caso', 'casos', 'impacto', 'numeros', 'portfolio', 'trabajos destacados'],
    html: `<p>Los logros y proyectos más importantes, según su CV y su portfolio:</p>
<ul>
<li><strong>Producto fintech (Fiserv):</strong> flujos de gestión de tarjetas en tiempo real (dar de baja, denunciar, pausar y deshabilitar), pantallas de consumos, abonos y cuotificaciones, y un chatbot con IA que redujo la carga operativa del equipo de soporte.</li>
<li><strong>E-commerce (Roots):</strong> plataforma construida desde cero con React, Next.js y Tailwind CSS que ayudó a <strong>incrementar las ventas online en 150%</strong>.</li>
<li><strong>Rendimiento y SEO (Roots):</strong> <strong>40% menos de tiempo de carga</strong> y <strong>más de 80% de tráfico orgánico</strong>.</li>
<li><strong>Panel administrativo (Roots):</strong> gestión de productos, usuarios y reseñas; mejoró la eficiencia operativa en <strong>60%</strong> y redujo errores manuales.</li>
<li><strong>Red social profesional (Roots):</strong> Next.js y Node.js con WebSockets para chat en vivo y notificaciones en tiempo real, roles y permisos.</li>
<li><strong>Migración de escritorio a web (TSG-SYSTEM):</strong> frontend y backend, accesibilidad del 0% al 100% y <strong>−70% en tiempos de procesamiento</strong>.</li>
</ul>
<p><strong>Proyectos destacados de su portfolio:</strong></p>
<ul>
<li><a href="https://vogueelsalvador.com/" target="_blank" rel="noopener">Vogue El Salvador</a>: e-commerce full stack de Roots (+150% en ventas online), con carrito, inventario, pasarela de pagos y panel de administración.</li>
<li><a href="https://misconsultas.com.ar/home" target="_blank" rel="noopener">Mis Consultas</a>: plataforma fintech enfocada en seguridad y alto rendimiento.</li>
<li><a href="https://magnetohr.com/es/jobseeker" target="_blank" rel="noopener">Magneto HR</a>: red social profesional de Roots, enfocada en la búsqueda de empleo, con chat en vivo.</li>
<li><a href="https://cafe-ritual.netlify.app/" target="_blank" rel="noopener">Café Ritual</a>: sitio web de Roots para una cafetería de especialidad, con carta interactiva y reserva de mesa.</li>
</ul>
<p>Podés pedirme el detalle de cualquiera de ellos.</p>`,
    src: 'Logros destacados · Experiencia profesional · Portfolio',
    follow: ['vogue', 'misconsultas', 'magneto', 'ecommerce', 'fintech', 'paneles'],
  },
  {
    id: 'vogue',
    label: '¿Qué es Vogue El Salvador?',
    kw: ['vogue', 'el salvador', 'inventario', 'pasarela de pagos', 'pasarela', 'cliente de vogue'],
    html: `<p><strong>Vogue El Salvador</strong> es una plataforma moderna de <strong>e-commerce</strong> con desarrollo integral (Full Stack): carrito de compras, gestión de inventario, pasarela de pagos y panel de administración.</p>
<p>Es el e-commerce que desarrolló en <strong>Roots</strong>, <strong>como full stack, desde cero hasta producción</strong>: del lado del cliente y también del backend, donde dio soporte armando las <strong>rutas y la funcionalidad de los métodos de pago</strong>. Según su CV, la experiencia de compra ayudó a <strong>incrementar las ventas online en un 150%</strong>.</p>
<p><strong>Tecnologías:</strong> React, TypeScript, Node.js, NestJS, PostgreSQL y GitLab.</p>
<p>Podés visitarlo en <a href="https://vogueelsalvador.com/" target="_blank" rel="noopener">vogueelsalvador.com</a>.</p>`,
    src: 'Portfolio · Proyectos destacados',
    follow: ['ecommerce', 'backend', 'misconsultas'],
  },
  {
    id: 'misconsultas',
    label: '¿Qué es Mis Consultas?',
    kw: ['mis consultas', 'misconsultas'],
    html: `<p><strong>Mis Consultas</strong> es una plataforma tecnológica financiera (<strong>fintech</strong>) enfocada en <strong>seguridad y alto rendimiento</strong>. Es el producto en el que trabaja en <strong>Fiserv</strong>: primero se hizo la versión web y después se está desarrollando la <strong>app nativa</strong>.</p>
<p>Javier hizo la app <strong>desde cero hasta publicarla en iOS (App Store) y Android (Play Store)</strong>, e integró todo el flujo de <strong>cuotificación</strong> y los demás flujos de la app.</p>
<p>Podés visitarlo en <a href="https://misconsultas.com.ar/home" target="_blank" rel="noopener">misconsultas.com.ar</a>.</p>`,
    src: 'Portfolio · Proyectos destacados',
    follow: ['fintech', 'backend', 'calidad'],
  },
  {
    id: 'magneto',
    label: '¿Qué es Magneto HR?',
    kw: ['magneto', 'magneto hr', 'magnetohr', 'busqueda de empleo', 'red social profesional', 'bolsa de trabajo'],
    html: `<p><strong>Magneto HR</strong> es una <strong>red social profesional</strong> enfocada en la búsqueda de empleo. Javier trabajó en diseño <strong>UI/UX avanzado</strong>, desarrollo de interfaces interactivas y pruebas unitarias para garantizar la estabilidad.</p>
<p>Es la red social profesional que construyó en <strong>Roots</strong>, con chat en vivo y notificaciones en tiempo real (WebSockets), roles y permisos. Su tarea ahí fue el <strong>chat en vivo y las notificaciones en tiempo real del lado del frontend</strong>, usando WebSockets.</p>
<p><strong>Tecnologías:</strong> React, Next.js, diseño UI/UX, pruebas unitarias y Tailwind CSS.</p>
<p>Podés visitarlo en <a href="https://magnetohr.com/es/jobseeker" target="_blank" rel="noopener">magnetohr.com</a>.</p>`,
    src: 'Portfolio · Proyectos destacados',
    follow: ['redsocial', 'calidad', 'stack'],
  },
  {
    id: 'experiencia',
    label: '¿Dónde trabajó y qué hizo en cada lugar?',
    kw: ['anos de experiencia', 'cuantos anos', 'antiguedad', 'experiencia laboral', 'su experiencia', 'toda su experiencia', 'trayectoria', 'trabajos', 'empleos', 'historial', 'empresas', 'empresa', 'donde trabajo', 'donde trabaja', 'puestos', 'roles anteriores', 'recorrido'],
    html: `<p>Según su CV y su portfolio, su recorrido profesional es este (del más reciente al más antiguo):</p>
<ul>
<li><strong>Fiserv</strong> · Encargado del frontend (lidera el proyecto) · Buenos Aires · ago 2025 – presente. Frontend de una app fintech para Mastercard (Mis Consultas), con flujos de gestión de tarjetas y un chatbot con IA; primero en web y ahora la app nativa con React Native.</li>
<li><strong>Roots</strong> (fintech, e-commerce y red social) · Frontend Developer · remoto · ago 2023 – ago 2025. Arquitectura y desarrollo (frontend y backend) de una plataforma fintech, una red social profesional con WebSockets, un e-commerce desde cero y un panel administrativo.</li>
<li><strong>TSG-SYSTEM</strong> · Frontend Developer · Buenos Aires · jul 2022 – ago 2023. Migración completa (frontend y backend) de un sistema de escritorio a web, con Node.js, base de datos estructurada, Redux y TypeScript.</li>
<li><strong>Henry</strong> · Full Stack (académico) · remoto · dic 2021 – jun 2022. Su primera experiencia: <strong>Not-Waste</strong> (app para buscar y reservar comidas en Buenos Aires, en equipo y con SCRUM) y <strong>Countries-App</strong> (SPA de consulta de países).</li>
</ul>
<p>Tiene <strong>5 años de experiencia</strong> en total, contados desde diciembre de 2021. Preguntame por Fiserv, Roots, TSG-SYSTEM o Henry para ver el detalle.</p>`,
    src: 'Experiencia profesional · Portfolio',
    follow: ['fiserv', 'roots', 'tsg', 'henry'],
  },
  {
    id: 'fiserv',
    label: '¿Qué hace hoy en Fiserv?',
    kw: ['fiserv', 'mastercard', 'en que trabaja', 'de que trabaja', 'actual', 'actualmente', 'presente', 'ahora', 'hoy', 'trabajo actual', 'donde trabaja ahora'],
    html: `<p>Desde <strong>agosto de 2025</strong> es el <strong>encargado del frontend</strong> en <strong>Fiserv</strong> (Buenos Aires): lidera el proyecto junto con producto y va organizando las tareas. El producto es <strong>Mis Consultas</strong>: primero se desarrolló en web y ahora se está haciendo la app nativa. Su trabajo combina web y mobile:</p>
<ul>
<li><strong>Desarrollo frontend</strong> de una aplicación fintech para el ecosistema de tarjetas Mastercard, asegurando una experiencia consistente, responsive y altamente segura.</li>
<li><strong>Gestión de tarjetas en tiempo real:</strong> flujos complejos para dar de baja, denunciar, pausar y deshabilitar tarjetas.</li>
<li><strong>Chatbot con Inteligencia Artificial</strong> para asistir al usuario, que disminuyó significativamente la carga operativa del equipo de soporte.</li>
<li>Pantallas de <strong>consumos, abonos y cuotificaciones</strong>, con foco en claridad visual, precisión de datos y usabilidad.</li>
<li>Desarrollo y mantenimiento de <strong>aplicaciones móviles con React Native</strong> para iOS y Android.</li>
<li>Integración con <strong>APIs REST y servicios internos</strong> y componentes <strong>Next.js</strong> orientados a SSR, rendimiento, reutilización y escalabilidad.</li>
<li>Colaboración en la <strong>migración y evolución</strong> de aplicaciones existentes, con buenas prácticas de seguridad frontend, pruebas y revisión de código.</li>
</ul>`,
    src: 'Experiencia profesional · Fiserv · Portfolio',
    follow: ['fintech', 'ia', 'mobile'],
  },
  {
    id: 'roots',
    label: '¿Qué construyó en Roots?',
    kw: ['roots', 'lider', 'lidero', 'liderazgo', 'liderar', 'equipo', 'coordino', 'coordinacion', 'producto y negocio', 'negocio'],
    html: `<p>En <strong>Roots</strong> (ago 2023 – ago 2025, remoto) fue <strong>Frontend Developer</strong> en una empresa que abarcaba fintech, e-commerce y una red social. Fue su etapa de mayor alcance:</p>
<ul>
<li><strong>Arquitectura y desarrollo integral (frontend y backend)</strong> de una plataforma fintech escalable con gestión de usuarios, entrevistas y calendario dinámico; lideró el frontend y optimizó los flujos de negocio y las métricas internas.</li>
<li>Diseñó e implementó la <strong>red social profesional Magneto HR con Next.js y Node.js</strong>, con <strong>WebSockets</strong> para chat en vivo y notificaciones en tiempo real, roles y permisos.</li>
<li>Desarrolló un <strong>e-commerce desde cero</strong> (<strong>Vogue El Salvador</strong>) con React, Next.js y Tailwind CSS, incrementando las ventas online en un 150%.</li>
<li>Integró bases de datos relacionales (<strong>PostgreSQL</strong>) y creó <strong>APIs REST robustas</strong> aplicando Clean Code y principios SOLID.</li>
<li>Implementó un <strong>panel administrativo</strong> para productos, usuarios y reseñas: +60% de eficiencia operativa y menos errores manuales.</li>
<li>Aplicó <strong>SEO técnico, lazy loading y optimización de recursos</strong>: más de 80% de tráfico orgánico y 40% menos de tiempo de carga.</li>
<li>Desarrolló el sitio de la cafetería <strong>Café Ritual</strong>, con carta interactiva y formulario de reserva de mesa.</li>
<li><strong>Coordinó con producto y negocio</strong> para alinear interfaces, flujos y métricas con los objetivos del proyecto.</li>
</ul>`,
    src: 'Experiencia profesional · Roots · Portfolio',
    follow: ['ecommerce', 'redsocial', 'backend'],
  },
  {
    id: 'tsg',
    label: '¿Qué hizo en TSG-SYSTEM?',
    kw: ['tsg', 'migracion', 'migrar', 'migro', 'escritorio', 'desktop', 'crud', 'sistema de gestion', 'accesibilidad del 0'],
    html: `<p>En <strong>TSG-SYSTEM</strong> (julio 2022 – agosto 2023, Buenos Aires) fue <strong>Frontend Developer</strong> y trabajó en modernizar un sistema existente:</p>
<ul>
<li><strong>Migración completa (frontend y backend)</strong> de un sistema legacy de escritorio hacia una arquitectura web moderna: accesibilidad del 0% al 100% desde múltiples dispositivos y <strong>−70% en tiempos de procesamiento</strong>.</li>
<li><strong>Backend con Node.js</strong> y diseño de una base de datos estructurada para manejar grandes volúmenes de datos transaccionales, con CRUD complejos.</li>
<li><strong>Redux y refactorización completa a TypeScript</strong>: mejor mantenibilidad, consistencia del estado y rendimiento (aproximadamente 80%), y prevención de bugs.</li>
<li><strong>Dashboards, tablas dinámicas, filtros avanzados y formularios críticos</strong> para decisiones basadas en datos.</li>
<li>Integración de la interfaz web con <strong>APIs REST y modelos de datos existentes</strong>.</li>
</ul>
<p>Es el antecedente directo de su experiencia actual en migración y evolución de aplicaciones en Fiserv.</p>`,
    src: 'Experiencia profesional · TSG-SYSTEM · Portfolio',
    follow: ['backend', 'estado', 'roots'],
  },
  {
    id: 'henry',
    label: '¿Cómo empezó y qué hizo en Henry?',
    kw: ['henry', 'not waste', 'notwaste', 'countries app', 'primer trabajo', 'primera experiencia', 'primeros pasos', 'sus inicios', 'como empezo', 'como arranco', 'donde empezo', 'bootcamp', 'academico'],
    html: `<p>Su primera experiencia en desarrollo fue en <strong>Henry</strong> (diciembre 2021 – junio 2022, remoto), como <strong>académico Full Stack</strong>, trabajando con metodologías ágiles (SCRUM), pensamiento creativo, resolución de problemas, trabajo en equipo, comunicación y autonomía:</p>
<ul>
<li><strong>Not-Waste:</strong> una app para buscar y reservar comidas en cualquier parte de Buenos Aires, creada en equipo.</li>
<li><strong>Countries-App:</strong> una SPA para consultar información de distintos países (población, continente, etc.) donde además se pueden crear actividades asociadas a uno o varios países. Stack: React, Redux, Node.js, Express y PostgreSQL.</li>
</ul>
<p>De ahí salió la base Full Stack (React, Redux, Node, bases de datos) sobre la que siguió con TSG-SYSTEM, Roots y Fiserv. Por eso cuenta <strong>5 años de experiencia</strong> desde diciembre de 2021.</p>`,
    src: 'Experiencia · Henry · LinkedIn',
    follow: ['tsg', 'stack', 'educacion'],
  },
  {
    id: 'fintech',
    label: '¿Qué experiencia tiene en fintech?',
    kw: ['fintech', 'financiero', 'financiera', 'financiera', 'tarjeta', 'tarjetas', 'cuotificacion', 'cuotificaciones', 'consumos', 'abonos', 'pagos', 'banca', 'transaccion', 'transaccional', 'dinero', 'seguridad financiera'],
    html: `<p>Fintech es el sector donde más trabajó en su etapa reciente, en tres contextos:</p>
<p><strong>Fiserv (actual).</strong> Frontend de una app del ecosistema de tarjetas Mastercard: flujos en tiempo real para dar de baja, denunciar, pausar y deshabilitar tarjetas, pantallas de <strong>consumos, abonos y cuotificaciones</strong> y un <strong>chatbot con IA</strong> para soporte. Integra APIs REST y servicios internos, con seguridad frontend, pruebas y revisión de código.</p>
<p><strong>Roots.</strong> Arquitectura y desarrollo (frontend y backend) de una plataforma fintech escalable con usuarios, entrevistas y calendario dinámico.</p>
<p><strong>Mis Consultas</strong> (<a href="https://misconsultas.com.ar/home" target="_blank" rel="noopener">misconsultas.com.ar</a>). Plataforma fintech enfocada en seguridad y alto rendimiento, con frontend y backend, pruebas unitarias exhaustivas y protocolos de seguridad estrictos.</p>
<p>El hilo común: interfaces donde un dato mal mostrado tiene consecuencias, así que prioriza <strong>precisión, seguridad y claridad</strong> por encima del efecto visual.</p>`,
    src: 'Experiencia profesional · Fiserv, Roots · Portfolio',
    follow: ['fiserv', 'misconsultas', 'calidad'],
  },
  {
    id: 'ecommerce',
    label: '¿Cómo logró +150% en ventas online?',
    kw: ['e commerce', 'ecommerce', 'tienda', 'ventas', 'vender', '150', 'compra', 'carrito', 'comercio', 'online'],
    html: `<p>En <strong>Roots</strong> desarrolló una <strong>plataforma e-commerce desde cero</strong> con <strong>React, Next.js y Tailwind CSS</strong>. Según su CV, la experiencia de compra que construyó ayudó a <strong>incrementar las ventas online en un 150%</strong>.</p>
<p>Lo que su CV documenta alrededor de ese resultado:</p>
<ul>
<li><strong>SEO técnico</strong>, lazy loading y optimización de recursos, que dejaron más de 80% de tráfico orgánico y 40% menos de tiempo de carga.</li>
<li>Un <strong>panel administrativo</strong> para gestionar productos, usuarios y reseñas, que mejoró la eficiencia operativa en 60%.</li>
<li>Integración con <strong>APIs REST</strong> y coordinación con producto y negocio para alinear flujos y métricas con los objetivos.</li>
</ul>
<p>El CV no detalla qué parte del aumento se debe a cada factor (la experiencia de compra, la velocidad o el SEO); es mejor consultarlo directamente con Javier.</p>
<p>Ese e-commerce es <strong>Vogue El Salvador</strong> (en su portfolio: React, TypeScript, Node.js, NestJS y PostgreSQL), con carrito, inventario, pasarela de pagos y panel de administración. Preguntame por ese proyecto si querés el detalle.</p>`,
    src: 'Logros destacados · Roots',
    follow: ['vogue', 'rendimiento', 'paneles'],
  },
  {
    id: 'rendimiento',
    label: '¿Cómo mejora el rendimiento y el SEO?',
    kw: ['rendimiento', 'performance', 'velocidad', 'rapido', 'carga', 'seo', 'organico', 'lazy', 'optimizacion', 'optimizar', 'optimiz', 'trafico', 'core web'],
    html: `<p>El rendimiento aparece como un resultado concreto en su CV: <strong>40% menos de tiempo de carga</strong> y <strong>más de 80% de tráfico orgánico</strong>, logrado en la plataforma e-commerce de Roots.</p>
<p>Las técnicas que menciona:</p>
<ul>
<li><strong>SEO técnico</strong> pensado desde la arquitectura (Next.js con renderizado del lado del servidor).</li>
<li><strong>Lazy loading</strong> y optimización de recursos.</li>
<li>Componentes Next.js orientados a <strong>SSR, rendimiento, reutilización y escalabilidad</strong> en su trabajo actual en Fiserv.</li>
<li>En TSG-SYSTEM, la introducción de Redux y TypeScript mejoró el rendimiento de la aplicación en aproximadamente un 80%.</li>
</ul>
<p>Además lista <strong>rendimiento web, SEO técnico y accesibilidad</strong> entre sus habilidades de calidad.</p>`,
    src: 'Logros destacados · Habilidades técnicas',
    follow: ['ecommerce', 'calidad', 'stack'],
  },
  {
    id: 'paneles',
    label: '¿Qué paneles de gestión desarrolló?',
    kw: ['panel', 'paneles', 'admin', 'administrativo', 'administracion', 'tabla', 'tablas', 'filtros', 'filtro', 'dashboard', 'dashboards', 'backoffice', 'gestion', 'formularios'],
    html: `<p>Los paneles de gestión son una constante en su carrera. Estos son los dos casos que detalla:</p>
<p><strong>Roots · panel administrativo.</strong> Permite gestionar productos, usuarios y reseñas. Mejoró la eficiencia operativa en un <strong>60%</strong> y redujo errores manuales.</p>
<p><strong>TSG-SYSTEM · sistema de gestión.</strong> CRUD complejos que redujeron tiempos de procesamiento en un <strong>70%</strong>, con dashboards, tablas dinámicas, filtros avanzados y formularios críticos para facilitar decisiones basadas en datos.</p>
<p>En ambos casos el criterio de diseño es el mismo que declara en su CV: vistas pensadas para <strong>reducir errores manuales y acelerar decisiones operativas</strong>.</p>`,
    src: 'Logros destacados · Roots, TSG-SYSTEM',
    follow: ['estado', 'tsg', 'roots'],
  },
  {
    id: 'redsocial',
    label: '¿Construyó una red social con chat en vivo?',
    kw: ['red social', 'chat', 'tiempo real', 'notificaciones', 'notificacion', 'roles', 'permisos', 'websocket', 'linkedin como', 'tipo linkedin', 'en vivo'],
    html: `<p>Sí. En <strong>Roots</strong> construyó una <strong>red social tipo LinkedIn</strong> que incluía:</p>
<ul>
<li><strong>Chat en vivo</strong> entre usuarios.</li>
<li><strong>Notificaciones en tiempo real.</strong></li>
<li><strong>Roles y permisos</strong> para controlar qué puede hacer cada tipo de usuario.</li>
</ul>
<p>Según su portfolio, la construyó con <strong>Next.js y Node.js</strong> e integró <strong>WebSockets</strong> para el chat en vivo y las notificaciones en tiempo real. El tamaño de la audiencia no está documentado: conviene preguntárselo a él directamente. Esa red social es <strong>Magneto HR</strong>, una red social profesional enfocada en la búsqueda de empleo.</p>`,
    src: 'Experiencia profesional · Roots',
    follow: ['magneto', 'roots', 'estado'],
  },
  {
    id: 'mobile',
    label: '¿Qué experiencia tiene en mobile?',
    kw: ['mobile', 'movil', 'moviles', 'react native', 'ios', 'android', 'app movil', 'apps', 'celular', 'multiplataforma', 'proyectos de mobile', 'proyecto de mobile', 'proyectos mobile', 'proyectos moviles', 'apps moviles'],
    html: `<p>Javier trabaja con <strong>React Native</strong> para iOS y Android. En <strong>Fiserv</strong> desarrolla y mantiene aplicaciones móviles multiplataforma, cuidando la <strong>calidad, la compatibilidad y la evolución</strong> de las funcionalidades.</p>
<p>Su proyecto mobile más importante es la app de <strong>Mis Consultas</strong>: la hizo <strong>desde cero hasta publicarla en iOS (App Store) y Android (Play Store)</strong>, e integró todo el flujo de cuotificación y los demás flujos. Primero el producto se hizo en web y después se está desarrollando la versión nativa.</p>
<p>También colabora en la <strong>migración y evolución de aplicaciones existentes</strong>, adaptando funcionalidades para su operación en entornos móviles.</p>
<p>Su CV lo resume así: mantenimiento y migración de aplicaciones, con atención a la compatibilidad y la calidad. Como además trabaja con React y Next.js en web, comparte componentes de lógica, tipos y patrones de estado entre ambos mundos.</p>`,
    src: 'Experiencia profesional · Habilidades técnicas',
    follow: ['fiserv', 'stack', 'estado'],
  },
  {
    id: 'cafe',
    label: '¿Qué es Café Ritual?',
    kw: ['cafe ritual', 'caferitual', 'cafeteria', 'cafe de especialidad', 'reserva de mesa', 'reservar mesa', 'coffee shop', 'carta interactiva'],
    html: `<p><strong>Café Ritual</strong> es un sitio web para una cafetería de especialidad que Javier realizó en <strong>Roots</strong>. Nació de un <strong>encargo real</strong> cuyo proyecto no puede mostrarse por política de seguridad; el que está publicado es una <strong>demo</strong>.</p>
<ul>
<li><strong>Portada y propuesta de valor:</strong> «Donde el café se convierte en ritual», con accesos directos a la carta y a la reserva.</li>
<li><strong>Historia del local</strong> con cifras destacadas.</li>
<li><strong>Carta interactiva</strong> con filtros por categoría: cafés, cócteles, cervezas y snacks.</li>
<li><strong>Galería</strong> de momentos del local.</li>
<li><strong>Formulario de reserva de mesa</strong> con horarios, cantidad de personas, fecha y nota especial.</li>
</ul>
<p><strong>Tecnologías:</strong> React y Firebase como base de datos, donde se agendan los turnos.</p>
<p>Podés ver la demo en <a href="https://cafe-ritual.netlify.app/" target="_blank" rel="noopener">cafe-ritual.netlify.app</a>.</p>`,
    src: 'Portfolio · Proyectos',
    follow: ['roots', 'magneto', 'stack'],
  },
  {
    id: 'backend',
    label: '¿Qué sabe de backend y bases de datos?',
    kw: ['backend', 'back end', 'servidor', 'node', 'nodejs', 'nestjs', 'postgres', 'postgresql', 'mongodb', 'base de datos', 'bases de datos', 'typeorm', 'microservicios', 'docker', 'ci cd', 'deploy', 'despliegue', 'jwt', 'owasp', 'autenticacion', 'full stack', 'fullstack', 'sql', 'nosql', 'devops'],
    html: `<p>Javier es <strong>Frontend Developer con conocimiento de backend</strong>. Según su portfolio, del lado del servidor trabaja con:</p>
<ul>
<li><strong>Backend:</strong> Node.js, NestJS, APIs REST, TypeORM, microservicios, autenticación y autorización, y configuración de entornos.</li>
<li><strong>Bases de datos:</strong> PostgreSQL (SQL), MongoDB (NoSQL), diseño de bases de datos y modelado de datos.</li>
<li><strong>Seguridad y calidad de código:</strong> buenas prácticas OWASP, validación de inputs, prevención de vulnerabilidades, autenticación segura con JWT, Clean Code y principios SOLID.</li>
<li><strong>DevOps:</strong> Docker, CI/CD, Git / GitHub / GitLab y despliegue.</li>
</ul>
<p>Dónde lo aplicó: en <strong>Vogue El Salvador</strong> (NestJS y PostgreSQL), en <strong>Mis Consultas</strong> (frontend y backend con pruebas unitarias y protocolos de seguridad), en <strong>Roots</strong> (APIs REST con PostgreSQL y WebSockets para tiempo real) y en <strong>TSG-SYSTEM</strong> (backend con Node.js y diseño de base de datos).</p>`,
    src: 'Habilidades técnicas · Portfolio',
    follow: ['stack', 'vogue', 'misconsultas', 'calidad'],
  },
  {
    id: 'stack',
    label: '¿Qué stack y herramientas domina?',
    kw: ['stack', 'tecnologias', 'tecnologia', 'skills', 'habilidades', 'herramientas', 'lenguajes', 'react', 'next', 'typescript', 'tailwind', 'css', 'html', 'javascript', 'graphql', 'azure', 'figma', 'git', 'vite', 'astro', 'wordpress', 'material ui', 'bootstrap', 'sabe'],
    html: `<p>Su stack técnico, según su CV y su portfolio:</p>
<ul>
<li><strong>Frontend:</strong> React.js, React Native, Next.js (SSR, SSG, ISR), TypeScript, JavaScript ES6+, HTML5, CSS3, Tailwind CSS, Material UI, Bootstrap, diseño responsive y optimización de rendimiento.</li>
<li><strong>Mobile:</strong> React Native para iOS y Android; mantenimiento y migración de aplicaciones.</li>
<li><strong>Estado y datos:</strong> Redux, Zustand, React Query, SWR, APIs REST, GraphQL.</li>
<li><strong>Backend:</strong> Node.js, NestJS, APIs REST, TypeORM, microservicios, autenticación y autorización.</li>
<li><strong>Bases de datos:</strong> PostgreSQL (SQL), MongoDB (NoSQL), diseño y modelado de datos.</li>
<li><strong>Seguridad y calidad:</strong> buenas prácticas OWASP, validación de inputs, JWT, Clean Code, SOLID, Jest, React Testing Library, rendimiento web, SEO técnico y accesibilidad.</li>
<li><strong>DevOps y herramientas:</strong> Docker, CI/CD, Git, GitHub, GitLab, Figma, Trello, ClickUp, Vite, Astro, WordPress, Azure, Linux y Windows.</li>
<li><strong>IA aplicada:</strong> Cursor, Codex, Claude, configuración de LLMs y conexión con MCP.</li>
<li><strong>Metodologías:</strong> Agile / Scrum.</li>
</ul>
<p>Su núcleo más fuerte, por años de uso y por los resultados que documenta, es <strong>React + Next.js + TypeScript</strong>, con backend en <strong>Node.js / NestJS</strong>.</p>`,
    src: 'Habilidades técnicas · Portfolio',
    follow: ['backend', 'estado', 'ia'],
  },
  {
    id: 'estado',
    label: '¿Cómo organiza el estado y la arquitectura?',
    kw: ['estado', 'redux', 'zustand', 'react query', 'swr', 'arquitectura', 'componentes', 'reutilizable', 'reutilizables', 'datos remotos', 'state', 'patrones', 'mantenible', 'mantenibilidad', 'escalable', 'escalabilidad'],
    html: `<p>Su criterio de arquitectura frontend, según el CV, se apoya en <strong>TypeScript, Redux/Zustand y React Query</strong> para organizar:</p>
<ul>
<li><strong>Estado de la aplicación</strong> (Redux o Zustand, según la complejidad).</li>
<li><strong>Datos remotos</strong> (React Query y SWR, junto con APIs REST y GraphQL).</li>
<li><strong>Componentes reutilizables</strong>, pensados para escalar y mantener.</li>
</ul>
<p>Un antecedente concreto: en TSG-SYSTEM implementó Redux y TypeScript en una aplicación existente, y mejoró la <strong>mantenibilidad, la consistencia del estado y el rendimiento</strong> en aproximadamente un 80%. En Fiserv aplica el mismo enfoque con componentes Next.js pensados para reutilización y escalabilidad.</p>`,
    src: 'Logros destacados · TSG-SYSTEM · Fiserv',
    follow: ['calidad', 'backend', 'stack'],
  },
  {
    id: 'calidad',
    label: '¿Cómo cuida la calidad, las pruebas y la seguridad?',
    kw: ['test', 'tests', 'testing', 'pruebas', 'prueba', 'jest', 'calidad', 'testing library', 'accesibilidad', 'a11y', 'seguridad', 'code review', 'revision de codigo', 'buenas practicas', 'bugs'],
    html: `<p>La calidad aparece de varias formas en su CV:</p>
<ul>
<li><strong>Pruebas:</strong> Jest y React Testing Library, con testing de componentes y validaciones, y pruebas <strong>end-to-end (E2E)</strong>.</li>
<li><strong>Revisión de código</strong> y buenas prácticas, aplicadas en Fiserv en un contexto financiero.</li>
<li><strong>Seguridad frontend</strong> como práctica explícita en su trabajo actual.</li>
<li><strong>Rendimiento web, SEO técnico y accesibilidad</strong> listados entre sus habilidades.</li>
<li><strong>Precisión de datos</strong> como prioridad en las pantallas de consumos, abonos y cuotificaciones.</li>
</ul>
<p>Con la IA mantiene el mismo criterio: la usa para acelerar análisis y desarrollo, pero <strong>manteniendo la revisión técnica</strong>.</p>
<p>En sus proyectos aplica <strong>pruebas unitarias exhaustivas</strong> (Mis Consultas, Magneto HR) y buenas prácticas de seguridad: OWASP, validación de inputs y autenticación segura con JWT.</p>`,
    src: 'Habilidades técnicas · Fiserv',
    follow: ['backend', 'ia', 'stack'],
  },
  {
    id: 'ia',
    label: '¿Cómo usa la inteligencia artificial?',
    kw: ['ia', 'ai', 'inteligencia artificial', 'cursor', 'codex', 'claude', 'llm', 'llms', 'mcp', 'copilot', 'openai', 'automatizacion', 'prompts', 'agentes', 'chatbot', 'function calling', 'structured outputs', 'salida estructurada', 'streaming'],
    html: `<p>Javier usa la IA como herramienta de productividad dentro de su flujo de desarrollo:</p>
<ul>
<li><strong>Herramientas:</strong> Cursor, Codex y Claude.</li>
<li><strong>Configuración:</strong> trabaja con LLMs y conexión con <strong>MCP</strong> para acelerar análisis, desarrollo y automatización.</li>
<li><strong>Criterio:</strong> mantiene la revisión técnica de lo que se genera.</li>
<li><strong>En producto:</strong> en Fiserv implementó un <strong>chatbot con IA</strong> para asistir a los usuarios, que redujo significativamente la carga operativa del equipo de soporte, y componentes Next.js con soporte de IA en tiempo real.</li>
<li><strong>Integración de IA en apps React y Next.js:</strong> <strong>function calling</strong>, <strong>structured outputs</strong> y <strong>streaming</strong> de respuestas en tiempo real.</li>
<li><strong>Certificaciones:</strong> OpenAI, Claude y GitHub Copilot.</li>
<li><strong>Forma de trabajar con agentes:</strong> arma un <strong>orquestador</strong> que va delegando las tareas a agentes especializados (explorar, implementar, verificar), con el trabajo registrado en tareas y las comprobaciones corriendo antes de dar algo por terminado. Es la arquitectura que propone Gentle Shell, y es con la que trabaja.</li>
</ul>
<p>Es decir, la IA acelera el trabajo pero no reemplaza el juicio técnico: sigue siendo él quien decide, revisa y responde por el resultado.</p>`,
    src: 'Logros destacados · Habilidades técnicas · Certificaciones',
    follow: ['educacion', 'calidad', 'stack'],
  },
  {
    id: 'educacion',
    label: '¿Qué estudios y certificaciones tiene?',
    kw: ['educacion', 'estudios', 'estudia', 'estudio', 'universidad', 'titulo', 'ingenieria', 'certificaciones', 'certificacion', 'certificado', 'siglo 21', 'formacion', 'facultad', 'cursos'],
    html: `<p><strong>Educación:</strong> cursa <strong>Ingeniería en Informática</strong> en la <strong>Universidad Siglo 21</strong> (2023 – presente) y planea <strong>recibirse en 2027</strong>.</p>
<p><strong>Certificaciones:</strong> OpenAI, Claude y GitHub Copilot.</p>
<p>Su formación académica va en paralelo con su trabajo profesional: empezó la carrera mientras estaba en TSG-SYSTEM y la continúa hoy mientras trabaja en Fiserv.</p>`,
    src: 'Certificaciones y educación',
    follow: ['ia', 'experiencia', 'contacto'],
  },
  {
    id: 'contacto',
    label: '¿Cómo contacto a Javier?',
    kw: ['contacto', 'contactar', 'contactarlo', 'contactar a javier', 'mail', 'email', 'correo', 'telefono', 'linkedin', 'escribir', 'escribirle', 'hablar', 'agendar', 'reunion', 'entrevista', 'ubicacion', 'donde vive', 'buenos aires', 'llamar', 'github', 'repositorio', 'repositorios', 'codigo abierto', 'open source', 'descargar cv', 'curriculum', 'pdf'],
    html: `<p>Estas son las vías de contacto de Javier:</p>
<ul>
<li><strong>Email:</strong> <a href="mailto:richardjavierojeda2021@gmail.com">richardjavierojeda2021@gmail.com</a></li>
<li><strong>Teléfono:</strong> <a href="tel:+541134106104">+54 11 3410 6104</a></li>
<li><strong>LinkedIn:</strong> <a href="https://linkedin.com/in/javier-ojeda-728356241" target="_blank" rel="noopener">linkedin.com/in/javier-ojeda-728356241</a></li>
<li><strong>GitHub:</strong> <a href="https://github.com/Javier-ojeda24" target="_blank" rel="noopener">github.com/Javier-ojeda24</a></li>
<li><strong>CV:</strong> <a href="/Javier-Ojeda-CV-Frontend-Mobile.pdf" download="Javier-Ojeda-CV-Frontend-Mobile.pdf">Descargar CV (PDF)</a></li>
</ul>
<p>Sus puestos figuran en Buenos Aires, Argentina, y uno de ellos (Roots) fue remoto. Para salario u otros temas que no figuran acá, lo mejor es escribirle directamente.</p>`,
    src: 'Encabezado del CV',
    follow: ['fortalezas', 'logros', 'experiencia'],
  },
  {
    id: 'busca',
    label: '¿Qué busca y cómo quiere trabajar?',
    kw: ['busca', 'buscando', 'que busca', 'oferta', 'ofertas', 'abierto', 'oportunidad', 'oportunidades', 'rol', 'tipo de rol', 'modalidad', 'remoto', 'hibrido', 'presencial', 'home office', 'trabajo remoto', 'salario', 'sueldo', 'pretension', 'pretensiones', 'remuneracion', 'cobra', 'cuanto cobra', 'disponibilidad', 'disponible', 'empezar', 'incorporacion'],
    html: `<p>Javier está <strong>abierto a ofertas</strong> y busca roles de <strong>frontend</strong>, <strong>mobile (nativo)</strong> y también <strong>full stack</strong>.</p>
<p><strong>Modalidad:</strong> le sirve trabajar de forma <strong>remota, híbrida o presencial</strong>.</p>
<p><strong>Disponibilidad:</strong> puede incorporarse <strong>de inmediato</strong>.</p>
<p>Para <strong>salario o pretensiones</strong> prefiere hablarlo en persona: escribile a <a href="mailto:richardjavierojeda2021@gmail.com">richardjavierojeda2021@gmail.com</a>, por <a href="https://wa.me/5491134106104" target="_blank" rel="noopener">WhatsApp</a> o por <a href="https://linkedin.com/in/javier-ojeda-728356241" target="_blank" rel="noopener">LinkedIn</a>.</p>`,
    src: 'Datos confirmados por Javier',
    follow: ['contacto', 'fortalezas', 'backend'],
  },
  {
    id: 'idiomas',
    label: '¿Qué idiomas habla?',
    kw: ['ingles', 'idioma', 'idiomas', 'habla ingles', 'nivel de ingles', 'bilingue', 'espanol', 'b1', 'lengua', 'lenguas'],
    html: `<p>Javier tiene <strong>español nativo</strong> e <strong>inglés</strong> con nivel <strong>B1 hablado</strong> y <strong>buen nivel escrito</strong>.</p>
<p>Por eso lee documentación técnica y escribe en inglés sin problema. Si el puesto exige conversar en inglés con fluidez, conviene que lo converses directamente con él.</p>`,
    src: 'Datos confirmados por Javier',
    follow: ['busca', 'contacto', 'educacion'],
  },
  {
    id: 'metodologia',
    label: '¿Cómo trabaja en equipo y con qué metodologías?',
    kw: ['metodologia', 'metodologias', 'agil', 'agiles', 'scrum', 'sprint', 'sprints', 'e2e', 'end to end', 'como trabaja', 'forma de trabajo', 'flujo de trabajo', 'orquestador', 'orquestacion', 'gentle shell', 'agentes', 'liderazgo', 'lidera', 'liderar', 'equipo'],
    html: `<p>Javier se maneja con <strong>metodologías ágiles</strong>, por ejemplo <strong>Scrum</strong>, y para las pruebas usa <strong>E2E (end-to-end)</strong>.</p>
<ul>
<li><strong>Liderazgo:</strong> en Fiserv es el encargado del frontend: lidera el proyecto junto con producto y va organizando las tareas.</li>
<li><strong>IA en el flujo diario:</strong> crea un <strong>orquestador</strong> que delega las tareas a agentes especializados. Es la arquitectura de <strong>Gentle Shell</strong>: un coordinador que explora el código, reparte el trabajo, registra las tareas y verifica los resultados antes de darlos por terminados.</li>
<li><strong>Criterio:</strong> la IA acelera el trabajo, pero la revisión técnica sigue siendo suya.</li>
</ul>`,
    src: 'Datos confirmados por Javier',
    follow: ['ia', 'calidad', 'fiserv'],
  },
  {
    id: 'fuera',
    label: '¿Y hobbies, edad o referencias?',
    kw: ['hobbies', 'hobby', 'edad', 'familia', 'referencias', 'intereses', 'gustos'],
    html: `<p>Eso <strong>todavía no está cargado</strong> en mi base de datos (seguimos trabajando en completarla) y prefiero no inventarlo. Lo que sí puedo decirte es lo que está documentado: experiencia, stack, logros y formación.</p>
<p>Para referencias, intereses personales u otros temas, lo más directo es escribirle: <a href="mailto:richardjavierojeda2021@gmail.com">richardjavierojeda2021@gmail.com</a> o por <a href="https://linkedin.com/in/javier-ojeda-728356241" target="_blank" rel="noopener">LinkedIn</a>.</p>`,
    src: 'No está en el CV',
    follow: ['contacto', 'logros', 'stack'],
  },
];

/* Greeting and fallback are not matched by keywords. */
export const KB_GREETING: SpecialEntry = {
  id: 'greeting',
  html: `<p>Hola, soy el asistente del perfil de <strong>Javier Ojeda</strong>. Respondo con lo que figura en su CV: experiencia, proyectos, stack, logros y cómo contactarlo.</p><p>Elegí una sugerencia o escribí tu propia pregunta.</p>`,
  src: '',
  follow: ['perfil', 'logros', 'backend', 'ecommerce', 'stack', 'contacto'],
};
export const KB_FALLBACK: SpecialEntry = {
  id: 'fallback',
  html: `<p>Todavía no tengo una respuesta para eso: <strong>seguimos trabajando</strong> en esta base de datos y la vamos completando.</p><p>Mientras tanto, preguntame por su <strong>experiencia</strong>, sus <strong>logros</strong>, su <strong>stack</strong>, su trabajo en <strong>fintech</strong> o <strong>e-commerce</strong>, o <strong>escribile directo</strong> a Javier. Probá con alguna de estas preguntas:</p>`,
  src: '',
  follow: ['perfil', 'logros', 'stack', 'contacto'],
};
