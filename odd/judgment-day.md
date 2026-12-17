# Judgment Day (revision ciega con dos jueces)

Pedido por el usuario (L18). Objetivo: commit `b8d8511` de la rama `feat/portfolio-astro`. Jueces: `jd-judge-a` y `jd-judge-b`, ciegos y en solo lectura (A: 19 filas, B: 22 filas). Arreglos en el commit `bcc5e4f`. Re-juicio acotado de la ronda 1: los tres graves `verified`.

**Veredicto: JUDGMENT: APPROVED** (ningun hallazgo grave sobrevive; rondas usadas: 1 de 2).

## Graves (CRITICAL), arreglados y verificados

| ID | Que era | Arreglo |
| --- | --- | --- |
| JD-A-001 = JD-B-001 | En celular las respuestas largas del chat se salian de la caja (`max-height: 42svh` sin scroll, regresion propia). | Se quito la regla. Medido a 390 px: `overflow: visible`, el ultimo mensaje termina antes de la nota. |
| JD-B-002 (A-002) | El boton de WhatsApp no mostraba foco con teclado (`var(--fg)` es una terna RGB) y usaba un token inexistente. | `outline: 2px solid rgb(var(--fg))` y colores `--a` / `--a-ink`. Medido: foco visible, 2 px solido. |
| JD-B-005 | La nota decia que los proyectos de Fiserv son internos, pero Mis Consultas (Fiserv) se muestra con enlace publico. | Ahora dice «Parte del trabajo en Fiserv y TSG-SYSTEM es de uso interno». |

## Advertencias y sugerencias aplicadas

- Motor del chat: desempate por la palabra clave mas larga; se quito la palabra ambigua «native» de `busca`; saludo («hola», «hi») responde con la bienvenida; frase duplicada de Mis Consultas. Con pruebas nuevas.
- Puente de preguntas: aviso si no carga el chat (y se devuelve el texto escrito, se vacia la cola); scroll al inicio de la caja cuando es mas alta que la pantalla; el foco va al campo solo con teclado o puntero fino.
- Navegacion: orden del menu igual al de la pagina; el CTA cede entre 1021 y 1240 px; el menu movil lleva el foco al primer enlace; `Contacto` dentro de `<main>`; lista accesible de proyectos mientras el escenario esta en vivo.
- Contenido, SEO e infra: el caso de Magneto ya no esta etiquetado como mobile; `netlify.toml` con `force = true`; `meta refresh` dentro de `<noscript>`; hreflang del sitemap `es`/`en`; red de seguridad si no carga el bundle de `reveal`; escenario con `svh`; README actualizado; se quito `Project.host`.

## Decididas a proposito (no se tocan)

- `jobTitle` del JSON-LD (JD-B-013): es el rol elegido por el dueño («Frontend Engineer con IA»).
- Tema oscuro por defecto sin leer `prefers-color-scheme` (JD-B-019): decision de diseño.
- Datos de contacto repetidos en el HTML del chat (JD-A-015 / B-017) y `Person.image` con la tarjeta OG (JD-A-017): bajo impacto; falta una foto de retrato.
- Linea `Sitemap` de `robots.txt` (JD-A-016 / B-018): se actualiza al definir el dominio.
- Pistas de scroll en los filtros de Casos (JD-B-015), enlace para saltar el escenario de Proyectos (JD-B-021), `aria-roledescription="slide"` (JD-A-010) y pruebas de la capa de interaccion con DOM (JD-A-019 / B-022): pendientes como mejora.
