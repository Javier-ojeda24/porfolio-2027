import '../styles/interactions.css';
import { initCursor } from './cursor';
import { initHeroPush } from './hero-push';
import { initLangPref } from './lang-pref';
import { initReveal } from './reveal';
import { initScrollSpy } from './scrollspy';
import { initBackToTop } from './totop';
import { initTheme } from './theme';
import { initTilt } from './tilt';

type Init = () => (() => void) | void;

/** Starts every interaction. Returns one cleanup that stops them all. */
export function initInteractions(): () => void {
  if (typeof document === 'undefined') return () => {};
  const cleanups: Array<() => void> = [];
  for (const init of [initTheme, initLangPref, initReveal, initTilt, initCursor, initHeroPush, initScrollSpy, initBackToTop] as Init[]) {
    try {
      const c = init();
      if (c) cleanups.push(c);
    } catch (err) {
      console.error('[interactions]', err);
    }
  }
  // Re-enable CSS transitions once the first frames are painted.
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove('preload')));
  return () => cleanups.forEach((c) => c());
}
