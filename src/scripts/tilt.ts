import { tiltFromPoint } from './math';

export function initTilt(): (() => void) | void {
  if (typeof document === 'undefined') return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const cards = Array.from(document.querySelectorAll<HTMLElement>('.tilt'));
  if (!cards.length) return;

  const onMove = (e: PointerEvent): void => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const c = e.currentTarget as HTMLElement;
    const r = c.getBoundingClientRect();
    const t = tiltFromPoint(e.clientX, e.clientY, r.left, r.top, r.width, r.height);
    c.style.setProperty('--mx', t.mx.toFixed(1) + '%');
    c.style.setProperty('--my', t.my.toFixed(1) + '%');
    c.style.setProperty('--ry', t.ry.toFixed(2) + 'deg');
    c.style.setProperty('--rx', t.rx.toFixed(2) + 'deg');
  };
  const onLeave = (e: PointerEvent): void => {
    const c = e.currentTarget as HTMLElement;
    c.style.setProperty('--rx', '0deg');
    c.style.setProperty('--ry', '0deg');
  };
  for (const c of cards) {
    c.addEventListener('pointermove', onMove, { passive: true });
    c.addEventListener('pointerleave', onLeave, { passive: true });
  }
  return () => {
    for (const c of cards) {
      c.removeEventListener('pointermove', onMove);
      c.removeEventListener('pointerleave', onLeave);
      for (const p of ['--mx', '--my', '--rx', '--ry']) c.style.removeProperty(p);
    }
  };
}
