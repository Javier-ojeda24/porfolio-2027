export function initLangPref(): (() => void) | void {
  if (typeof document === 'undefined') return;
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-lang-link]'));
  if (!links.length) return;
  const save = (e: Event): void => {
    const lang = (e.currentTarget as HTMLElement).getAttribute('data-lang-link');
    if (lang !== 'es' && lang !== 'en') return;
    try {
      localStorage.setItem('jo-lang', lang);
    } catch {
      /* storage unavailable */
    }
  };
  for (const a of links) a.addEventListener('click', save);
  return () => {
    for (const a of links) a.removeEventListener('click', save);
  };
}
