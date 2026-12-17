import { countAt, staggerDelay } from './math';

const DURATION = 1300;

const finalText = (el: HTMLElement): string => (el.dataset.sign ?? '') + (el.dataset.count ?? '');

export function initReveal(): (() => void) | void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.revealReady = '1'; // tells the head safety net that the bundle is running
  const items = Array.from(document.querySelectorAll<HTMLElement>('.rv'));
  const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'));
  if (!items.length && !counters.length) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const showAll = reduce || !('IntersectionObserver' in window);
  const rafs = new Set<number>();

  for (const el of items) {
    const sibs = Array.from(el.parentElement?.children ?? []).filter((c) => c.classList.contains('rv'));
    el.style.setProperty('--d', staggerDelay(sibs.indexOf(el)) + 'ms');
  }

  if (showAll) {
    items.forEach((el) => el.classList.add('in'));
    counters.forEach((el) => (el.textContent = finalText(el)));
    return;
  }

  const countUp = (el: HTMLElement): void => {
    const to = Number(el.dataset.count);
    if (!Number.isFinite(to)) return;
    const sign = el.dataset.sign ?? '';
    let t0 = -1;
    const step = (t: number): void => {
      if (t0 < 0) t0 = t;
      const elapsed = t - t0;
      if (elapsed >= DURATION) {
        el.textContent = sign + to;
        return;
      }
      el.textContent = sign + countAt(to, elapsed, DURATION);
      rafs.add(requestAnimationFrame(step));
    };
    rafs.add(requestAnimationFrame(step));
  };

  // Counters start at sign+0 and run when their reveal block (or they) enter the screen.
  const owner = new Map<Element, HTMLElement[]>();
  for (const c of counters) {
    c.textContent = (c.dataset.sign ?? '') + '0';
    const host = c.closest('.rv') ?? c;
    owner.set(host, [...(owner.get(host) ?? []), c]);
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        en.target.classList.add('in');
        io.unobserve(en.target);
        owner.get(en.target)?.forEach(countUp);
      }
    },
    { threshold: 0.14, rootMargin: '0px 0px -6% 0px' },
  );
  const targets = new Set<Element>([...items, ...owner.keys()]);
  targets.forEach((t) => io.observe(t));

  return () => {
    io.disconnect();
    rafs.forEach((id) => cancelAnimationFrame(id));
    counters.forEach((el) => (el.textContent = finalText(el)));
  };
}
