# Huecos de la base de conocimiento del chat

La base (`src/chat/kb.es.ts`, `src/chat/kb.en.ts`) se armó con el CV y el portfolio anterior, y se completó con las respuestas de Javier. Cuando alguien pregunta algo que no está, el chat responde que todavía no hay respuesta y ofrece mandarle la pregunta a Javier por WhatsApp (el enlace lleva la pregunta ya escrita).

Estado: `[x]` cargado · `[~]` cargado a medias · `[ ]` pendiente.

## Respondido por Javier (ronda 1)

- [x] Q1 Qué busca: frontend, nativo y full stack; abierto a ofertas → entrada `busca`.
- [x] Q2 Modalidad: híbrida, remota o presencial → `busca`.
- [x] Q3 Idiomas: inglés B1 hablado y buen nivel escrito → `idiomas`.
- [x] Q4 Salario: que derive a contacto directo → `busca`.
- [~] Q5 Mobile: app de Mis Consultas desde cero hasta iOS y Play Store, con el flujo de cuotificación → `mobile`, `misconsultas`. Faltan pantallas concretas y enlaces a las tiendas.
- [~] Q6 Vogue: full stack, desde cero hasta producción, rutas y métodos de pago del backend → `vogue`. Falta tamaño del equipo y duración.
- [x] Q7 Mis Consultas es de Fiserv (primero web, ahora app nativa) → `misconsultas`, `fiserv`.
- [~] Q8 Magneto HR: chat en vivo y notificaciones en tiempo real (frontend, WebSockets) → `magneto`. Falta alguna métrica.
- [~] Q9 Café Ritual: demo de un encargo real que no se puede mostrar; usa Firebase para los turnos → `cafe`. Falta qué más se usó además de React.
- [~] Q10 Fiserv: encargado del frontend, lidera con producto y organiza las tareas → `fiserv`, `perfil`, `experiencia`, `metodologia`. Falta tamaño del equipo.
- [~] Q11 Formación: se recibe en 2027 → `educacion`. Faltan fechas o enlaces de las certificaciones.
- [~] Q12 Cómo trabaja: Scrum, pruebas E2E y orquestador de agentes (arquitectura de Gentle Shell) → `metodologia`, `ia`, `calidad`. Falta qué quiere contar de sí mismo como persona.

## Confirmado por Javier (ronda 2)

- [x] C1 Mis Consultas: no hizo backend ahí → ya no figura el backend en el sitio ni en el chat.
- [x] C2 Café Ritual: el encargo real fue en Roots.
- [x] C3 Cargo: «Encargado del frontend» (ES) / «Frontend lead» (EN) en Fiserv.
- [x] C4 Título: se mantiene el del CV (Ingeniería en Informática, egreso 2027).
- [x] C5 Experiencia: 5 años en total; su primer trabajo no figura en el detalle del CV → `experiencia`. Preguntas como «¿cuántos años de experiencia?» responden con `experiencia`.
- [x] C6 Gentle Shell: se presenta como la arquitectura con la que trabaja.
- [x] C7 Incorporación: inmediata → `busca`.
- [x] C8 Preguntas sin respuesta: botón de WhatsApp con la pregunta escrita (`src/chat/whatsapp.ts`).

## Todavía sin respuesta

- [ ] Primer trabajo de Javier (empresa, período, tareas): no figura en el CV y entra en los 5 años.
- [ ] Tamaño de los equipos (Fiserv, Roots) y duración de Vogue.
- [ ] Métricas de Magneto HR y de Mis Consultas.
- [ ] Fechas o enlaces de las certificaciones (OpenAI, Claude, GitHub Copilot).
- [ ] Qué quiere contar de sí mismo como persona (intereses, motivación).
