/** Floating "Back to top" button: shown as soon as the visitor has scrolled down, hidden at the top. */

/** True once the page is scrolled far enough that going back up is worth a button. */
export const showTopAt = (scrollY: number, viewportHeight: number): boolean => scrollY > Math.max(320, viewportHeight * 0.5);

export function initBackToTop(): (() => void) | void {
  const btn = document.querySelector<HTMLAnchorElement>('[data-totop]');
  if (!btn) return;
  let raf = 0;
  let on = false;

  const update = (): void => {
    raf = 0;
    const next = showTopAt(scrollY, innerHeight);
    if (next === on) return;
    on = next;
    btn.classList.toggle('is-on', on);
  };
  const schedule = (): void => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  const onClick = (ev: MouseEvent): void => {
    ev.preventDefault();
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
    // Keyboard users land on the logo link at the top of the page.
    document.querySelector<HTMLElement>('.nav .logo')?.focus({ preventScroll: true });
  };

  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  btn.addEventListener('click', onClick);
  update();
  return () => {
    removeEventListener('scroll', schedule);
    removeEventListener('resize', schedule);
    btn.removeEventListener('click', onClick);
    if (raf) cancelAnimationFrame(raf);
  };
}
