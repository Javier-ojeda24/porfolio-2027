import { useCallback, useEffect, useRef, useState } from 'react';
import type { Locale } from '../../lib/l10n';
import { takeFromQueue, drainAskQueue } from '../../chat/bridge';
import { answerFor, isKbId, labelFor } from '../../chat/engine';
import { chatUi } from '../../chat/strings';
import { offersWhatsapp, whatsappLink } from '../../chat/whatsapp';
import type { AnswerView, AskDetail, KbId } from '../../chat/types';
import './chat-log.css';

/* The conversation that lives inside the hero ask box. The input and the first suggestions are static HTML
   (Hero.astro); this island only renders the messages and is mounted on the first question (see ask-bridge.ts). */

interface Props {
  locale: Locale;
}

type Message =
  | { key: number; kind: 'user'; text: string }
  | { key: number; kind: 'typing' }
  | { key: number; kind: 'bot'; entry: AnswerView; question: string };

const TYPING_MS = 700;
const reducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function ChatLog({ locale }: Props) {
  const t = (k: keyof typeof chatUi): string => chatUi[k][locale];
  const [messages, setMessages] = useState<Message[]>([]);

  const logRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const nextKey = useRef(1);
  const timer = useRef<number | undefined>(undefined);
  const pending = useRef<AskDetail[]>([]);
  const shouldScroll = useRef(false);

  const run = useCallback((): void => {
    if (busy.current) return;
    const next = pending.current.shift();
    if (!next) return;
    const id: KbId | undefined = isKbId(next.id) ? next.id : undefined;
    const text = (next.text ?? (id ? labelFor(id, locale) : '')).trim();
    if (!text) {
      run();
      return;
    }
    busy.current = true;
    const typingKey = nextKey.current++;
    shouldScroll.current = true;
    setMessages((m) => [...m, { key: nextKey.current++, kind: 'user', text }, { key: typingKey, kind: 'typing' }]);
    const entry = answerFor(text, locale, id);
    timer.current = window.setTimeout(() => {
      shouldScroll.current = true;
      setMessages((m) => m.map((x) => (x.key === typingKey ? { key: typingKey, kind: 'bot', entry, question: text } : x)));
      busy.current = false;
      run();
    }, reducedMotion() ? 0 : TYPING_MS);
  }, [locale]);

  const ask = useCallback(
    (detail: AskDetail): void => {
      pending.current.push(detail);
      run();
    },
    [run],
  );

  // Questions asked before this module finished loading (window.__askQueue) + live ones from the bridge.
  useEffect(() => {
    const onAsk = (ev: CustomEvent<AskDetail>): void => {
      takeFromQueue(window, ev.detail);
      ask(ev.detail);
    };
    window.addEventListener('profile:ask', onAsk);
    for (const d of drainAskQueue(window)) ask(d);
    return () => {
      window.removeEventListener('profile:ask', onAsk);
      window.clearTimeout(timer.current);
    };
  }, [ask]);

  // Show the log (and hide the first suggestions) only while there is a conversation.
  useEffect(() => {
    const host = logRef.current?.closest<HTMLElement>('.hero-chat');
    const box = document.getElementById('hero-ask');
    const active = messages.length > 0;
    if (host) host.hidden = !active;
    box?.classList.toggle('is-chatting', active);
  }, [messages.length]);

  // Scroll the log to the newest message (smooth unless reduced motion).
  useEffect(() => {
    if (!shouldScroll.current) return;
    shouldScroll.current = false;
    const log = logRef.current;
    const last = log?.lastElementChild;
    if (!log || !(last instanceof HTMLElement)) return;
    // The page scrolls (not the log): the newest message starts right under the fixed header (html scroll-padding-top).
    last.scrollIntoView({ block: 'start', behavior: reducedMotion() ? 'auto' : 'smooth' });
  }, [messages]);

  const reset = (): void => {
    window.clearTimeout(timer.current);
    pending.current = [];
    busy.current = false;
    shouldScroll.current = false;
    setMessages([]);
    document.getElementById('hero-q')?.focus({ preventScroll: true });
  };

  const chipAsk = (id: KbId): void => {
    if (!busy.current) ask({ id });
  };

  return (
    <div className="chat-log">
      <div className="chat-log__bar">
        <span className="chat-log__dot" aria-hidden="true" />
        <div className="chat-log__t">
          {t('bot')}
          <small>{t('subtitle')}</small>
        </div>
        <button type="button" className="chat-log__reset" onClick={reset}>
          {t('reset')}
        </button>
      </div>
      <div className="log" ref={logRef} role="log" aria-live="polite" aria-label={t('logLabel')}>
        {messages.map((m) => {
          if (m.kind === 'user') {
            return (
              <div className="msg msg--user" key={m.key}>
                <div className="msg__who">{t('user')}</div>
                <div className="msg__body">
                  <p>{m.text}</p>
                </div>
              </div>
            );
          }
          if (m.kind === 'typing') {
            return (
              <div className="msg msg--bot msg--typing" key={m.key}>
                <div className="msg__who">{t('bot')}</div>
                <div className="msg__body" role="status">
                  <span className="dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="sr">{t('typing')}</span>
                </div>
              </div>
            );
          }
          const { entry, question } = m;
          return (
            <article className="msg msg--bot" key={m.key}>
              <div className="msg__who">{t('bot')}</div>
              {/* Trusted static content from src/chat/kb.*.ts */}
              <div className="msg__body" dangerouslySetInnerHTML={{ __html: entry.html }} />
              {offersWhatsapp(entry.id) && (
                <p className="msg__leave">
                  <a className="msg__wa" href={whatsappLink(question, locale)} target="_blank" rel="noopener noreferrer">
                    {t('leave')}
                  </a>
                  <small>{t('leaveHint')}</small>
                </p>
              )}
              {entry.src && (
                <p className="msg__src">
                  {t('srcPrefix')}
                  {entry.src}
                </p>
              )}
              {entry.follow.length > 0 && (
                <div className="msg__follow">
                  <span className="msg__follow-t">{t('follow')}</span>
                  {entry.follow.map((id) => (
                    <button type="button" className="chip" key={id} onClick={() => chipAsk(id)}>
                      {labelFor(id, locale)}
                    </button>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
      <p className="chat-log__note">{t('note')}</p>
    </div>
  );
}
