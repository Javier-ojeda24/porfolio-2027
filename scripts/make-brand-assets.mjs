// Generates the brand assets (Open Graph image, favicon.svg, favicon.ico, apple-touch-icon) without extra dependencies.
// It renders small HTML pages with a headless Edge/Chrome over the DevTools protocol.
// Usage: node scripts/make-brand-assets.mjs   (run from the repo root; set CHROME_PATH to override the browser)
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');
const browser =
  process.env.CHROME_PATH ??
  ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find((p) => fs.existsSync(p));
if (!browser) throw new Error('No Edge/Chrome found. Set CHROME_PATH.');

const fontUrl = pathToFileURL(path.join(root, 'node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2')).href;
const font = `@font-face{font-family:'BC';font-weight:800;src:url(${fontUrl}) format('woff2')}`;

/* ------------------------------------------------------------------ brand mark (also the favicon) */
const mark = (size) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">
  <defs>
    <radialGradient id="g" cx="50%" cy="100%" r="80%"><stop offset="0" stop-color="#3df5c0" stop-opacity=".55"/><stop offset="1" stop-color="#3df5c0" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="64" height="64" rx="14" fill="#06080a"/>
  <rect width="64" height="64" rx="14" fill="url(#g)"/>
  <path d="M6 52 Q32 36 58 52" fill="none" stroke="#3df5c0" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M25 14h16v22c0 8-5 12-12 12-6 0-10-3-10-9h8c0 2 1 3 3 3 2 0 3-1 3-4V21h-8z" fill="#f2f5f4"/>
</svg>`;
fs.writeFileSync(path.join(pub, 'favicon.svg'), mark(64) + '\n');

/* ------------------------------------------------------------------ pages to render */
const og = `<!doctype html><meta charset="utf-8"><style>${font}
*{box-sizing:border-box;margin:0}
html,body{width:1200px;height:630px;background:#06080a;overflow:hidden;font-family:system-ui,'Segoe UI',Arial,sans-serif;color:#f2f5f4}
.glow{position:absolute;left:50%;top:478px;width:2600px;height:2600px;transform:translateX(-50%);border-radius:50%;
  background:radial-gradient(900px 200px at 50% 0,rgba(61,245,192,.18),transparent),#06080a;
  box-shadow:0 -2px 0 #b9ffe9,0 -10px 36px -4px rgba(61,245,192,.9),0 -60px 160px -10px rgba(61,245,192,.5)}
.blob{position:absolute;border-radius:50%}
.b1{left:-260px;top:-300px;width:760px;height:760px;background:radial-gradient(circle,rgba(61,245,192,.22),transparent 66%)}
.b2{right:-300px;top:-60px;width:760px;height:760px;background:radial-gradient(circle,rgba(124,92,255,.2),transparent 66%)}
.wrap{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;padding-top:70px}
.eyebrow{font-size:24px;letter-spacing:.2em;text-transform:uppercase;color:#3df5c0;font-weight:700}
h1{font-family:'BC';font-weight:800;text-transform:uppercase;font-size:210px;line-height:.82;letter-spacing:-.005em;text-align:center;margin-top:18px;
  background:linear-gradient(180deg,#fff 36%,rgba(255,255,255,.42));-webkit-background-clip:text;background-clip:text;color:transparent}
.role{font-size:34px;color:rgba(242,245,244,.86);margin-top:30px;font-weight:600}
.url{position:absolute;left:0;right:0;text-align:center;bottom:26px;font-size:24px;color:rgba(242,245,244,.7);letter-spacing:.04em}
</style><body><div class="blob b1"></div><div class="blob b2"></div><div class="glow"></div>
<div class="wrap"><div class="eyebrow">Frontend · Mobile · AI</div><h1>Javier<br>Ojeda</h1><div class="role">AI-powered Frontend Engineer</div></div>
<div class="url">javier-ojeda-frontend.netlify.app</div></body>`;
const icon = (size) => `<!doctype html><meta charset="utf-8"><style>*{margin:0}html,body{width:${size}px;height:${size}px;background:transparent;overflow:hidden}</style><body>${mark(size)}</body>`;

const jobs = [
  { file: 'og-image.jpg', html: og, w: 1200, h: 630, transparent: false, jpeg: true },
  { file: 'apple-touch-icon.png', html: icon(180), w: 180, h: 180, transparent: true },
  { file: '_icon32.png', html: icon(32), w: 32, h: 32, transparent: true },
];

/* ------------------------------------------------------------------ DevTools plumbing */
const port = 9500 + Math.floor(Math.random() * 400);
const proc = spawn(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${path.join(os.tmpdir(), 'brand-assets-' + port)}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  let target;
  for (let i = 0; i < 40 && !target; i++) {
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page'); } catch {}
    if (!target) await sleep(400);
  }
  if (!target) throw new Error('DevTools target not found');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } };
  const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Page.enable');
  for (const j of jobs) {
    const tmp = path.join(os.tmpdir(), 'brand-' + j.file + '.html');
    fs.writeFileSync(tmp, j.html);
    await send('Emulation.setDeviceMetricsOverride', { width: j.w, height: j.h, deviceScaleFactor: 1, mobile: false });
    await send('Emulation.setDefaultBackgroundColorOverride', { color: j.transparent ? { r: 0, g: 0, b: 0, a: 0 } : { r: 6, g: 8, b: 10, a: 1 } });
    await send('Page.navigate', { url: pathToFileURL(tmp).href });
    await sleep(900); // fonts + paint
    const shot = await send('Page.captureScreenshot', j.jpeg ? { format: 'jpeg', quality: 86, fromSurface: true } : { format: 'png', fromSurface: true });
    fs.writeFileSync(path.join(pub, j.file), Buffer.from(shot.result.data, 'base64'));
    console.log('wrote public/' + j.file);
  }
  ws.close();
} finally {
  try { proc.kill(); } catch {}
}

/* favicon.ico = a single 32x32 PNG wrapped in an ICO container */
const png = fs.readFileSync(path.join(pub, '_icon32.png'));
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12); header.writeUInt32LE(png.length, 14); header.writeUInt32LE(22, 18);
fs.writeFileSync(path.join(pub, 'favicon.ico'), Buffer.concat([header, png]));
fs.unlinkSync(path.join(pub, '_icon32.png'));
console.log('wrote public/favicon.ico and favicon.svg');
setTimeout(() => process.exit(0), 200);
