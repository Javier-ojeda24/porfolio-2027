/** Highlights, in the header menu, the section that is on screen while the visitor scrolls. */

export interface Span {
  id: string;
  top: number;
  bottom: number;
}

/** The id of the span that contains `line` (a y position in the viewport), or null when none does. */
export const activeId = (spans: readonly Span[], line: number): string | null => {
  let best: Span | null = null;
  for (const s of spans) {
    if (s.top <= line && s.bottom > line && (!best || s.top > best.top)) best = s;
  }
  return best ? best.id : null;
};

/** The reading line: a bit under the fixed header, so a section counts as current once its heading is readable. */
export const readingLine = (viewportHeight: number, headerHeight: number): number =>
  Math.round(headerHeight + (viewportHeight - headerHeight) * 0.28);

export function initScrollSpy(): (() => void) | void {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav__links a[href^="#"]'));
  if (!links.length || !('requestAnimationFrame' in window)) return;

  const targets = links
    .map((link) => {
      const id = decodeURIComponent(link.hash.slice(1));
      const el = document.getElementById(id);
      // The hero holds the ask box: the whole hero counts for "Ask the profile".
      const section = el?.closest<HTMLElement>('section') ?? el;
      return section ? { id, link, section } : null;
    })
    .filter((t): t is { id: string; link: HTMLAnchorElement; section: HTMLElement } => t !== null);
  if (!targets.length) return;

  const header = document.querySelector<HTMLElement>('.nav');
  let raf = 0;
  let current: string | null = null;

  const update = (): void => {
    raf = 0;
    const line = readingLine(innerHeight, header?.offsetHeight ?? 0);
    const spans = targets.map((t) => {
      const r = t.section.getBoundingClientRect();
      return { id: t.id, top: r.top, bottom: r.bottom };
    });
    // At the very top nothing is highlighted (the logo is "home"); the footer keeps the last section lit.
    let next = scrollY < 80 ? null : activeId(spans, line);
    if (next === null && scrollY >= 80 && spans.length && Math.min(...spans.map((s) => s.bottom)) < line) {
      const last = spans.reduce((a, b) => (a.bottom > b.bottom ? a : b));
      if (last.bottom <= line) next = last.id;
    }
    if (next === current) return;
    current = next;
    for (const t of targets) {
      if (t.id === next) t.link.setAttribute('aria-current', 'location');
      else t.link.removeAttribute('aria-current');
    }
  };
  const schedule = (): void => {
    if (!raf) raf = requestAnimationFrame(update);
  };

  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  update();
  return () => {
    removeEventListener('scroll', schedule);
    removeEventListener('resize', schedule);
    if (raf) cancelAnimationFrame(raf);
    for (const t of targets) t.link.removeAttribute('aria-current');
  };
}
