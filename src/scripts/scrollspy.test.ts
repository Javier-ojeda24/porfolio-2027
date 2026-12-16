import { describe, expect, it } from 'vitest';
import { activeId, readingLine } from './scrollspy';
import { showTopAt } from './totop';

const spans = [
  { id: 'hero', top: -900, bottom: 0 },
  { id: 'casos', top: 0, bottom: 800 },
  { id: 'proyectos', top: 800, bottom: 5000 },
];

describe('activeId', () => {
  it('returns the section that contains the reading line', () => {
    expect(activeId(spans, 300)).toBe('casos');
    expect(activeId(spans, 900)).toBe('proyectos');
  });
  it('treats the top edge as inside and the bottom edge as outside', () => {
    expect(activeId(spans, 800)).toBe('proyectos');
    expect(activeId(spans, 0)).toBe('casos');
  });
  it('returns null when no section covers the line', () => {
    expect(activeId(spans, 9000)).toBeNull();
    expect(activeId([], 100)).toBeNull();
  });
  it('prefers the most recently started section when two overlap', () => {
    const overlap = [{ id: 'a', top: 0, bottom: 1000 }, { id: 'b', top: 400, bottom: 900 }];
    expect(activeId(overlap, 500)).toBe('b');
  });
});

describe('readingLine', () => {
  it('sits below the fixed header, inside the viewport', () => {
    const line = readingLine(900, 68);
    expect(line).toBeGreaterThan(68);
    expect(line).toBeLessThan(450);
  });
});

describe('showTopAt', () => {
  it('is hidden at the top and shown once the page is scrolled', () => {
    expect(showTopAt(0, 900)).toBe(false);
    expect(showTopAt(300, 900)).toBe(false);
    expect(showTopAt(600, 900)).toBe(true);
    expect(showTopAt(20000, 900)).toBe(true);
  });
  it('scales with short viewports', () => {
    expect(showTopAt(340, 500)).toBe(true);
  });
});
