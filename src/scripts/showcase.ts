/**
 * Pinned scroll showcase for the projects section.
 * Pure maths first (unit-tested), DOM wiring below. Port of the boceto's behaviour.
 */

/** Smooth 0→1 ramp between `a` and `b`. */
export const smoothstep = (a: number, b: number, x: number): number => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export interface SlideState {
  /** Opacity of the frame (screenshot window). */
  visibility: number;
  frameY: number;
  frameRotate: number;
  frameScale: number;
  infoOpacity: number;
  infoY: number;
  /** 0→1: how far the long screenshot has been panned. */
  pan: number;
}

/** Local progress of slide `i`: 0 when its window starts, 1 when it ends. */
export const slideLocal = (p: number, i: number, n: number): number => p * n - i;

/** Everything a slide needs to render at overall progress `p` (0..1) with `n` slides. */
export const slideState = (p: number, i: number, n: number): SlideState => {
  const s = slideLocal(p, i, n);
  const first = i === 0;
  const last = i === n - 1;
  const ein = first ? 1 : smoothstep(-0.14, 0, s);
  const eout = last ? 0 : smoothstep(0.78, 0.92, s);
  const tin = first ? 1 : smoothstep(-0.08, 0.05, s);
  const tout = last ? 0 : smoothstep(0.72, 0.85, s);
  return {
    visibility: ein * (1 - eout),
    frameY: (1 - ein) * 90 - eout * 60,
    frameRotate: (1 - ein) * 7,
    frameScale: (0.93 + 0.07 * ein) * (1 - 0.05 * eout),
    infoOpacity: tin * (1 - tout),
    infoY: (1 - tin) * 30 - tout * 30,
    pan: smoothstep(0.08, last ? 0.93 : 0.78, s),
  };
};

/** How open the laptop lid is (0 closed, 1 open): it opens while the stage scrolls into view, before it gets pinned. */
export const lidOpen = (blockTop: number, viewportHeight: number): number =>
  smoothstep(0.78 * viewportHeight, 0.06 * viewportHeight, blockTop);

/**
 * Lid openness (0 closed, 1 open) while slide `i` is on stage, from its local progress `s`.
 * The lid rises right when the slide starts (the first one rises as the stage scrolls in: `entry`), stays open and
 * closes before the slide ends, so every project gets its own open -> close cycle. The last project stays open so the
 * laptop leaves the page open (a closed laptop left hanging while the stage unpins looks broken).
 */
export const lidPhase = (s: number, first: boolean, entry: number, last = false): number =>
  (first ? entry : smoothstep(-0.02, 0.22, s)) * (last ? 1 : 1 - smoothstep(0.74, 0.98, s));

/** Openness of the one laptop at overall progress `p`: the slides' open windows never overlap, so the max is the answer. */
export const lidAt = (p: number, n: number, entry: number): number => {
  let open = 0;
  for (let i = 0; i < n; i++) open = Math.max(open, lidPhase(slideLocal(p, i, n), i === 0, entry, i === n - 1));
  return open;
};

/** Index of the most visible slide at progress `p` (the first wins ties). */
export const activeSlide = (p: number, n: number): number => {
  let best = 0;
  let bestVisibility = -1;
  for (let i = 0; i < n; i++) {
    const v = slideState(p, i, n).visibility;
    if (v > bestVisibility) {
      bestVisibility = v;
      best = i;
    }
  }
  return best;
};

/** Scroll progress (0..1) of a pinned block, given its top edge and the scrollable distance. */
export const scrollProgress = (blockTop: number, total: number): number =>
  total > 0 ? Math.min(1, Math.max(0, -blockTop / total)) : 0;

/** Overall progress that lands inside slide `i`'s window (used by the dots). */
export const progressForSlide = (i: number, n: number): number => (i + 0.4) / n;

/** Lid fully closed = folded forward onto the deck; the scene tilts this much to look from above when closed. */
const LID_CLOSED_DEG = 90;
const SCENE_TILT_DEG = 44;
/** Even with the lid open the camera sits slightly above, so the keyboard reads as a keyboard (matches the static CSS). */
const OPEN_TILT_DEG = 3.5;

const LIVE_QUERY = '(min-width:901px) and (min-height:560px) and (prefers-reduced-motion: no-preference)';

