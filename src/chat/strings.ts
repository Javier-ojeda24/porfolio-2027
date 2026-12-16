import type { L10n } from '../lib/l10n';

/** UI strings of the chat island (the answers themselves live in the knowledge base). */
export const chatUi = {
  bot: { es: 'Perfil de Javier', en: "Javier's profile" },
  user: { es: 'Vos', en: 'You' },
  srcPrefix: { es: 'Fuente en el CV: ', en: 'Source in the CV: ' },
  follow: { es: 'Seguí preguntando', en: 'Keep asking' },
  typing: { es: 'Escribiendo la respuesta…', en: 'Writing the answer…' },
  hint: { es: 'Escribí una pregunta o elegí una sugerida.', en: 'Type a question or pick a suggested one.' },
  subtitle: { es: 'Respuestas basadas en su CV', en: 'Answers based on his CV' },
  reset: { es: 'Nueva conversación', en: 'New conversation' },
  logLabel: { es: 'Conversación', en: 'Conversation' },
  inputLabel: { es: 'Tu pregunta sobre Javier', en: 'Your question about Javier' },
  placeholder: { es: 'Escribí tu pregunta…', en: 'Type your question…' },
  send: { es: 'Enviar', en: 'Send' },
  note: {
    es: 'Boceto: respuestas preparadas desde el CV. En la versión final se conecta a un modelo con esta misma base.',
    en: 'Sketch: prepared answers drawn from the CV. The final version connects to a model using this same base.',
  },
  eyebrow: { es: 'Preguntale a mi perfil', en: 'Ask my profile' },
  heading: { es: 'Todo el CV, en conversación.', en: 'The whole CV, as a conversation.' },
  lead: {
    es: 'Preguntá lo que quieras sobre la experiencia, los proyectos o el stack de Javier. Las respuestas salen de su CV, con la fuente indicada.',
    en: "Ask anything about Javier's experience, projects or stack. Answers come from his CV, with the source shown.",
  },
  suggested: { es: 'Sugeridas', en: 'Suggested' },
  suggestedLabel: { es: 'Preguntas sugeridas', en: 'Suggested questions' },
} satisfies Record<string, L10n>;
