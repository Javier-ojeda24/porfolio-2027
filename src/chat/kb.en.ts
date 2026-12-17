import type { KbEnglish, KbId } from './types';

/* English layer of the knowledge base, keyed by entry id (ported from reference/boceto-src/knowledge-base.en.js).
   label/html/src replace the Spanish ones in English; kw are ADDED to the Spanish keywords. */
export const KB_EN: Readonly<Record<KbId, KbEnglish>> = {
  perfil: {
    label: 'Who is Javier and what does he do?',
    kw: ['who is javier', 'who is he', 'who are you', 'profile', 'summary', 'introduce', 'introduction', 'about javier', 'about him', 'what does he do', 'what does javier do', 'five years', '5 years'],
    src: 'Professional summary · Portfolio',
    html: `<p>Javier Ojeda is a <strong>Frontend Developer (web and mobile) with backend knowledge</strong>, with <strong>5 years of experience</strong> building scalable, high-performance web interfaces and mobile apps that serve real business needs.</p>
<p>He specializes in <strong>React, React Native, Next.js and TypeScript</strong> and adds backend experience with <strong>Node.js and NestJS</strong>, databases (<strong>PostgreSQL and MongoDB</strong>), REST API integration, testing and admin dashboards. He has worked in <strong>fintech and e-commerce</strong>, as well as maintaining and migrating existing applications.</p>
<p>His approach: understand the product end to end and build solutions that are <strong>clear, maintainable and centered on the user experience</strong>, with pixel-perfect design and Clean Code. He also applies AI to improve productivity.</p>
<p>He currently works at <strong>Fiserv</strong> (since August 2025) as the <strong>frontend lead</strong>, leading the project together with product. He is studying Computer Engineering at Universidad Siglo 21 and expects to graduate in 2027.</p>
<p>He is looking for <strong>frontend, native mobile and also full stack</strong> roles, and is open to offers.</p>`,
  },
  fortalezas: {
    label: 'Why hire him?',
    kw: ['hire', 'hire him', 'why hire', 'why should', 'strengths', 'strength', 'what does he bring', 'advantages', 'candidate', 'stands out', 'differentiator'],
    src: 'Key achievements · Professional experience',
    html: `<p>Based on what his CV states, these are the strongest reasons:</p>
<ul>
<li><strong>Measurable results.</strong> +150% online sales, −40% load time, over 80% organic traffic, +60% operational efficiency with an admin panel and −70% processing time in a management system.</li>
<li><strong>Experience where mistakes are costly.</strong> Purchase, payment and installment flows in a fintech app for the Mastercard card ecosystem, with a focus on data accuracy and frontend security.</li>
<li><strong>Web and mobile.</strong> He works with React/Next.js and with React Native for iOS and Android, so one person can cover both worlds.</li>
<li><strong>Frontend with backend knowledge.</strong> Besides React and Next.js, he knows the server side (Node.js and NestJS), PostgreSQL and MongoDB databases and security best practices (OWASP, JWT), so he understands the product end to end.</li>
<li><strong>Orderly architecture.</strong> TypeScript, Redux/Zustand and React Query to organize state, remote data and reusable components.</li>
<li><strong>Product vision.</strong> He worked with product and business teams to align interfaces, flows and metrics with project goals.</li>
<li><strong>AI with judgment.</strong> He uses Cursor, Codex and Claude to speed up analysis and development while keeping technical review.</li>
</ul>
<p>The figures are the ones in his CV; ask me about a specific project if you want more depth.</p>`,
  },
  logros: {
    label: 'What achievements and projects stand out?',
    kw: ['projects', 'project', 'achievements', 'achievement', 'highlights', 'highlighted', 'results', 'metrics', 'impact', 'numbers', 'portfolio', 'accomplishments', 'what has he built'],
    src: 'Key achievements · Professional experience · Portfolio',
    html: `<p>The most important achievements and projects, according to his CV and portfolio:</p>
<ul>
<li><strong>Fintech product (Fiserv):</strong> real-time card management flows (block, report, pause and disable), purchase, payment and installment screens, and an AI chatbot that reduced the support team's operational load.</li>
<li><strong>E-commerce (Roots):</strong> a platform built from scratch with React, Next.js and Tailwind CSS that helped <strong>increase online sales by 150%</strong>.</li>
<li><strong>Performance and SEO (Roots):</strong> <strong>40% less load time</strong> and <strong>over 80% organic traffic</strong>.</li>
<li><strong>Admin panel (Roots):</strong> managing products, users and reviews; it improved operational efficiency by <strong>60%</strong> and reduced manual errors.</li>
<li><strong>Professional social network (Roots):</strong> Next.js and Node.js with WebSockets for live chat and real-time notifications, roles and permissions.</li>
<li><strong>Desktop → web migration (TSG-SYSTEM):</strong> frontend and backend, accessibility from 0% to 100% and <strong>−70% processing time</strong>.</li>
</ul>
<p><strong>Featured projects in his portfolio:</strong></p>
<ul>
<li><a href="https://vogueelsalvador.com/" target="_blank" rel="noopener">Vogue El Salvador</a>: full stack e-commerce from Roots (+150% online sales), with cart, inventory, payment gateway and admin panel.</li>
<li><a href="https://misconsultas.com.ar/home" target="_blank" rel="noopener">Mis Consultas</a>: fintech platform focused on security and high performance.</li>
<li><a href="https://magnetohr.com/es/jobseeker" target="_blank" rel="noopener">Magneto HR</a>: professional social network from Roots, focused on job seeking, with live chat.</li>
<li><a href="https://cafe-ritual.netlify.app/" target="_blank" rel="noopener">Café Ritual</a>: a Roots website for a specialty coffee shop, with an interactive menu and table booking.</li>
</ul>
<p>You can ask me for the detail of any of them.</p>`,
  },
  vogue: {
    label: 'What is Vogue El Salvador?',
    kw: ['vogue', 'el salvador', 'inventory', 'payment gateway', 'gateway', 'shopping cart'],
    src: 'Portfolio · Featured projects',
    html: `<p><strong>Vogue El Salvador</strong> is a modern <strong>e-commerce</strong> platform with end-to-end (Full Stack) development: shopping cart, inventory management, payment gateway and admin dashboard.</p>
<p>It is the e-commerce he developed at <strong>Roots</strong> <strong>as a full stack developer, from scratch to production</strong>: on the client side and on the backend, where he supported the team building the <strong>routes and the functionality of the payment methods</strong>. According to his CV, the shopping experience helped <strong>increase online sales by 150%</strong>.</p>
<p><strong>Technologies:</strong> React, TypeScript, Node.js, NestJS, PostgreSQL and GitLab.</p>
<p>You can visit it at <a href="https://vogueelsalvador.com/" target="_blank" rel="noopener">vogueelsalvador.com</a>.</p>`,
  },
  misconsultas: {
    label: 'What is Mis Consultas?',
    kw: ['mis consultas', 'misconsultas'],
    src: 'Portfolio · Featured projects',
    html: `<p><strong>Mis Consultas</strong> is a <strong>fintech</strong> platform focused on <strong>security and high performance</strong>. It is the product he works on at <strong>Fiserv</strong>: the web version came first and the <strong>native app</strong> is now under development.</p>
<p>Javier built the app <strong>from scratch all the way to publishing it on iOS (App Store) and Android (Play Store)</strong>, and integrated the whole installment-plan flow and the rest of the app's flows.</p>
<p>You can visit it at <a href="https://misconsultas.com.ar/home" target="_blank" rel="noopener">misconsultas.com.ar</a>.</p>`,
  },
  magneto: {
    label: 'What is Magneto HR?',
    kw: ['magneto', 'magneto hr', 'magnetohr', 'job search', 'job seeking', 'professional social network', 'job board'],
    src: 'Portfolio · Featured projects',
    html: `<p><strong>Magneto HR</strong> is a <strong>professional social network</strong> focused on job seeking. Javier worked on <strong>advanced UI/UX design</strong>, interactive interface development and unit tests to ensure stability.</p>
<p>It is the professional social network he built at <strong>Roots</strong>, with live chat and real-time notifications (WebSockets), roles and permissions. His task there was the <strong>live chat and the real-time notifications on the frontend side</strong>, using WebSockets.</p>
<p><strong>Technologies:</strong> React, Next.js, UI/UX design, unit testing and Tailwind CSS.</p>
<p>You can visit it at <a href="https://magnetohr.com/es/jobseeker" target="_blank" rel="noopener">magnetohr.com</a>.</p>`,
  },
  experiencia: {
    label: 'Where has he worked and what did he do?',
    kw: ['years of experience', 'how many years', 'work experience', 'professional experience', 'career', 'work history', 'jobs', 'employers', 'companies', 'where has he worked', 'where did he work', 'past roles', 'timeline'],
    src: 'Professional experience · Portfolio',
    html: `<p>According to his CV and portfolio, his career path is (most recent first):</p>
<ul>
<li><strong>Fiserv</strong> · Frontend lead (leads the project) · Buenos Aires · Aug 2025 – present. Frontend of a fintech app for Mastercard (Mis Consultas), with card management flows and an AI chatbot; first on the web and now the native app with React Native.</li>
<li><strong>Roots</strong> (fintech, e-commerce and social network) · Frontend Developer · remote · Aug 2023 – Aug 2025. Architecture and development (frontend and backend) of a fintech platform, a professional social network with WebSockets, an e-commerce store from scratch and an admin panel.</li>
<li><strong>TSG-SYSTEM</strong> · Frontend Developer · Buenos Aires · Jul 2022 – Aug 2023. Complete migration (frontend and backend) of a desktop system to the web, with Node.js, a structured database, Redux and TypeScript.</li>
<li><strong>Henry</strong> · Full Stack (academic) · remote · Dec 2021 – Jun 2022. His first experience: <strong>Not-Waste</strong> (an app to find and book meals in Buenos Aires, built as a team with SCRUM) and <strong>Countries-App</strong> (an SPA to look up countries).</li>
</ul>
<p>He has <strong>5 years of experience</strong> in total, counted from December 2021. Ask me about Fiserv, Roots, TSG-SYSTEM or Henry for the detail.</p>`,
  },
  fiserv: {
    label: 'What does he do today at Fiserv?',
    kw: ['fiserv', 'mastercard', 'currently', 'current job', 'right now', 'current role', 'what does he do now', 'where does he work now'],
    src: 'Professional experience · Fiserv · Portfolio',
    html: `<p>Since <strong>August 2025</strong> he is the <strong>frontend lead</strong> at <strong>Fiserv</strong> (Buenos Aires): he leads the project together with product and organizes the tasks. The product is <strong>Mis Consultas</strong>: it was built for the web first and the native app is now under development. His work combines web and mobile:</p>
<ul>
<li><strong>Frontend development</strong> of a fintech application for the Mastercard card ecosystem, ensuring a consistent, responsive and highly secure experience.</li>
<li><strong>Real-time card management:</strong> complex flows to block, report, pause and disable cards.</li>
<li><strong>AI-powered chatbot</strong> to assist users, which significantly reduced the operational load of the support team.</li>
<li>Screens for <strong>purchases, payments and installment plans</strong>, focused on visual clarity, data accuracy and usability.</li>
<li>Development and maintenance of <strong>mobile apps with React Native</strong> for iOS and Android.</li>
<li>Integration with <strong>REST APIs and internal services</strong> and <strong>Next.js</strong> components oriented to SSR, performance, reuse and scalability.</li>
<li>Collaboration on the <strong>migration and evolution</strong> of existing applications, with frontend security best practices, testing and code review.</li>
</ul>`,
  },
  roots: {
    label: 'What did he build at Roots?',
    kw: ['roots', 'lead', 'led', 'leadership', 'leading', 'team', 'coordinated', 'coordination', 'product and business', 'business'],
    src: 'Professional experience · Roots · Portfolio',
    html: `<p>At <strong>Roots</strong> (August 2023 – August 2025, remote) he was a <strong>Frontend Developer</strong> in a company spanning fintech, e-commerce and a social network. It was his broadest stage:</p>
<ul>
<li><strong>End-to-end architecture and development (frontend and backend)</strong> of a scalable fintech platform with user management, interviews and a dynamic calendar; he led the frontend and optimized business flows and internal metrics.</li>
<li>Designed and implemented the <strong>professional social network Magneto HR with Next.js and Node.js</strong>, with <strong>WebSockets</strong> for live chat and real-time notifications, roles and permissions.</li>
<li>Developed an <strong>e-commerce platform from scratch</strong> (<strong>Vogue El Salvador</strong>) with React, Next.js and Tailwind CSS, increasing online sales by 150%.</li>
<li>Integrated relational databases (<strong>PostgreSQL</strong>) and built <strong>robust REST APIs</strong> applying Clean Code and SOLID principles.</li>
<li>Implemented an <strong>admin panel</strong> for products, users and reviews: +60% operational efficiency and fewer manual errors.</li>
<li>Applied <strong>technical SEO, lazy loading and resource optimization</strong>: over 80% organic traffic and 40% less load time.</li>
<li>Built the website of the coffee shop <strong>Café Ritual</strong>, with an interactive menu and a table booking form.</li>
<li><strong>Coordinated with product and business</strong> to align interfaces, flows and metrics with project goals.</li>
</ul>`,
  },
  tsg: {
    label: 'What did he do at TSG-SYSTEM?',
    kw: ['tsg', 'migration', 'migrate', 'migrated', 'desktop', 'crud', 'management system', 'accessibility from 0'],
    src: 'Professional experience · TSG-SYSTEM · Portfolio',
    html: `<p>At <strong>TSG-SYSTEM</strong> (July 2022 – August 2023, Buenos Aires) he was a <strong>Frontend Developer</strong> and worked on modernizing an existing system:</p>
<ul>
<li><strong>Complete migration (frontend and backend)</strong> of a legacy desktop system to a modern web architecture: accessibility from 0% to 100% across multiple devices and <strong>−70% processing time</strong>.</li>
<li><strong>Backend with Node.js</strong> and structured database design to handle large volumes of transactional data, with complex CRUD.</li>
<li><strong>Redux and a full refactor to TypeScript</strong>: better maintainability, state consistency and performance (roughly 80%), and bug prevention.</li>
<li><strong>Dashboards, dynamic tables, advanced filters and critical forms</strong> to support data-driven decisions.</li>
<li>Integration of the web interface with <strong>REST APIs and existing data models</strong>.</li>
</ul>
<p>It is the direct precedent of his current experience migrating and evolving applications at Fiserv.</p>`,
  },
  henry: {
    label: 'How did he start and what did he do at Henry?',
    kw: ['henry', 'not waste', 'notwaste', 'countries app', 'first job', 'first experience', 'first steps', 'how did he start', 'how did his career start', 'where did he start', 'beginnings', 'bootcamp', 'academic'],
    src: 'Experience · Henry · LinkedIn',
    html: `<p>His first development experience was at <strong>Henry</strong> (December 2021 – June 2022, remote), as a <strong>Full Stack academic</strong>, working with agile methodologies (SCRUM), creative thinking, problem solving, teamwork, communication and autonomy:</p>
<ul>
<li><strong>Not-Waste:</strong> an app to find and book meals anywhere in Buenos Aires, built as a team.</li>
<li><strong>Countries-App:</strong> an SPA to look up information about different countries (population, continent, etc.) where you can also create activities linked to one or several countries. Stack: React, Redux, Node.js, Express and PostgreSQL.</li>
</ul>
<p>That is where the Full Stack base (React, Redux, Node, databases) came from, which he carried on to TSG-SYSTEM, Roots and Fiserv. That is why he counts <strong>5 years of experience</strong> since December 2021.</p>`,
  },
  fintech: {
    label: 'What is his fintech experience?',
    kw: ['fintech', 'financial', 'finance', 'card', 'cards', 'installments', 'purchases', 'payments', 'banking', 'transaction', 'transactions', 'money', 'financial security'],
    src: 'Professional experience · Fiserv, Roots · Portfolio',
    html: `<p>Fintech is the sector where he has worked the most in his recent stage, in three contexts:</p>
<p><strong>Fiserv (current).</strong> Frontend of an app for the Mastercard card ecosystem: real-time flows to block, report, pause and disable cards, screens for <strong>purchases, payments and installment plans</strong>, and an <strong>AI chatbot</strong> for support. He integrates REST APIs and internal services, with frontend security, testing and code review.</p>
<p><strong>Roots.</strong> Architecture and development (frontend and backend) of a scalable fintech platform with users, interviews and a dynamic calendar.</p>
<p><strong>Mis Consultas</strong> (<a href="https://misconsultas.com.ar/home" target="_blank" rel="noopener">misconsultas.com.ar</a>). A fintech platform focused on security and high performance, with frontend and backend, exhaustive unit tests and strict security protocols.</p>
<p>The common thread: interfaces where a wrongly displayed number has consequences, so he prioritizes <strong>accuracy, security and clarity</strong> over visual effect.</p>`,
  },
  ecommerce: {
    label: 'How did he achieve +150% online sales?',
    kw: ['e commerce', 'ecommerce', 'store', 'online store', 'sales', 'sell', 'shop', 'shopping', 'checkout', '150', 'online sales', 'increase sales'],
    src: 'Key achievements · Roots',
    html: `<p>At <strong>Roots</strong> he developed an <strong>e-commerce platform from scratch</strong> with <strong>React, Next.js and Tailwind CSS</strong>. According to his CV, the shopping experience he built helped <strong>increase online sales by 150%</strong>.</p>
<p>What his CV documents around that result:</p>
<ul>
<li><strong>Technical SEO</strong>, lazy loading and resource optimization, which led to over 80% organic traffic and 40% less load time.</li>
<li>An <strong>admin panel</strong> to manage products, users and reviews, which improved operational efficiency by 60%.</li>
<li><strong>REST API</strong> integration and coordination with product and business to align flows and metrics with the goals.</li>
</ul>
<p>The CV does not break down how much of the increase comes from each factor (the shopping experience, speed or SEO); that is best asked directly to Javier.</p>
<p>That e-commerce is <strong>Vogue El Salvador</strong> (in his portfolio: React, TypeScript, Node.js, NestJS and PostgreSQL), with cart, inventory, payment gateway and admin panel. Ask me about that project for the detail.</p>`,
  },
  rendimiento: {
    label: 'How does he improve performance and SEO?',
    kw: ['performance', 'speed', 'fast', 'loading', 'load time', 'seo', 'organic', 'lazy loading', 'optimization', 'optimize', 'traffic', 'core web'],
    src: 'Key achievements · Technical skills',
    html: `<p>Performance appears as a concrete result in his CV: <strong>40% less load time</strong> and <strong>over 80% organic traffic</strong>, achieved on the Roots e-commerce platform.</p>
<p>The techniques he mentions:</p>
<ul>
<li><strong>Technical SEO</strong> designed from the architecture (Next.js with server-side rendering).</li>
<li><strong>Lazy loading</strong> and resource optimization.</li>
<li>Next.js components oriented to <strong>SSR, performance, reuse and scalability</strong> in his current work at Fiserv.</li>
<li>At TSG-SYSTEM, introducing Redux and TypeScript improved application performance by roughly 80%.</li>
</ul>
<p>He also lists <strong>web performance, technical SEO and accessibility</strong> among his quality skills.</p>`,
  },
  paneles: {
    label: 'Which admin dashboards has he built?',
    kw: ['dashboard', 'dashboards', 'admin', 'admin panel', 'administrative', 'tables', 'filters', 'back office', 'backoffice', 'management panel', 'forms'],
    src: 'Key achievements · Roots, TSG-SYSTEM',
    html: `<p>Management dashboards are a constant in his career. These are the two cases he details:</p>
<p><strong>Roots · admin panel.</strong> It lets teams manage products, users and reviews. It improved operational efficiency by <strong>60%</strong> and reduced manual errors.</p>
<p><strong>TSG-SYSTEM · management system.</strong> Complex CRUD that cut processing times by <strong>70%</strong>, with dashboards, dynamic tables, advanced filters and critical forms to support data-driven decisions.</p>
<p>In both cases the design criterion is the one stated in his CV: views designed to <strong>reduce manual errors and speed up operational decisions</strong>.</p>`,
  },
  redsocial: {
    label: 'Did he build a social network with live chat?',
    kw: ['social network', 'social media', 'chat', 'real time', 'live chat', 'notifications', 'roles', 'permissions', 'websocket', 'linkedin like', 'linkedin style'],
    src: 'Professional experience · Roots',
    html: `<p>Yes. At <strong>Roots</strong> he built a <strong>LinkedIn-style social network</strong> that included:</p>
<ul>
<li><strong>Live chat</strong> between users.</li>
<li><strong>Real-time notifications.</strong></li>
<li><strong>Roles and permissions</strong> to control what each type of user can do.</li>
</ul>
<p>According to his portfolio, he built it with <strong>Next.js and Node.js</strong> and integrated <strong>WebSockets</strong> for live chat and real-time notifications. The audience size is not documented: it is best asked to him directly. That social network is <strong>Magneto HR</strong>, a professional social network focused on job seeking.</p>`,
  },
  mobile: {
    label: 'What is his mobile experience?',
    kw: ['mobile', 'react native', 'ios', 'android', 'mobile app', 'mobile apps', 'cross platform', 'phone', 'mobile projects', 'mobile project', 'mobile apps', 'mobile work'],
    src: 'Professional experience · Technical skills',
    html: `<p>Javier works with <strong>React Native</strong> for iOS and Android. At <strong>Fiserv</strong> he develops and maintains cross-platform mobile apps, caring for the <strong>quality, compatibility and evolution</strong> of features.</p>
<p>He also collaborates on the <strong>migration and evolution of existing applications</strong>, adapting features to run in mobile environments.</p>
<p>His most important mobile project is the <strong>Mis Consultas</strong> app: he built it <strong>from scratch all the way to publishing it on iOS (App Store) and Android (Play Store)</strong>, and integrated the whole installment-plan flow and the rest of the app's flows. The product was first built for the web and the native version is now under development.</p>
<p>His CV sums it up like this: maintenance and migration of applications, with attention to compatibility and quality. Since he also works with React and Next.js on the web, he shares logic, types and state patterns between both worlds.</p>`,
  },
  cafe: {
    label: 'What is Café Ritual?',
    kw: ['cafe ritual', 'caferitual', 'coffee shop', 'coffee', 'cafe website', 'table booking', 'book a table', 'interactive menu', 'reservations', 'booking', 'booking form'],
    src: 'Portfolio · Projects',
    html: `<p><strong>Café Ritual</strong> is a website for a specialty coffee shop that Javier built at <strong>Roots</strong>. It started as a <strong>real commission</strong> whose project cannot be shown because of a security policy; the one published is a <strong>demo</strong>.</p>
<ul>
<li><strong>Hero and value proposition:</strong> «Where coffee becomes a ritual», with shortcuts to the menu and to booking.</li>
<li><strong>Story of the place</strong> with highlighted figures.</li>
<li><strong>Interactive menu</strong> with category filters: coffees, cocktails, beers and snacks.</li>
<li><strong>Gallery</strong> of moments from the venue.</li>
<li><strong>Table booking form</strong> with opening hours, party size, date and a special note.</li>
</ul>
<p><strong>Technologies:</strong> React and Firebase as the database, where bookings are scheduled.</p>
<p>You can see the demo at <a href="https://cafe-ritual.netlify.app/" target="_blank" rel="noopener">cafe-ritual.netlify.app</a>.</p>`,
  },
  backend: {
    label: 'What does he know about backend and databases?',
    kw: ['backend', 'back end', 'server side', 'database', 'databases', 'full stack', 'fullstack', 'nest', 'api development', 'devops', 'security protocols'],
    src: 'Technical skills · Portfolio',
    html: `<p>Javier is a <strong>Frontend Developer with backend knowledge</strong>. According to his portfolio, on the server side he works with:</p>
<ul>
<li><strong>Backend:</strong> Node.js, NestJS, REST APIs, TypeORM, microservices, authentication and authorization, and environment configuration.</li>
<li><strong>Databases:</strong> PostgreSQL (SQL), MongoDB (NoSQL), database design and data modeling.</li>
<li><strong>Security and code quality:</strong> OWASP best practices, input validation, vulnerability prevention, secure authentication with JWT, Clean Code and SOLID principles.</li>
<li><strong>DevOps:</strong> Docker, CI/CD, Git / GitHub / GitLab and deployment.</li>
</ul>
<p>Where he applied it: in <strong>Vogue El Salvador</strong> (NestJS and PostgreSQL), in <strong>Mis Consultas</strong> (frontend and backend with unit tests and security protocols), at <strong>Roots</strong> (REST APIs with PostgreSQL and WebSockets for real time) and at <strong>TSG-SYSTEM</strong> (backend with Node.js and database design).</p>`,
  },
  stack: {
    label: 'What stack and tools does he master?',
    kw: ['stack', 'tech stack', 'technologies', 'technology', 'skills', 'toolset', 'tech tools', 'programming languages', 'what does he know', 'what technologies', 'knows'],
    src: 'Technical skills · Portfolio',
    html: `<p>His technical stack, according to his CV and portfolio:</p>
<ul>
<li><strong>Frontend:</strong> React.js, React Native, Next.js (SSR, SSG, ISR), TypeScript, JavaScript ES6+, HTML5, CSS3, Tailwind CSS, Material UI, Bootstrap, responsive design and performance optimization.</li>
<li><strong>Mobile:</strong> React Native for iOS and Android; application maintenance and migration.</li>
<li><strong>State and data:</strong> Redux, Zustand, React Query, SWR, REST APIs, GraphQL.</li>
<li><strong>Backend:</strong> Node.js, NestJS, REST APIs, TypeORM, microservices, authentication and authorization.</li>
<li><strong>Databases:</strong> PostgreSQL (SQL), MongoDB (NoSQL), data design and modeling.</li>
<li><strong>Security and quality:</strong> OWASP best practices, input validation, JWT, Clean Code, SOLID, Jest, React Testing Library, web performance, technical SEO and accessibility.</li>
<li><strong>DevOps and tools:</strong> Docker, CI/CD, Git, GitHub, GitLab, Figma, Trello, ClickUp, Vite, Astro, WordPress, Azure, Linux and Windows.</li>
<li><strong>Applied AI:</strong> Cursor, Codex, Claude, LLM configuration and MCP connections.</li>
<li><strong>Methodologies:</strong> Agile / Scrum.</li>
</ul>
<p>His strongest core, by years of use and documented results, is <strong>React + Next.js + TypeScript</strong>, with a backend in <strong>Node.js / NestJS</strong>.</p>`,
  },
  estado: {
    label: 'How does he organize state and architecture?',
    kw: ['state management', 'state', 'redux', 'zustand', 'react query', 'architecture', 'reusable', 'reusable components', 'remote data', 'patterns', 'maintainable', 'maintainability', 'scalable', 'scalability'],
    src: 'Key achievements · TSG-SYSTEM · Fiserv',
    html: `<p>His frontend architecture approach, according to the CV, relies on <strong>TypeScript, Redux/Zustand and React Query</strong> to organize:</p>
<ul>
<li><strong>Application state</strong> (Redux or Zustand, depending on complexity).</li>
<li><strong>Remote data</strong> (React Query and SWR, together with REST and GraphQL APIs).</li>
<li><strong>Reusable components</strong>, designed to scale and be maintained.</li>
</ul>
<p>A concrete precedent: at TSG-SYSTEM he implemented Redux and TypeScript in an existing application and improved <strong>maintainability, state consistency and performance</strong> by roughly 80%. At Fiserv he applies the same approach with Next.js components designed for reuse and scalability.</p>`,
  },
  calidad: {
    label: 'How does he handle quality, testing and security?',
    kw: ['testing', 'tests', 'quality', 'jest', 'accessibility', 'security', 'code review', 'best practices', 'bugs', 'unit tests'],
    src: 'Technical skills · Fiserv',
    html: `<p>Quality shows up in several ways in his CV:</p>
<ul>
<li><strong>Testing:</strong> Jest and React Testing Library, with component testing and validation, plus <strong>end-to-end (E2E)</strong> tests.</li>
<li><strong>Code review</strong> and best practices, applied at Fiserv in a financial context.</li>
<li><strong>Frontend security</strong> as an explicit practice in his current work.</li>
<li><strong>Web performance, technical SEO and accessibility</strong> listed among his skills.</li>
<li><strong>Data accuracy</strong> as a priority in the purchase, payment and installment screens.</li>
</ul>
<p>With AI he keeps the same criterion: he uses it to speed up analysis and development, but <strong>keeping technical review</strong>.</p>
<p>In his projects he applies <strong>exhaustive unit tests</strong> (Mis Consultas, Magneto HR) and security best practices: OWASP, input validation and secure authentication with JWT.</p>`,
  },
  ia: {
    label: 'How does he use artificial intelligence?',
    kw: ['ai', 'artificial intelligence', 'llm', 'llms', 'mcp', 'copilot', 'openai', 'automation', 'prompts', 'agents', 'chatbot', 'productivity', 'claude', 'cursor', 'codex', 'function calling', 'structured outputs', 'streaming'],
    src: 'Key achievements · Technical skills · Certifications',
    html: `<p>Javier uses AI as a productivity tool inside his development workflow:</p>
<ul>
<li><strong>Tools:</strong> Cursor, Codex and Claude.</li>
<li><strong>Setup:</strong> he works with LLMs and <strong>MCP</strong> connections to speed up analysis, development and automation.</li>
<li><strong>Criterion:</strong> he keeps technical review over what gets generated.</li>
<li><strong>In product:</strong> at Fiserv he implemented an <strong>AI chatbot</strong> to assist users, which significantly reduced the support team's operational load, and Next.js components with real-time AI support.</li>
<li><strong>AI integration in React and Next.js apps:</strong> <strong>function calling</strong>, <strong>structured outputs</strong> and real-time response <strong>streaming</strong>.</li>
<li><strong>Working with agents:</strong> he builds an <strong>orchestrator</strong> that delegates tasks to specialized agents (explore, implement, verify), with the work recorded as tasks and checks run before anything is called done. It is the architecture Gentle Shell proposes, and the one he works with.</li>
<li><strong>Certifications:</strong> OpenAI, Claude and GitHub Copilot.</li>
</ul>
<p>In other words, AI speeds the work up but does not replace technical judgment: he still decides, reviews and answers for the result.</p>`,
  },
  educacion: {
    label: 'What studies and certifications does he have?',
    kw: ['education', 'studies', 'study', 'studying', 'university', 'degree', 'engineering', 'certifications', 'certification', 'certificate', 'training', 'courses', 'school'],
    src: 'Certifications and education',
    html: `<p><strong>Education:</strong> he is studying <strong>Computer Engineering</strong> at <strong>Universidad Siglo 21</strong> (2023 – present) and expects to <strong>graduate in 2027</strong>.</p>
<p><strong>Certifications:</strong> OpenAI, Claude and GitHub Copilot.</p>
<p>His academic training runs in parallel with his professional work: he started the degree while at TSG-SYSTEM and continues it today while working at Fiserv.</p>`,
  },
  contacto: {
    label: 'How can I contact Javier?',
    kw: ['contact', 'contact him', 'get in touch', 'reach', 'reach him', 'email', 'mail', 'phone', 'phone number', 'linkedin', 'write to', 'talk to', 'meeting', 'schedule', 'interview', 'location', 'where does he live', 'based', 'whatsapp', 'call', 'github', 'repository', 'repositories', 'open source', 'code samples', 'download cv', 'download resume', 'resume', 'pdf'],
    src: 'CV header',
    html: `<p>These are Javier's contact options:</p>
<ul>
<li><strong>Email:</strong> <a href="mailto:richardjavierojeda2021@gmail.com">richardjavierojeda2021@gmail.com</a></li>
<li><strong>Phone:</strong> <a href="tel:+541134106104">+54 11 3410 6104</a></li>
<li><strong>LinkedIn:</strong> <a href="https://linkedin.com/in/javier-ojeda-728356241" target="_blank" rel="noopener">linkedin.com/in/javier-ojeda-728356241</a></li>
<li><strong>GitHub:</strong> <a href="https://github.com/Javier-ojeda24" target="_blank" rel="noopener">github.com/Javier-ojeda24</a></li>
<li><strong>CV:</strong> <a href="/Javier-Ojeda-CV-Frontend-Mobile.pdf" download="Javier-Ojeda-CV-Frontend-Mobile.pdf">Download CV (PDF, in Spanish)</a></li>
</ul>
<p>His positions are listed in Buenos Aires, Argentina, and one of them (Roots) was remote. For salary or other topics not covered here, it is best to write to him directly.</p>`,
  },
  busca: {
    label: 'What is he looking for and how does he want to work?',
    kw: ['looking for', 'open to', 'open to offers', 'offers', 'opportunity', 'opportunities', 'role', 'type of role', 'work mode', 'remote', 'hybrid', 'on site', 'onsite', 'work from home', 'salary', 'pay', 'expectations', 'compensation', 'availability', 'available', 'start date'],
    src: 'Details confirmed by Javier',
    html: `<p>Javier is <strong>open to offers</strong> and is looking for <strong>frontend</strong>, <strong>native mobile</strong> and also <strong>full stack</strong> roles.</p>
<p><strong>Work mode:</strong> he is fine working <strong>remote, hybrid or on site</strong>.</p>
<p><strong>Availability:</strong> he can start <strong>immediately</strong>.</p>
<p>For <strong>salary or expectations</strong> he prefers to talk in person: write to <a href="mailto:richardjavierojeda2021@gmail.com">richardjavierojeda2021@gmail.com</a>, on <a href="https://wa.me/5491134106104" target="_blank" rel="noopener">WhatsApp</a> or on <a href="https://linkedin.com/in/javier-ojeda-728356241" target="_blank" rel="noopener">LinkedIn</a>.</p>`,
  },
  idiomas: {
    label: 'What languages does he speak?',
    kw: ['english', 'english level', 'speak', 'spoken languages', 'language level', 'languages', 'language', 'bilingual', 'spanish', 'b1'],
    src: 'Details confirmed by Javier',
    html: `<p>Javier is a <strong>native Spanish</strong> speaker and has <strong>English</strong> at a <strong>B1 spoken</strong> level with <strong>good written</strong> English.</p>
<p>So he reads technical documentation and writes in English comfortably. If the role needs fluent spoken English, it is worth talking to him directly.</p>`,
  },
  metodologia: {
    label: 'How does he work in a team and with which methodologies?',
    kw: ['methodology', 'methodologies', 'agile', 'scrum', 'sprint', 'sprints', 'e2e', 'end to end', 'how does he work', 'workflow', 'orchestrator', 'orchestration', 'gentle shell', 'agents', 'leadership', 'lead', 'leads', 'team'],
    src: 'Details confirmed by Javier',
    html: `<p>Javier works with <strong>agile methodologies</strong>, such as <strong>Scrum</strong>, and uses <strong>E2E (end-to-end)</strong> tests.</p>
<ul>
<li><strong>Leadership:</strong> at Fiserv he is in charge of the frontend: he leads the project together with product and organizes the tasks.</li>
<li><strong>AI in his daily flow:</strong> he builds an <strong>orchestrator</strong> that delegates tasks to specialized agents. It is the <strong>Gentle Shell</strong> architecture: a coordinator that explores the code, hands out the work, records the tasks and verifies results before calling them done.</li>
<li><strong>Criterion:</strong> AI speeds the work up, but technical review stays with him.</li>
</ul>`,
  },
  fuera: {
    label: 'What about hobbies, age or references?',
    kw: ['hobbies', 'hobby', 'age', 'family', 'references', 'interests'],
    src: 'Not in the CV',
    html: `<p>That is <strong>not loaded yet</strong> in my knowledge base (we are still working on completing it) and I prefer not to make it up. What I can tell you is what is documented: experience, stack, achievements and education.</p>
<p>For references, personal interests or other topics, the most direct route is to write to him: <a href="mailto:richardjavierojeda2021@gmail.com">richardjavierojeda2021@gmail.com</a> or via <a href="https://linkedin.com/in/javier-ojeda-728356241" target="_blank" rel="noopener">LinkedIn</a>.</p>`,
  },
};

export const KB_GREETING_EN = {
  html: `<p>Hi, I'm the profile assistant for <strong>Javier Ojeda</strong>. I answer with what is in his CV: experience, projects, stack, achievements and how to contact him.</p><p>Pick a suggestion or type your own question.</p>`,
};
export const KB_FALLBACK_EN = {
  html: `<p>I don't have an answer for that yet: <strong>we are still working</strong> on this knowledge base and filling it in.</p><p>In the meantime, ask about his <strong>experience</strong>, his <strong>achievements</strong>, his <strong>stack</strong>, his work in <strong>fintech</strong> or <strong>e-commerce</strong>, or <strong>write to Javier directly</strong>. Try one of these questions:</p>`,
};
