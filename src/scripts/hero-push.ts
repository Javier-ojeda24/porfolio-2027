import { repel } from './math';

const READY_MS = 2300;
const RADIUS = 240;
const STRENGTH = 38;

interface Letter {
  el: HTMLElement;
  /** Applied offset (px). */
  px: number;
  py: number;
  /** Centre in page coordinates, without the applied offset. */
  cx: number;
  cy: number;
}

export function initHeroPush(): (() => void) | void {
  if (typeof document === 'undefined') return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const title = document.querySelector<HTMLElement>('.hero__title');
  const letters: Letter[] = Array.from(title?.querySelectorAll<HTMLElement>('.ch') ?? []).map((el) => ({ el, px: 0, py: 0, cx: 0, cy: 0 }));
  if (!title || !letters.length) return;

  let ready = false;
  let visible = true;
  let measured = false;
  let dirty = false; // some letter currently has an offset
  let mx = 0, my = 0, raf = 0;

  const measure = (): void => {
    for (const l of letters) {
      const r = l.el.getBoundingClientRect();
      l.cx = r.left + r.width / 2 + scrollX - l.px;
      l.cy = r.top + r.height / 2 + scrollY - l.py;
    }
    measured = true;
  };
  const write = (l: Letter, px: number, py: number): void => {
    l.px = px;
    l.py = py;
    l.el.style.setProperty('--px', px.toFixed(1) + 'px');
    l.el.style.setProperty('--py', py.toFixed(1) + 'px');
  };
  const reset = (): void => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (!dirty) return;
    dirty = false;
    for (const l of letters) write(l, 0, 0);
  };
  const apply = (): void => {
    raf = 0;
    if (!ready || !visible) return;
    if (!measured) measure();
    let any = false;
    for (const l of letters) {
      const v = repel(l.cx - scrollX - mx, l.cy - scrollY - my, RADIUS, STRENGTH);
      if (v.x || v.y) any = true;
      write(l, v.x, v.y);
    }
    dirty = any || dirty;
  };
  const onMove = (e: PointerEvent): void => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    if (!ready || !visible) return;
    const t = e.target instanceof Element ? e.target : null;
    if (t?.closest('input,textarea')) return reset();
    mx = e.clientX;
    my = e.clientY;
    if (!raf) raf = requestAnimationFrame(apply);
  };
  const onResize = (): void => {
    // Geometry is stale: undo offsets, measure again on the next move.
    reset();
    measured = false;
  };
  const onLeave = (): void => reset();

  const timer = window.setTimeout(() => {
    ready = true;
  }, READY_MS);
  let io: IntersectionObserver | undefined;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      if (!visible) reset();
    });
    io.observe(title);
  }
  addEventListener('pointermove', onMove, { passive: true });
  addEventListener('resize', onResize, { passive: true });
  document.addEventListener('mouseleave', onLeave);

  return () => {
    clearTimeout(timer);
    io?.disconnect();
    removeEventListener('pointermove', onMove);
    removeEventListener('resize', onResize);
    document.removeEventListener('mouseleave', onLeave);
    dirty = true;
    reset();
  };
}
