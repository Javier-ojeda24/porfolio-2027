# Portfolio de Javier Ojeda en Astro

Portar el boceto aprobado (`C:/Users/richa/OneDrive/Desktop/design/portfolio-javier/01-horizonte.html` y su fuente en `_src/`) a un sitio real con Astro, optimizado en performance y SEO.
Repo: `C:/Users/richa/dev/javier-portfolio` · rama de trabajo: `feat/portfolio-astro`.

## Specs

- **S1 (fuente visual y de contenido)**: el boceto `01-horizonte.html` es la referencia. Se porta con fidelidad: paleta, tipografía condensada, fondo animado, letras que caen, cursor animado, scroll fijado de proyectos, tarjetas con inclinación, contadores, modo claro/oscuro, español/inglés, chat «Preguntale a mi perfil», menú móvil, botón flotante. Fuente de textos ES/EN: los atributos `data-en` del boceto y `_src/knowledge-base*.js`.
- **S2 (framework)**: «Astro + isla React (recomendado)». Salida estática. React solo para el chat (isla con `client:visible`). TypeScript estricto.
- **S3 (hosting)**: «Netlify». Incluir `netlify.toml`. El deploy lo hace el usuario (requiere su cuenta).
- **S4 (idiomas)**: rutas reales `/es/` y `/en/` (no cambio con JavaScript), `hreflang` + `x-default`, `<html lang>` correcto, `/` redirige según el idioma preferido. Tema claro/oscuro persistido sin parpadeo.
- **S5 (performance)**: objetivos LCP < 2,5 s, CLS < 0,1, INP < 200 ms; JavaScript inicial < ~50 KB gzip; letras del título generadas en el build (sin esperar JS); fuente condensada alojada localmente con `font-display`; imágenes en AVIF/WebP con tamaños responsive y carga diferida (diapositivas 2 a 4); sin dependencias de fuentes externas.
- **S6 (SEO)**: un solo `<h1>`; `<title>` y descripción por idioma; `canonical`; imagen Open Graph/Twitter generada; JSON-LD `Person` (cargo, `sameAs` con LinkedIn y GitHub, tecnologías); `sitemap.xml` multilingüe; `robots.txt`; favicon; todo el contenido importante como HTML real.
- **S7 (chat)**: «Después, con el buscador actual». El motor de palabras clave y la base de conocimiento (24+ temas, ES/EN) se portan a módulos TypeScript con pruebas. NO conectar a un modelo de IA todavía.
- **S8 (contenido)**: manda el CV: títulos «Frontend Developer» en Fiserv, Roots y TSG-SYSTEM. Proyectos en este orden: Vogue El Salvador, Mis Consultas, Magneto HR, Café Ritual (último). Contacto: email, LinkedIn, GitHub `https://github.com/Javier-ojeda24`, WhatsApp `549 11 3410 6104`, descarga del CV `Javier-Ojeda-CV-Frontend-Mobile.pdf`.
- **S9 (accesibilidad)**: enlace «Ir al contenido», teclado completo, `:focus-visible`, contraste AA, `prefers-reduced-motion` respetado (sin caída de letras, sin cursor propio, scroll de proyectos apilado).
- **S10 (calidad)**: pruebas unitarias del motor del chat y de utilidades; build sin errores ni advertencias; Lighthouse ≥ 95 en rendimiento, accesibilidad, buenas prácticas y SEO, medido en el build de producción.

## Tasks

- [x] T1 · S2 S3 · inline · Andamio Astro + React + sitemap, git, rama de trabajo, `netlify.toml`, estructura de carpetas
- [x] T2 · S1 S4 S5 S9 · inline · Base: estilos globales y tokens, layout con `<head>` (SEO base, tema sin parpadeo), i18n (diccionarios, rutas `/es` `/en`, redirección de `/`), fuente local
- [x] T3 · S1 S8 · writer · Secciones estáticas: nav (con menú móvil), hero (letras en el build), métricas, casos (con filtro), experiencia, stack, contacto, pie
- [x] T4 · S1 S5 S8 · writer · Proyectos: scroll fijado (4 proyectos) + pipeline de imágenes `astro:assets` (AVIF/WebP, responsive)
- [x] T5 · S2 S7 · writer · Chat: motor + base ES/EN en TypeScript con pruebas (vitest) e isla React del panel
- [x] T6 · S1 S9 · writer · Interacciones en módulos TS: fondo animado, cursor, inclinación de tarjetas, revelado al scroll, contadores, tema, idioma, botón flotante
- [x] T7 · S1 S4 · inline · Integración: composición de las páginas `/es` y `/en`, enlaces entre módulos, eventos «preguntar» → chat
- [x] T8 · S6 · inline · SEO: metadatos por idioma, canonical, hreflang, imagen OG, JSON-LD, robots, favicon
- [x] T9 · S5 S10 · inline · Calidad: Lighthouse local, presupuesto de JS, axe/teclado, ajustes, README con instrucciones de deploy en Netlify

## Log

