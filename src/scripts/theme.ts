const LABELS = {
  es: { toLight: 'Cambiar a modo claro', toDark: 'Cambiar a modo oscuro' },
  en: { toLight: 'Switch to light mode', toDark: 'Switch to dark mode' },
} as const;

type Theme = 'dark' | 'light';

export function initTheme(): (() => void) | void {
  if (typeof document === 'undefined') return;
  const buttons = Array.from(document.querySelectorAll<HTMLElement>('[data-theme-toggle]'));
  if (!buttons.length) return;
  const root = document.documentElement;
  const meta = document.getElementById('theme-color');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = 0;

  const current = (): Theme => (root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  const label = (): void => {
    const l = LABELS[root.lang === 'en' ? 'en' : 'es'];
    const text = current() === 'dark' ? l.toLight : l.toDark;
    for (const b of buttons) {
      b.setAttribute('aria-label', text);
      b.setAttribute('title', text);
    }
  };
  const toggle = (): void => {
    const next: Theme = current() === 'dark' ? 'light' : 'dark';
    if (!reduce) {
      root.classList.add('theming');
      clearTimeout(timer);
      timer = window.setTimeout(() => root.classList.remove('theming'), 520);
    }
    root.setAttribute('data-theme', next);
    meta?.setAttribute('content', next === 'dark' ? '#06080a' : '#f3f6f5');
    label();
    try {
      localStorage.setItem('jo-theme', next);
    } catch {
      /* storage unavailable */
    }
  };

  label();
  for (const b of buttons) b.addEventListener('click', toggle);
  return () => {
    for (const b of buttons) b.removeEventListener('click', toggle);
    clearTimeout(timer);
  };
}
