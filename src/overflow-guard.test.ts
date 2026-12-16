import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/* A section root with `overflow: hidden` is still a scroll container: scrollIntoView() and focus() can scroll it from the
   inside (after a chat conversation the hero ended up with scrollTop > 0 and its title unreachable by the page scroll).
   `overflow: clip` crops the same way but cannot be scrolled. */
const dirs = ['src/components/sections', 'src/components/projects'];
const files = dirs.flatMap((d) => readdirSync(d).filter((f) => f.endsWith('.astro')).map((f) => join(d, f)));

describe('section roots never use overflow: hidden', () => {
  it.each(files)('%s', (file) => {
    const css = readFileSync(file, 'utf8');
    const offenders = [...css.matchAll(/^\s*(\.(?:hero|cases|contact|exp|projects)\b[^{]*|\.pshow\.is-live \.pshow__pin)\{[^}]*overflow:\s*hidden[^}]*\}/gm)].map((m) => m[1].trim());
    expect(offenders).toEqual([]);
  });
});
