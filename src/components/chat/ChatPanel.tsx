import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import type { Locale } from '../../lib/l10n';
import { takeFromQueue, drainAskQueue } from '../../chat/bridge';
import { answerFor, greeting, isKbId, labelFor } from '../../chat/engine';
import { chatUi } from '../../chat/strings';
import type { AnswerView, AskDetail, KbId } from '../../chat/types';
import './chat-panel.css';

interface Props {
  locale: Locale;
}

type Message =
  | { key: number; kind: 'user'; text: string }
  | { key: number; kind: 'typing' }
  | { key: number; kind: 'bot'; entry: AnswerView };

const TYPING_MS = 700;
const reducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function ChatPanel({ locale }: Props) {
  const t = (k: keyof typeof chatUi): string => chatUi[k][locale];
  const [messages, setMessages] = useState<Message[]>(() => [{ key: 0, kind: 'bot', entry: greeting(locale) }]);
  const [started, setStarted] = useState(false);
  const [hint, setHint] = useState('');

  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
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
    setStarted(true);
    setHint('');
    const typingKey = nextKey.current++;
    shouldScroll.current = true;
    setMessages((m) => [...m, { key: nextKey.current++, kind: 'user', text }, { key: typingKey, kind: 'typing' }]);
    const entry = answerFor(text, locale, id);
    timer.current = window.setTimeout(() => {
      shouldScroll.current = true;
      setMessages((m) => m.map((x) => (x.key === typingKey ? { key: typingKey, kind: 'bot', entry } : x)));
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

  // Queued questions (asked before hydration) + live questions from the bridge.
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

  // Scroll the log to the newest message (smooth unless reduced motion).
  useEffect(() => {
    if (!shouldScroll.current) return;
    shouldScroll.current = false;
    const log = logRef.current;
    const last = log?.lastElementChild;
    if (!log || !(last instanceof HTMLElement)) return;
    // A fresh user message scrolls to itself; a bot answer scrolls to its start.
    log.scrollTo({ top: last.offsetTop - 8, behavior: reducedMotion() ? 'auto' : 'smooth' });
  }, [messages]);

  const onSubmit = (ev: FormEvent<HTMLFormElement>): void => {
    ev.preventDefault();
    const input = inputRef.current;
    if (!input) return;
    const v = input.value.trim();
    if (!v) {
      setHint(t('hint'));
      input.focus();
      return;
    }
    if (busy.current) return;
    input.value = '';
    ask({ text: v });
    input.focus();
  };

  const reset = (): void => {
    window.clearTimeout(timer.current);
    pending.current = [];
    busy.current = false;
    shouldScroll.current = false;
    setStarted(false);
    setHint('');
    setMessages([{ key: nextKey.current++, kind: 'bot', entry: greeting(locale) }]);
    inputRef.current?.focus();
  };

  const chipAsk = (id: KbId): void => {
    if (!busy.current) ask({ id });
  };

  return (
    <div className="panel glass chat-panel" id="chat-panel" data-started={started ? 'true' : undefined}>
      <div className="panel__bar">
        <span className="panel__dot" aria-hidden="true" />
        <div className="panel__t">
          {t('bot')}
          <small>{t('subtitle')}</small>
        </div>
        <button type="button" className="panel__reset" onClick={reset}>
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
          const { entry } = m;
          return (
            <article className="msg msg--bot" key={m.key}>
              <div className="msg__who">{t('bot')}</div>
              {/* Trusted static content from src/chat/kb.*.ts */}
              <div className="msg__body" dangerouslySetInnerHTML={{ __html: entry.html }} />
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
      <form className="form" onSubmit={onSubmit}>
        <p className="hint" aria-live="polite">
          {hint}
        </p>
        <div className="form__row">
          <label className="sr" htmlFor="chat-q">
            {t('inputLabel')}
          </label>
          <input id="chat-q" ref={inputRef} type="text" maxLength={280} autoComplete="off" placeholder={t('placeholder')} />
          <button className="btn btn--a btn--sm" type="submit">
            {t('send')}
          </button>
        </div>
      </form>
      <p className="foot-note">{t('note')}</p>
    </div>
  );
}
