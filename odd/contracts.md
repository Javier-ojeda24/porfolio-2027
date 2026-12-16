# Contratos entre módulos (leer antes de escribir código)

Varias tareas se escriben en paralelo. Este documento fija quién es dueño de cada archivo y cómo se conectan las piezas. **No edites archivos que no sean tuyos.**

## 1. Archivos compartidos (solo los toca quien integra; NO editar)

`astro.config.mjs`, `netlify.toml`, `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `src/layouts/BaseLayout.astro`, `src/pages/**` (salvo tu página de prueba), `src/styles/global.css`, `src/lib/l10n.ts`, `src/i18n/ui.ts`, `odd/**`, `reference/**`.
Si necesitás una dependencia nueva o un cambio en un archivo compartido, **no lo hagas**: describilo en tu informe final y el integrador lo aplica.

## 2. Propiedad por tarea

| Tarea | Carpeta propia |
| --- | --- |
| T3 secciones estáticas | `src/components/sections/**`, `src/data/sections/**` |
| T4 proyectos | `src/components/projects/**`, `src/data/projects.ts`, `src/scripts/showcase.ts` |
| T5 chat | `src/chat/**`, `src/components/chat/**`, `src/scripts/ask-bridge.ts` |
| T6 interacciones | `src/scripts/**` (todo menos `showcase.ts` y `ask-bridge.ts`), `src/styles/interactions.css` |

Cada tarea puede crear **una página de prueba temporal** `src/pages/dev/tN.astro` (N = número de tarea) para ver y verificar su trabajo; el integrador la borra. Esas páginas deben usar `BaseLayout` con `locale` y renderizar tus componentes en `es` y `en` (usá `getStaticPaths` con `lang`).

## 3. Idiomas

- Todo componente recibe `locale: Locale` (de `src/lib/l10n.ts`). Los textos se definen como `L10n` (`{ es: '…', en: '…' }`) en archivos de datos de tu carpeta y se eligen con `pick(valor, locale)`.
- Fuente de los textos ES/EN: `reference/01-horizonte.html` y `reference/boceto-src/01-horizonte.src.html` (los textos ES están en el HTML y los EN en los atributos `data-en` / `data-en-aria-label` / `data-en-placeholder` / `data-en-alt`). Copiá los textos **tal cual**; no reescribas ni inventes contenido.
- Datos de contacto: importá `contact` y `whatsappUrl` de `src/i18n/ui.ts`.
- IDs de sección: importá `sectionIds` de `src/lib/l10n.ts`.

## 4. Contratos de DOM / eventos

- **Título del hero (T3 escribe, T6 anima):** `<h1 class="disp hero__title">` con las letras ya separadas **en el build**: cada letra es `<span class="ch ch--l1|ch--l2" style="--i:N;--r:Xdeg">`, dentro de un `<span aria-hidden="true">`; el `h1` lleva `aria-label="Javier Ojeda"`. El CSS de la caída está en el componente del hero (T3) y usa `translate: var(--px,0) var(--py,0)`. El script de T6 (`hero-push.ts`) solo escribe esas variables `--px/--py` en cada `.ch`.
- **Revelado al scroll:** elementos con clase `rv`; el script de T6 les asigna `--d` (retardo escalonado) y agrega la clase `in` al entrar en pantalla. El estilo base de `.rv` ya está en `global.css`.
- **Contadores:** `<span data-count="150" data-sign="+">+150</span>` (el HTML trae el valor final; el script lo anima desde 0 y respeta `prefers-reduced-motion`).
- **Inclinación de tarjetas:** clase `tilt` en la tarjeta. Los estilos (`.tilt`, `::after` con foco de luz) y el script son de T6 (`src/styles/interactions.css`, `src/scripts/tilt.ts`).
- **Tema:** botón `<button data-theme-toggle>` (T3 pone el botón y los íconos sol/luna `.sun`/`.moon`; T6 maneja el clic, `localStorage('jo-theme')`, `data-theme` en `<html>`, `meta#theme-color`, `aria-label` traducido según `html[lang]`).
- **Idioma:** enlaces reales `<a data-lang-link="es|en" hreflang="…" href="/es/">` (T3). T6 solo guarda `localStorage('jo-lang')` al hacer clic.
- **Menú móvil:** botón `#burger` + `<nav id="nav-links">` con la clase `is-open` en `.nav` (T3 es dueño del marcado **y** de su pequeño script, dentro del componente de la barra).
- **Botón flotante:** eliminado a pedido del usuario (el «¿Dudas sobre Javier?» de abajo a la derecha). Ya no existen `StickyCta.astro` ni `sticky-cta.ts`.
- **Cursor, fondo con foco de luz, inclinación, revelado, contadores, tema:** solo JS en `src/scripts/*` (T6). El punto de entrada es `src/scripts/init.ts`, que exporta `initInteractions()` e importa `../styles/interactions.css`. Quita la clase `preload` de `<html>` dos fotogramas después de iniciar.
- **Preguntar al chat (T5 es dueño del puente):** botones/enlaces con `data-ask="<id de la base>"`, chips del hero con `data-hero-q="<id>"` y el formulario `form[data-hero-form]` con `input#hero-q`. `ask-bridge.ts` (T5) los conecta: hace scroll a la caja del hero (`#hero-ask`; los enlaces `a[href$="#hero-ask"]` también enfocan el campo) y envía el evento `window` `CustomEvent('profile:ask', { detail: { id?: string, text?: string } })`. La conversación (React) se carga de forma perezosa en la primera pregunta (o al pasar el mouse/enfocar la caja); el puente guarda las preguntas en `window.__askQueue` y la conversación las procesa al montarse. T5 expone `initAskBridge()`.
- **Conversación (cambio posterior a pedido del usuario):** ya no hay sección de chat aparte (se eliminó `ChatSection.astro`). La caja de preguntas del hero (`#hero-ask`) aloja un contenedor `#hero-chat` donde `src/components/chat/mount.tsx` monta `ChatLog.tsx`; mientras hay conversación la caja lleva la clase `is-chatting`.
- **Proyectos (T4):** `src/components/projects/ProjectsShowcase.astro` (lleva `id="proyectos"`), con el escenario fijado, el script en `src/scripts/showcase.ts` que exporta `initShowcase()`. Cada proyecto se muestra en una laptop 3D dibujada con CSS (`.lap__scene` > `.lap__lid` con `.lap__bezel` y `.lap__cover`, más `.lap__deck`/`.lap__front`): en modo vivo queda una sola laptop en escena y cada proyecto tiene su ciclo abrir → mostrar → cerrar (`lidAt`/`lidPhase`; el primero abre al entrar en pantalla con `lidOpen`); al cerrar se ve la tapa con nueve stickers (React, React Native, Next.js, TypeScript, JavaScript, Tailwind CSS, NestJS, Node.js, PostgreSQL) y «Frontend»; el último proyecto no cierra la tapa y la barra de progreso se desvanece al soltar el escenario; en móvil, movimiento reducido o sin JS cada proyecto lleva su laptop abierta.
- **IDs válidos de la base de conocimiento** (para `data-ask` y `data-hero-q`): `perfil, fortalezas, logros, vogue, misconsultas, magneto, cafe, backend, stack, estado, calidad, ia, educacion, contacto, fuera, experiencia, fiserv, roots, tsg, fintech, ecommerce, rendimiento, paneles, redsocial, mobile`.

## 5. Reglas de calidad (todas las tareas)

- TypeScript estricto, sin `any`. Astro + CSS escopado por componente (`<style>`); para clases que agrega JS usá `:global(...)` o un `<style is:global>` acotado a tu componente.
- Sin URLs, fuentes ni scripts externos. Sin JavaScript donde alcanza con CSS/HTML. Las islas de React solo en el chat.
- Accesibilidad: HTML semántico, un único `h1` por página, `:focus-visible`, contraste AA, `aria-*` correctos, objetivos táctiles ≥ 40 px, respetar `prefers-reduced-motion`.
- Fidelidad visual: el aspecto tiene que coincidir con `reference/01-horizonte.html` (claro/oscuro, ES/EN, escritorio y celular). Los tamaños de la tipografía de títulos se ajustaron para Bahnschrift; la fuente real ahora es Barlow Condensed 800 (más angosta): revisá que los títulos no queden chicos ni se corten, y ajustá `font-size` en tu componente si hace falta.
- `pnpm build` debe pasar sin errores ni advertencias. Verificá tu trabajo en un navegador real (Edge headless por CDP sirve) y reportá solo lo que realmente observaste.
- No hagas commits: el integrador commitea. Dejá tus cambios sin commitear en el árbol.
