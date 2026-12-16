/** Pure helpers used by the interaction scripts (no DOM access). */

export const clamp = (v: number, min: number, max: number): number => Math.min(max, Math.max(min, v));

/** Ease-out cubic: fast start, slow finish. t is clamped to [0, 1]. */
export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

export interface Vec {
  x: number;
  y: number;
}

/**
 * Push vector for a point at (dx, dy) from the pointer (dx = point - pointer).
 * Zero at or beyond `radius`; grows quadratically towards the pointer, up to `strength` px.
 */
export function repel(dx: number, dy: number, radius: number, strength: number): Vec {
  const d = Math.hypot(dx, dy);
  if (d >= radius) return { x: 0, y: 0 };
  const f = 1 - d / radius;
  const k = (f * f * strength) / (d || 1);
  return { x: dx * k, y: dy * k };
}

export interface Tilt {
  /** Spotlight position, percent of the box. */
  mx: number;
  my: number;
  /** Rotation in degrees. */
  rx: number;
  ry: number;
}

/** Tilt + spotlight for a pointer at (x, y) inside a box (left, top, width, height). */
export function tiltFromPoint(x: number, y: number, left: number, top: number, width: number, height: number, maxDeg = 7): Tilt {
  const u = width > 0 ? clamp((x - left) / width, 0, 1) : 0.5;
  const v = height > 0 ? clamp((y - top) / height, 0, 1) : 0.5;
  return { mx: u * 100, my: v * 100, rx: (0.5 - v) * maxDeg, ry: (u - 0.5) * maxDeg };
}

/** Integer shown by a count-up after `elapsed` ms of `duration`. */
export function countAt(to: number, elapsed: number, duration: number): number {
  return Math.round(to * easeOutCubic(duration > 0 ? elapsed / duration : 1));
}

/** Reveal stagger delay (ms) for the n-th sibling; capped at index 5. */
export const staggerDelay = (index: number, step = 90, maxIndex = 5): number => Math.min(Math.max(index, 0), maxIndex) * step;