/** Starts the showcase. Returns a function that removes every listener and restores the static layout. */
export function initShowcase(): () => void {
  const root = document.querySelector<HTMLElement>('[data-pshow]');
  if (!root) return () => {};

  const slides = Array.from(root.querySelectorAll<HTMLElement>('.pslide'));
  const n = slides.length;
  const pick = (cls: string) => slides.map((s) => s.querySelector<HTMLElement>(cls));
  const lids = pick('.lap__lid');
  const scenes = pick('.lap__scene');
  const infos = pick('.pslide__info');
  const views = pick('.pslide__view');
  const imgs = pick('.pslide__img');
  const dots = Array.from(root.querySelectorAll<HTMLElement>('[data-go]'));
  const bar = root.querySelector<HTMLElement>('.pshow__bar i');
  const nav = root.querySelector<HTMLElement>('.pshow__nav');
  const srList = root.querySelector<HTMLElement>('[data-pshow-sr]');
  const barWrap = root.querySelector<HTMLElement>('.pshow__bar');
  const hint = root.querySelector<HTMLElement>('.pshow__hint');
  const mq = matchMedia(LIVE_QUERY);

  let live = false;
  let cur = 0;
  let target = 0;
  let openCur = 0;
  let openTarget = 0;
  let raf = 0;
  let pan: number[] = [];
  let lastBest = -1;
  let liveAbort: AbortController | null = null;

  const measure = () => {
    pan = slides.map((_, i) => Math.max(0, (imgs[i]?.offsetHeight ?? 0) - (views[i]?.clientHeight ?? 0)));
  };
  const progress = () => scrollProgress(root.getBoundingClientRect().top, root.offsetHeight - innerHeight);

  const currentOpen = () => lidOpen(root.getBoundingClientRect().top, innerHeight);

  const render = (p: number, entry: number) => {
    const open = lidAt(p, n, entry);
    const closed = 1 - open;
    for (let i = 0; i < n; i++) {
      const st = slideState(p, i, n);
      const view = views[i];
      const lid = lids[i];
      const info = infos[i];
      const img = imgs[i];
      const slide = slides[i];
      // One laptop on stage: every slide's lid and scene move together, so each screen rides the same lid.
      // The screen lights up while the lid opens and goes dark as it closes; the scene tilts so the cover shows.
      if (view) view.style.opacity = (st.visibility * smoothstep(0.35, 0.85, open)).toFixed(3);
      if (lid) lid.style.transform = `rotateX(${(-closed * LID_CLOSED_DEG).toFixed(2)}deg)`;
      if (scenes[i]) scenes[i]!.style.transform = `translateY(${(-closed * 38).toFixed(1)}%) scale(${(1 - 0.25 * closed).toFixed(3)}) rotateX(${(-(OPEN_TILT_DEG + closed * (SCENE_TILT_DEG - OPEN_TILT_DEG))).toFixed(2)}deg)`;
      if (info) {
        info.style.opacity = st.infoOpacity.toFixed(3);
        info.style.transform = `translate3d(0,${st.infoY.toFixed(1)}px,0)`;
      }
      if (img) img.style.transform = `translate3d(0,${(-(pan[i] ?? 0) * smoothstep(i === 0 ? 0.1 : 0.2, 0.74, slideLocal(p, i, n))).toFixed(1)}px,0)`;
      if (slide) slide.style.visibility = st.visibility > 0.02 ? 'visible' : 'hidden';
    }
    const best = activeSlide(p, n);
    if (best !== lastBest) {
      lastBest = best;
      slides.forEach((s, i) => s.toggleAttribute('inert', i !== best));
      dots.forEach((d, i) => d.setAttribute('aria-current', String(i === best)));
    }
    if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
    // The progress bar and the dots fade out as the stage is about to unpin, so no full-width line is left behind.
    const endFade = (1 - smoothstep(0.95, 1, p)).toFixed(3);
    if (barWrap) barWrap.style.opacity = endFade;
    if (nav) nav.style.opacity = endFade;
    if (hint) hint.style.opacity = p < 0.03 ? '1' : '0';
  };

  const tick = () => {
    raf = 0;
    const d = target - cur;
    if (Math.abs(d) < 0.0003) cur = target;
    else cur += d * 0.11;
    const od = openTarget - openCur;
    if (Math.abs(od) < 0.001) openCur = openTarget;
    else openCur += od * 0.14;
    render(cur, openCur);
    if (cur !== target || openCur !== openTarget) raf = requestAnimationFrame(tick);
  };
  const kick = () => {
    target = progress();
    openTarget = currentOpen();
    if (!raf) raf = requestAnimationFrame(tick);
  };
  const remeasure = () => {
    measure();
    kick();
  };

  const setLive = (on: boolean) => {
    if (on === live) return;
    live = on;
    root.classList.toggle('is-live', on);
    if (srList) srList.hidden = !on; // the full list is only needed while all but one slide are inert
    if (on) {
      liveAbort = new AbortController();
      const { signal } = liveAbort;
      measure();
      lastBest = -1;
      cur = target = progress();
      openCur = openTarget = currentOpen();
      render(cur, openCur);
      addEventListener('scroll', kick, { passive: true, signal });
      addEventListener('resize', remeasure, { signal });
      // Images load lazily: the pan distance is only known once they are decoded.
      imgs.forEach((im) => im?.addEventListener('load', remeasure, { signal }));
      dots.forEach((d, i) =>
        d.addEventListener(
          'click',
          () => {
            const total = root.offsetHeight - innerHeight;
            const y = root.getBoundingClientRect().top + scrollY + progressForSlide(i, n) * total;
            scrollTo({ top: y, behavior: 'smooth' });
          },
          { signal },
        ),
      );
    } else {
      liveAbort?.abort();
      liveAbort = null;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      slides.forEach((s, i) => {
        s.removeAttribute('inert');
        s.style.visibility = '';
        views[i]?.removeAttribute('style');
        lids[i]?.removeAttribute('style');
        scenes[i]?.removeAttribute('style');
        infos[i]?.removeAttribute('style');
        imgs[i]?.removeAttribute('style');
      });
      dots.forEach((d, i) => d.setAttribute('aria-current', String(i === 0)));
      bar?.removeAttribute('style');
      barWrap?.removeAttribute('style');
      nav?.removeAttribute('style');
      hint?.removeAttribute('style');
    }
  };

  const onChange = () => setLive(mq.matches);
  mq.addEventListener('change', onChange);
  setLive(mq.matches);

  return () => {
    mq.removeEventListener('change', onChange);
    setLive(false);
  };
}
