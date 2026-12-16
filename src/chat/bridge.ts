/* Pure helpers of the "ask the chat" bridge (src/scripts/ask-bridge.ts). No DOM access. */
/* Imports only ./types (no knowledge-base data) so the bridge stays tiny on every page. */
import { isKbId, type AskDetail } from './types';

/** Build the detail of a `data-ask` / `data-hero-q` click. Returns null for an unknown id. */
export function detailFromId(id: string | undefined | null): AskDetail | null {
  return isKbId(id) ? { id } : null;
}

/** Build the detail of a free-text question. Returns null when it is blank. */
export function detailFromText(text: string | undefined | null): AskDetail | null {
  const t = (text ?? '').trim();
  return t ? { text: t } : null;
}

/** The part of `window` the bridge needs; lets tests pass a fake. */
export interface AskTarget {
  __askQueue?: AskDetail[];
  dispatchEvent(event: Event): boolean;
}

/** Queue the question for a not-yet-hydrated island AND notify a mounted one. */
export function sendAsk(target: AskTarget, detail: AskDetail): void {
  (target.__askQueue ??= []).push(detail);
  target.dispatchEvent(new CustomEvent<AskDetail>('profile:ask', { detail }));
}

/** Take (and remove) every queued question. */
export function drainAskQueue(target: Pick<AskTarget, '__askQueue'>): AskDetail[] {
  const q = target.__askQueue;
  return q ? q.splice(0, q.length) : [];
}

/** Remove one detail from the queue (the island already received it through the event). Returns true if it was queued. */
export function takeFromQueue(target: Pick<AskTarget, '__askQueue'>, detail: AskDetail): boolean {
  const q = target.__askQueue;
  const i = q ? q.indexOf(detail) : -1;
  if (!q || i < 0) return false;
  q.splice(i, 1);
  return true;
}
