const LINK = 'a,button,[role="button"],summary,label,select,.chip,[data-go]';

export function initCursor(): (() => void) | void {
  if (typeof document === 'undefined') return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;

  const root = document.documentElement;
  const dot = document.createElement('div');
  const ring = document.createElement('div');
  dot.className = 'cur-dot';
  ring.className = 'cur-ring';
  for (const el of [dot, ring]) {
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<i></i>';
    document.body.appendChild(el);
  }
  const spot = document.querySelector<HTMLElement>('.bg__spot');

  let x = -100, y = -100, rx = x, ry = y, sx = x, sy = y;
  let raf = 0;
  let on = false;

  const frame = (): void => {
    rx += (x - rx) * 0.18;
    ry += (y - ry) * 0.18;
    sx += (x - sx) * 0.07;
    sy += (y - sy) * 0.07;
    dot.style.transform = `translate3d(${x}px,${y}px,0)`;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;
    if (spot) spot.style.transform = `translate3d(${(sx - 350).toFixed(1)}px,${(sy - 350).toFixed(1)}px,0)`;
    raf = Math.abs(x - rx) > 0.1 || Math.abs(y - ry) > 0.1 || Math.abs(x - sx) > 0.5 || Math.abs(y - sy) > 0.5 ? requestAnimationFrame(frame) : 0;
  };
  const kick = (): void => {
    if (!raf) raf = requestAnimationFrame(frame);
  };
  const state = (cls: string, v: boolean, els: HTMLElement[]): void => els.forEach((e) => e.classList.toggle(cls, v));

  const onMove = (e: PointerEvent): void => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    x = e.clientX;
    y = e.clientY;
    if (!on) {
      on = true;
      rx = sx = x;
      ry = sy = y;
      root.classList.add('has-cursor');
    }
    const t = e.target instanceof Element ? e.target : null;
    const text = !!t?.closest('input,textarea');
    const link = !text && !!t?.closest(LINK);
    state('is-link', link, [ring, dot]);
    state('is-text', text, [ring, dot]);
    kick();
  };
  const onLeave = (): void => {
    root.classList.remove('has-cursor');
    on = false;
  };
  const onDown = (e: PointerEvent): void => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    ring.classList.add('is-down');
    const w = document.createElement('span');
    w.className = 'cur-wave';
    w.setAttribute('aria-hidden', 'true');
    w.style.left = e.clientX + 'px';
    w.style.top = e.clientY + 'px';
    document.body.appendChild(w);
    w.addEventListener('animationend', () => w.remove());
  };
  const onUp = (): void => ring.classList.remove('is-down');

  addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('mouseleave', onLeave);
  addEventListener('pointerdown', onDown, { passive: true });
  addEventListener('pointerup', onUp, { passive: true });

  return () => {
    removeEventListener('pointermove', onMove);
    document.removeEventListener('mouseleave', onLeave);
    removeEventListener('pointerdown', onDown);
    removeEventListener('pointerup', onUp);
    cancelAnimationFrame(raf);
    root.classList.remove('has-cursor');
    dot.remove();
    ring.remove();
    document.querySelectorAll('.cur-wave').forEach((n) => n.remove());
  };
}
