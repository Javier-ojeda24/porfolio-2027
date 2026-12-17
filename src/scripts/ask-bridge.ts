/* Connects every "ask the profile" trigger to the conversation inside the hero ask box (contracts.md §4):
   [data-ask="<id>"], [data-hero-q="<id>"], form[data-hero-form] (input#hero-q) and links to "#hero-ask".
   Each question scrolls to the box, is queued in window.__askQueue and announced with the 'profile:ask' event.
   The React conversation (src/components/chat/mount.tsx, ~86 KB gzip) is NOT part of the first load: it is fetched the
   first time someone asks (or hovers / focuses the box, to hide the latency) and it drains the queue when it mounts.
   Uses event delegation, so it is safe to call twice. */
import { detailFromId, detailFromText, sendAsk } from '../chat/bridge';
import type { AskDetail } from '../chat/types';

let started = false;
let mounting: Promise<void> | null = null;

const BOX_ID = 'hero-ask';
const prefersReducedMotion = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Dev only. Astro installs the React Refresh preamble just on pages that render a React island; this page loads React
   by hand on the first question, so without it the dev server throws "can't detect preamble" and the chat never
   answers. Production builds skip this block entirely. */
async function installDevPreamble(): Promise<void> {
  if (!import.meta.env.DEV) return;
  const w = window as unknown as Record<string, unknown>;
  if (w.__vite_plugin_react_preamble_installed__) return;
  const url = '/@react-refresh';
  const runtime = (await import(/* @vite-ignore */ url)) as { default: { injectIntoGlobalHook: (win: Window) => void } };
  runtime.default.injectIntoGlobalHook(window);
  w.$RefreshReg$ = () => {};
  w.$RefreshSig$ = () => (type: unknown) => type;
  w.__vite_plugin_react_preamble_installed__ = true;
}

const loadChat = async (): Promise<typeof import('../components/chat/mount')> => {
  await installDevPreamble();
  return import('../components/chat/mount');
};

/** Mounts the conversation once. Later calls reuse the same promise. */
function ensureChat(): Promise<void> {
  mounting ??= (async () => {
    const host = document.getElementById('hero-chat');
    if (!host) return;
    const { mountChatLog } = await loadChat();
    mountChatLog(host, document.documentElement.lang === 'en' ? 'en' : 'es');
  })().catch((err) => {
    mounting = null; // allow a retry on the next question
    console.error('[chat]', err);
    showLoadError();
  });
  return mounting;
}

const LOAD_ERROR = {
  es: 'No pude cargar la conversación. Revisá tu conexión y probá de nuevo.',
  en: 'Could not load the conversation. Check your connection and try again.',
} as const;

/** The chat chunk failed (offline, flaky network): say so, drop the queued questions and give the text back. */
function showLoadError(): void {
  (window as unknown as { __askQueue?: unknown[] }).__askQueue = [];
  const box = document.getElementById(BOX_ID);
  if (!box) return;
  let msg = box.querySelector<HTMLElement>('.ask__err');
  if (!msg) {
    msg = document.createElement('p');
    msg.className = 'ask__err';
    msg.setAttribute('role', 'alert');
    box.appendChild(msg);
  }
  msg.textContent = LOAD_ERROR[document.documentElement.lang === 'en' ? 'en' : 'es'];
  const input = document.getElementById('hero-q') as HTMLInputElement | null;
  if (input && !input.value && lastText) input.value = lastText;
}

let lastText = '';

function scrollToBox(): void {
  const box = document.getElementById(BOX_ID);
  if (!box) return;
  // Once a conversation makes the box taller than the screen, centring would put its input above the viewport.
  const tall = box.getBoundingClientRect().height > innerHeight * 0.85;
  box.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: tall ? 'start' : 'center' });
}

/** The caret goes to the input only for keyboard users and fine pointers: on touch it would pop up the keyboard. */
const focusInput = (viaKeyboard: boolean): void => {
  if (viaKeyboard || matchMedia('(pointer: fine)').matches) document.getElementById('hero-q')?.focus({ preventScroll: true });
};

function ask(detail: AskDetail, viaKeyboard = false): void {
  lastText = detail.text ?? '';
  scrollToBox();
  sendAsk(window, detail);
  void ensureChat();
  // Keyboard users keep their place: a suggestion chip disappears when the conversation starts, so move focus to the input.
  if (viaKeyboard) focusInput(true);
}

export function initAskBridge(): void {
  if (started) return;
  started = true;

  // Warm up the chunk as soon as someone shows interest in the box.
  const box = document.getElementById(BOX_ID);
  const warm = (): void => void loadChat();
  box?.addEventListener('pointerenter', warm, { once: true });
  box?.addEventListener('focusin', warm, { once: true });

  document.addEventListener('click', (ev) => {
    const target = ev.target instanceof Element ? ev.target : null;

    // Links that point to the ask box ("Preguntale al perfil"): scroll there and focus the input.
    const link = target?.closest<HTMLAnchorElement>(`a[href$="#${BOX_ID}"]`);
    if (link) {
      ev.preventDefault();
      scrollToBox();
      window.setTimeout(() => focusInput(ev.detail === 0), prefersReducedMotion() ? 0 : 450);
      return;
    }

    const trigger = target?.closest<HTMLElement>('[data-ask], [data-hero-q]');
    if (!trigger) return;
    const detail = detailFromId(trigger.dataset.ask ?? trigger.dataset.heroQ);
    if (!detail) return;
    ev.preventDefault();
    ask(detail, ev.detail === 0); // detail === 0: activated with the keyboard
  });

  document.addEventListener('submit', (ev) => {
    const form = ev.target instanceof Element ? ev.target.closest<HTMLFormElement>('form[data-hero-form]') : null;
    if (!form) return;
    ev.preventDefault();
    const input = form.querySelector<HTMLInputElement>('#hero-q');
    const detail = detailFromText(input?.value);
    if (!detail) {
      input?.focus();
      return;
    }
    if (input) input.value = '';
    ask(detail);
  });
}
