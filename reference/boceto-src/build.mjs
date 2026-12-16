// Inlines knowledge-base.js and chat-engine.js into each *.src.html -> ../<name>.html (self-contained artboards).
// Usage: node _src/build.mjs   (from design/portfolio-javier/)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const kb = fs.readFileSync(path.join(dir, 'knowledge-base.js'), 'utf8');
const engine = fs.readFileSync(path.join(dir, 'chat-engine.js'), 'utf8');
const kbEn = fs.readFileSync(path.join(dir, 'knowledge-base.en.js'), 'utf8');

for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.src.html'))) {
  const out = fs.readFileSync(path.join(dir, f), 'utf8')
    .replace('/*__KB__*/', () => kb)
    .replace('/*__KB_EN__*/', () => kbEn)
    .replace('/*__ENGINE__*/', () => engine);
  const target = path.join(dir, '..', f.replace('.src.html', '.html'));
  fs.writeFileSync(target, out);
  console.log('built', path.basename(target), out.length, 'bytes');
}
