import { describe, expect, it } from 'vitest';
import { clamp, countAt, easeOutCubic, repel, staggerDelay, tiltFromPoint } from './math';

describe('easeOutCubic', () => {
  it('maps 0 to 0 and 1 to 1', () => {
    expect(easeOutCubic(0)).toBe(0);
    expect(easeOutCubic(1)).toBe(1);
  });
  it('is ahead of linear and clamps out-of-range input', () => {
    expect(easeOutCubic(0.5)).toBeCloseTo(0.875);
    expect(easeOutCubic(-3)).toBe(0);
    expect(easeOutCubic(9)).toBe(1);
  });
});

describe('repel', () => {
  it('does nothing at or beyond the radius', () => {
    expect(repel(240, 0, 240, 38)).toEqual({ x: 0, y: 0 });
    expect(repel(300, 300, 240, 38)).toEqual({ x: 0, y: 0 });
  });
  it('pushes away from the pointer, along the same direction', () => {
    const v = repel(60, 0, 240, 38);
    expect(v.y).toBeCloseTo(0);
    expect(v.x).toBeGreaterThan(0);
    const n = repel(-60, -60, 240, 38);
    expect(n.x).toBeLessThan(0);
    expect(n.y).toBeLessThan(0);
    expect(n.x).toBeCloseTo(n.y);
  });
  it('is stronger when closer and never exceeds the strength', () => {
    expect(Math.abs(repel(10, 0, 240, 38).x)).toBeGreaterThan(Math.abs(repel(100, 0, 240, 38).x));
    expect(Math.hypot(repel(0.001, 0, 240, 38).x, 0)).toBeLessThanOrEqual(38);
  });
  it('handles the exact pointer position without NaN', () => {
    const v = repel(0, 0, 240, 38);
    expect(Number.isFinite(v.x) && Number.isFinite(v.y)).toBe(true);
  });
});

describe('tiltFromPoint', () => {
  it('is flat with the spotlight centred at the middle', () => {
    const t = tiltFromPoint(150, 100, 100, 50, 100, 100);
    expect(t).toEqual({ mx: 50, my: 50, rx: 0, ry: 0 });
  });
  it('tilts up to the max at the corners (top-left: rx>0, ry<0)', () => {
    const t = tiltFromPoint(100, 50, 100, 50, 100, 100, 7);
    expect(t.rx).toBeCloseTo(3.5);
    expect(t.ry).toBeCloseTo(-3.5);
    expect(t.mx).toBe(0);
    expect(t.my).toBe(0);
  });
  it('clamps points outside the box and survives empty boxes', () => {
    expect(tiltFromPoint(9999, 9999, 0, 0, 100, 100).mx).toBe(100);
    expect(tiltFromPoint(5, 5, 0, 0, 0, 0)).toEqual({ mx: 50, my: 50, rx: 0, ry: 0 });
  });
});

describe('countAt / staggerDelay / clamp', () => {
  it('counts from 0 to the target', () => {
    expect(countAt(150, 0, 1300)).toBe(0);
    expect(countAt(150, 1300, 1300)).toBe(150);
    expect(countAt(150, 5000, 1300)).toBe(150);
    expect(countAt(150, 650, 1300)).toBe(131);
  });
  it('staggers siblings and caps at index 5', () => {
    expect(staggerDelay(0)).toBe(0);
    expect(staggerDelay(2)).toBe(180);
    expect(staggerDelay(5)).toBe(450);
    expect(staggerDelay(12)).toBe(450);
    expect(staggerDelay(-1)).toBe(0);
  });
  it('clamps', () => {
    expect(clamp(5, 0, 3)).toBe(3);
    expect(clamp(-1, 0, 3)).toBe(0);
  });
});
