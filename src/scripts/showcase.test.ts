import { describe, expect, it } from 'vitest';
import { activeSlide, lidAt, lidOpen, lidPhase, progressForSlide, scrollProgress, slideLocal, slideState, smoothstep } from './showcase';

describe('smoothstep', () => {
  it('clamps outside the range', () => {
    expect(smoothstep(0, 1, -5)).toBe(0);
    expect(smoothstep(0, 1, 7)).toBe(1);
  });
  it('is 0.5 at the middle and monotonic', () => {
    expect(smoothstep(2, 4, 3)).toBeCloseTo(0.5, 10);
    expect(smoothstep(0, 1, 0.25)).toBeLessThan(smoothstep(0, 1, 0.75));
  });
  it('supports negative ranges', () => {
    expect(smoothstep(-0.14, 0, -0.14)).toBe(0);
    expect(smoothstep(-0.14, 0, 0)).toBe(1);
  });
});

describe('slideLocal', () => {
  it('is the progress relative to the slide window', () => {
    expect(slideLocal(0.5, 1, 4)).toBeCloseTo(1, 10);
    expect(slideLocal(0, 3, 4)).toBe(-3);
  });
});

describe('slideState', () => {
  const n = 4;
  it('first slide is fully visible at rest', () => {
    const s = slideState(0, 0, n);
    expect(s.visibility).toBe(1);
    expect(s.frameY).toBe(0);
    expect(s.frameRotate).toBe(0);
    expect(s.frameScale).toBe(1);
    expect(s.infoOpacity).toBe(1);
    expect(s.pan).toBe(0);
  });
  it('later slides are hidden before their turn', () => {
    const s = slideState(0, 2, n);
    expect(s.visibility).toBe(0);
    expect(s.infoOpacity).toBe(0);
    expect(s.frameY).toBe(90);
  });
  it('last slide never fades out and finishes its pan', () => {
    const s = slideState(1, 3, n);
    expect(s.visibility).toBe(1);
    expect(s.infoOpacity).toBe(1);
    expect(s.pan).toBe(1);
  });
  it('outgoing slide is nearly gone before the incoming appears (no overlap)', () => {
    for (let i = 0; i < n - 1; i++) {
      for (let k = 0; k <= 200; k++) {
        const p = (i + 0.78 + (k / 200) * 0.22) / n;
        const out = slideState(p, i, n).visibility;
        const inc = slideState(p, i + 1, n).visibility;
        expect(Math.min(out, inc)).toBeLessThan(0.15);
      }
    }
  });
  it('pans the screenshot while the slide is active', () => {
    const pan = slideState(0.5 / n, 0, n).pan;
    expect(pan).toBeGreaterThan(0.3);
    expect(pan).toBeLessThan(1);
  });
});

describe('activeSlide', () => {
  it('returns each slide in order across the whole progress', () => {
    const n = 4;
    expect(activeSlide(0, n)).toBe(0);
    expect(activeSlide(0.3, n)).toBe(1);
    expect(activeSlide(0.55, n)).toBe(2);
    expect(activeSlide(0.8, n)).toBe(3);
    expect(activeSlide(1, n)).toBe(3);
    let prev = 0;
    for (let k = 0; k <= 1000; k++) {
      const a = activeSlide(k / 1000, n);
      expect(a).toBeGreaterThanOrEqual(prev);
      prev = a;
    }
  });
  it('the progress used by the dots activates the matching slide', () => {
    for (let i = 0; i < 4; i++) expect(activeSlide(progressForSlide(i, 4), 4)).toBe(i);
  });
});

describe('scrollProgress', () => {
  it('maps scroll position to 0..1 and clamps', () => {
    expect(scrollProgress(100, 1000)).toBe(0);
    expect(scrollProgress(-500, 1000)).toBe(0.5);
    expect(scrollProgress(-2000, 1000)).toBe(1);
  });
  it('is 0 when there is nothing to scroll', () => {
    expect(scrollProgress(-10, 0)).toBe(0);
    expect(scrollProgress(-10, -4)).toBe(0);
  });
});

describe('lidOpen', () => {
  const vh = 900;
  it('is closed while the stage is still below the fold', () => {
    expect(lidOpen(vh, vh)).toBe(0);
    expect(lidOpen(0.78 * vh, vh)).toBe(0);
  });
  it('is fully open once the stage reaches the top (when it gets pinned)', () => {
    expect(lidOpen(0, vh)).toBe(1);
    expect(lidOpen(-500, vh)).toBe(1);
  });
  it('opens monotonically while scrolling in', () => {
    const a = lidOpen(0.6 * vh, vh);
    const b = lidOpen(0.4 * vh, vh);
    const c = lidOpen(0.2 * vh, vh);
    expect(a).toBeGreaterThan(0);
    expect(b).toBeGreaterThan(a);
    expect(c).toBeGreaterThan(b);
    expect(c).toBeLessThanOrEqual(1);
  });
});

describe('lid cycle per project (lidPhase / lidAt)', () => {
  const n = 4;
  it('every project opens at its start, stays open and (except the last) closes before it ends', () => {
    for (let i = 0; i < n; i++) {
      const at = (s: number) => lidAt((i + s) / n, n, 1);
      expect(at(0.5)).toBe(1);
      expect(at(0.3)).toBe(1);
      if (i < n - 1) expect(at(0.98)).toBeCloseTo(0, 5);
      if (i > 0) expect(at(0)).toBeLessThan(0.1);
    }
  });
  it('the last project keeps the laptop open until the stage is released', () => {
    expect(lidAt(1, n, 1)).toBe(1);
    expect(lidAt(0.99, n, 1)).toBe(1);
  });
  it('the lid is closed on every boundary between two projects', () => {
    for (let i = 1; i < n; i++) expect(lidAt(i / n, n, 1)).toBeLessThan(0.05);
  });
  it('opens again for the next project after closing', () => {
    const mid = lidAt(1 / n + 0.12 / n, n, 1);
    expect(mid).toBeGreaterThan(0.2);
    expect(mid).toBeLessThan(1);
  });
  it('the first project waits for the entry opening before it can be open', () => {
    expect(lidPhase(0.3, true, 0)).toBe(0);
    expect(lidPhase(0.3, true, 1)).toBe(1);
  });
});