- L1 (usuario): «ahora quiero que hagamos esto en codigo analizar cual es mejor si usar astro react o next js para esto y el tema del perfonamnce y del seo»
- L2 (usuario, tras el análisis): Framework → «Astro + isla React (recomendado)»; Hosting → «Netlify»; Chat → «Después, con el buscador actual».
- L3 (usuario): ubicación del proyecto → «C:\Users\richa\dev\javier-portfolio (recomendado)» (fuera de OneDrive).
- L4 (hecho): andamio generado con `pnpm create astro@latest` (Astro 7.5.2) + `astro add react sitemap` (React 19.3, @astrojs/react 7.1, @astrojs/sitemap 3.7).
- L6 (hecho): T1 y T2 commiteados en `feat/portfolio-astro` (8f4dbc7 andamio, f4a21fc base). Tramo > 400 líneas: casi todo es `reference/` (boceto) y lockfile, no código nuevo; el límite de tramo se retoma en los siguientes commits.
- L7 (hecho): contratos entre módulos en `odd/contracts.md`; T3-T6 se delegan en paralelo con carpetas disjuntas.
- L8 (incidente): T3, T4 y T5 se cortaron con HTTP 429 (limite de uso de la cuenta) al correr 4 ayudantes en paralelo; T6 termino. El codigo ya escrito compilaba y sus pruebas pasaban; ningun informe de verificacion llego. Decision del usuario: relanzar de a uno como continuacion (verificar y completar, sin reescribir). T3, T4 y T5 se completaron sin nuevos cortes.
- L9 (hecho): cada entrega se reverifico por el integrador (build, pruebas, contratos, tamanos de imagen) antes de commitear. Hallazgo de la integracion: `.pnote` nunca se revelaba porque su estado inicial (translate 32px) la dejaba fuera del `overflow: clip` de la seccion; corregido con padding en la seccion.
- L10 (medido, build de produccion servido con `astro preview`, Lighthouse 13.8, Edge headless): movil performance 97-99 (4 corridas), accesibilidad/buenas practicas/SEO 100; escritorio 100 en las cuatro categorias; CLS 0; LCP 1,4 s movil / 0,4 s escritorio. JS de primera carga: ~4,3 KB gzip (script de pagina) + 3,6 KB gzip inline; isla del chat ~86 KB gzip, solo se descarga al acercarse a la seccion (`client:visible`). HTML /es/ 20,5 KB gzip con el CSS inline. SEO: 28 controles sobre el HTML final, 0 fallas.
- L11 (hecho): correcciones tras Lighthouse: nombres accesibles que empiezan con el texto visible (enlaces de idioma y 'Visitar sitio'), CSS inline (sin recurso que bloquee el renderizado). Pendiente fuera de alcance: deploy real (requiere la cuenta de Netlify del usuario) y `SITE_URL` con el dominio final.
- L12 (usuario, tras la entrega): pidio quitar «el que esta abajo» de «Preguntale a mi perfil» y que el titulo de la home diga el rol. Decisiones: rol → «Frontend Engineer con IA» (EN: «AI-powered Frontend Engineer»; se descarto «Ingeniero en Sistemas» porque la carrera sigue en curso segun el CV); se elimino la barra flotante inferior derecha (componente, script y textos). El nombre queda como linea chica sobre el titulo; titulo de pagina, JSON-LD y imagen para compartir actualizados al nuevo rol. Medido de nuevo: movil perf 97-98, LCP 0,8 s; escritorio 100.
- L18 (usuario, con captura del hero con una conversacion): «corregir cuando emppezs una conversacion no podes volver hacia arriba sube hasta ahi nomas corregir eso ademas el Volver arriba tiene que estar siempre visible una vez q bajas te tiene que aparecer y ademas de eso Casos Proyectos Preguntale al perfil Experiencia Stack Contacto estos se debe marcar que estas en esa seccion cuando vas bajando por que de momento no amrca nada y ademas correger los 2 jueces y ver el diseño y mejoras y ahcerlas no pedir permiso realizar todo los cambios que nesesites»
- L17 (usuario, con captura de la laptop abierta en Cafe Ritual): «sigue viendose mal» (sin mas detalle; hipotesis: la base se ve como trapecio alto y el teclado chico)
- L16 (usuario, con 2 capturas): «cuando bajas todo se ve mal ese pixel que se cierra ademas poner mas sticker tailwins css nest js js y mas cosas ... y cuando se habre la pantalla no es la misma medida que el teclado que sea mas natural»
- L15 (usuario): «emm quiero que al cambiar de proyecto se habra de nuevo la laptop y se cierre cuando ya esta por terminar el proyecto que al tocar el otro proyecto se vuelva a levantar la notebook y se cierre cuando termine y ademas agregarle stiker de react react native nest js y que diga frontedn en la tapa de la notebook que se vea cuando se habre y cuando se cierra y tenga una animacion suave»
- L14 (usuario, con captura de la seccion Proyectos): «aca quiero cuando muestre los proyecto muestre una laptop que se habre y muestre el proyecto que se realizo y al bajar muestre los otros»
- L13 (usuario): pidio sacar la seccion grande del chat («TODO EL CV, EN CONVERSACION»), dejar la caja del inicio como unico lugar de preguntas, que los enlaces «Preguntale al perfil» lleven a esa caja, que al tocar «¿Por que contratarlo?» se responda con una base armada con el CV y el portfolio anterior, que lo que no este en la base diga que seguimos trabajando, y que se le pregunte lo que falta. Hecho: la conversacion se muestra dentro de la caja (React cargado en la primera pregunta, no en la carga inicial); `sectionIds.chat = 'hero-ask'`; texto de «no hay respuesta» en ES/EN; el arco de luz se apaga mientras hay conversacion. Medido: movil perf 96-100, escritorio 100; 123 pruebas.
- L5 (decisión previa del usuario, boceto): ante conflicto de datos manda el CV; Vogue = e-commerce de Roots; Magneto HR = red social de Roots; Café Ritual hecho en Roots; WhatsApp y GitHub confirmados.
