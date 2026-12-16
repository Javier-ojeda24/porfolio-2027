import { createRoot } from 'react-dom/client';
import type { Locale } from '../../lib/l10n';
import ChatLog from './ChatLog';

/** Mounts the conversation inside the hero ask box. Loaded lazily by src/scripts/ask-bridge.ts. */
export function mountChatLog(el: HTMLElement, locale: Locale): void {
  createRoot(el).render(<ChatLog locale={locale} />);
}
