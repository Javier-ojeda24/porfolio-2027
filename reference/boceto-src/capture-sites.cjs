// Dev helper: full-page screenshots of the live project sites via the Chrome DevTools Protocol (Edge headless).
// Usage (run from design/portfolio-javier): node _src/capture-sites.cjs <vogue|misconsultas|magneto>  -> writes assets/<name>-full.jpg
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const sites = {
  vogue: { url: 'https://vogueelsalvador.com/', maxH: 3200, minH: 1800,
    prep: `(async()=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
      for(let i=0;i<60;i++){ if(!/Cargando/i.test(document.body.innerText)) break; await sleep(1000); }
      await sleep(2500);
      const x=[...document.querySelectorAll('button,div,span,a')].find(e=>/^(x|×|✕)$/i.test((e.textContent||'').trim()) && e.children.length===0);
      if(x) x.click();
      return 'loaded:'+!/Cargando/i.test(document.body.innerText)+' closeBtn:'+!!x })()` },
  cafe: { url: 'https://cafe-ritual.netlify.app/', maxH: 5600, minH: 1800, prep: `(async()=>{await new Promise(r=>setTimeout(r,3500));return 'ok'})()` },
  misconsultas: { url: 'https://misconsultas.com.ar/home', maxH: 2100, minH: 2000, prep: `(async()=>{await new Promise(r=>setTimeout(r,2500));return 'ok'})()` },
  magneto: { url: 'https://magnetohr.com/es/jobseeker', maxH: 3000, minH: 1800,
    prep: `(async()=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms)); await sleep(5000);
      const es=[...document.querySelectorAll('label,div,span')].find(e=>(e.textContent||'').trim()==='Español'); if(es) es.click(); await sleep(400);
      const b=[...document.querySelectorAll('button')].find(x=>/continuar|continue/i.test(x.textContent)); if(b) b.click();
      await sleep(4000); return 'langPicked:'+!!es+' continue:'+!!b })()` }
};
const name = process.argv[2]; const site = sites[name];
if (!site) { console.log('unknown site'); process.exit(1); }
const port = 9333 + Math.floor(Math.random() * 500);
const profile = path.join(os.tmpdir(), 'edge-cdp-' + name);
const proc = cp.spawn(edge, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=' + port, '--user-data-dir=' + profile, '--window-size=1440,900', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  let target = null;
  for (let i = 0; i < 40 && !target; i++) {
    try { const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); target = list.find((t) => t.type === 'page'); } catch (e) {}
    if (!target) await sleep(500);
  }
  if (!target) throw new Error('no devtools target');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let id = 0; const pending = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } };
  const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  const evalJS = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); return r.result && r.result.result ? r.result.result.value : r; };
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: site.url });
  await sleep(4000);
  console.log('prep:', await evalJS(site.prep));
  // scroll through the page so lazy / reveal-on-scroll content renders, then return to top
  await evalJS(`(async()=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const h=document.documentElement.scrollHeight;for(let y=0;y<h;y+=500){window.scrollTo(0,y);await sleep(350)}window.scrollTo(0,0);await sleep(1200);return h})()`);
  if (process.env.DUMP_TEXT) console.log('TEXT>>>', await evalJS('document.body.innerText'), '<<<TEXT');
  const total = await evalJS('Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)');
  const H = Math.max(site.minH, Math.min(site.maxH, total));
  console.log('page height', total, '-> capturing', H);
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 84, captureBeyondViewport: true, clip: { x: 0, y: 0, width: 1440, height: H, scale: 1 } });
  const out = path.join('assets', name + '-full.jpg');
  fs.writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
  console.log('wrote', out, fs.statSync(out).size, 'bytes');
  ws.close();
})().catch((e) => console.log('ERROR', e.message)).finally(() => { try { proc.kill(); } catch (e) {} setTimeout(() => process.exit(0), 300); });
