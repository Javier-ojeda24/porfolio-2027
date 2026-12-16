/* Connects "ask the chat" triggers to the chat island (contracts.md §4):
   [data-ask="<id>"], [data-hero-q="<id>"] and form[data-hero-form] (input#hero-q).
   Each one scrolls to #preguntar, queues the question in window.__askQueue (the island hydrates lazily and
   drains it on mount) and dispatches the window event 'profile:ask'. Uses event delegation, so it is safe to call twice. */
import { detailFromId, detailFromText, sendAsk } from '../chat/bridge';
import type { AskDetail } from '../chat/types';

let started = false;

const prefersReducedMotion = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

function ask(detail: AskDetail): void {
  document.getElementById('preguntar')?.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
  sendAsk(window, detail);
}

export function initAskBridge(): void {
  if (started) return;
  started = true;

  document.addEventListener('click', (ev) => {
    const target = ev.target instanceof Element ? ev.target : null;
    const trigger = target?.closest<HTMLElement>('[data-ask], [data-hero-q]');
    if (!trigger) return;
    const detail = detailFromId(trigger.dataset.ask ?? trigger.dataset.heroQ);
    if (!detail) return;
    ev.preventDefault();
    ask(detail);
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
