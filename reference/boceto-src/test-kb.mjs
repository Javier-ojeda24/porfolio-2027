// Dev test for the knowledge base + chat engine. Usage: node _src/test-kb.mjs  (from design/portfolio-javier/)
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const rd = (f) => fs.readFileSync(path.join(dir, f), 'utf8');
const code = rd('knowledge-base.js') + '\n' + rd('knowledge-base.en.js') + '\n' + rd('chat-engine.js');

// --- minimal fake DOM -------------------------------------------------------
const mkNode = (tag) => ({
  tag, className: '', _h: '', get innerHTML() { return this._h; }, set innerHTML(v) { this._h = v; if (v === '') this.children.length = 0; }, offsetTop: 0, children: [], _l: {},
  appendChild(n) { this.children.push(n); return n; },
  replaceChild(n, o) { this.children[this.children.indexOf(o)] = n; return n; },
  addEventListener(t, f) { this._l[t] = f; },
  querySelector(sel) { return sel === '.msg--user' ? this.children.find((c) => /msg--user/.test(c.className)) || null : null; },
  scrollTo() {}, focus() {}, setAttribute() {}, removeAttribute() {}, dispatchEvent() {}, contains() { return true; }, value: '', textContent: ''
});
const log = mkNode('log'), form = mkNode('form'), input = mkNode('input'), hint = mkNode('p'), reset = mkNode('button');
const root = mkNode('root');
root.querySelector = (sel) => ({ '[data-chat-log]': log, '[data-chat-form]': form, '[data-chat-input]': input, '[data-chat-hint]': hint, '[data-chat-reset]': reset }[sel] || null);

const ctx = {
  console, setTimeout: (f) => f(), CustomEvent: class {},
  document: { createElement: mkNode },
  window: null
};
ctx.window = ctx;
ctx.matchMedia = () => ({ matches: false });
vm.createContext(ctx);
vm.runInContext(code, ctx);
const { find, KB, norm } = ctx.ProfileChat;

let bad = 0;
const check = (ok, msg) => { if (!ok) { bad++; console.log('FAIL', msg); } };

// --- keyword matching (ES + EN) --------------------------------------------
const cases = [
  ['quien es javier', 'perfil'], ['contame sobre él', 'perfil'], ['que hace en fiserv?', 'fiserv'], ['trabaja actualmente donde', 'fiserv'],
  ['experiencia con react native', 'mobile'], ['sabe typescript?', 'stack'], ['cómo mejoró las ventas del ecommerce', 'ecommerce'],
  ['usa IA?', 'ia'], ['cuál es su mail', 'contacto'], ['cuanto cobra / sueldo', 'fuera'], ['habla inglés', 'fuera'],
  ['hizo paneles admin con tablas', 'paneles'], ['por qué contratarlo', 'fortalezas'], ['que estudio', 'educacion'],
  ['rendimiento y seo', 'rendimiento'], ['red social con chat', 'redsocial'], ['migración de escritorio', 'tsg'], ['fintech tarjetas', 'fintech'],
  ['usa redux o zustand', 'estado'], ['hace tests con jest', 'calidad'], ['recetas de cocina', null], ['hola', null],
  ['cuéntame su experiencia', 'experiencia'], ['que experiencia tiene en mobile', 'mobile'], ['que hace javier', 'perfil'], ['en que trabaja', 'fiserv'],
  // English
  ['who is javier', 'perfil'], ['what does he do at fiserv', 'fiserv'], ['why should we hire him', 'fortalezas'],
  ['how did he increase online sales', 'ecommerce'], ['does he know react native', 'mobile'], ["what's his tech stack", 'stack'],
  ['does he use ai tools', 'ia'], ['how can I contact him', 'contacto'], ['salary expectations', 'fuera'], ['what are his achievements', 'logros'],
  ['tell me about his education', 'educacion'], ['experience in fintech', 'fintech'], ['does he have mobile experience', 'mobile'],
  ['where has he worked', 'experiencia'], ['did he build a social network', 'redsocial'], ['admin dashboards', 'paneles'],
  ['how does he improve performance', 'rendimiento'], ['what did he do at TSG', 'tsg'], ['how does he test his code', 'calidad'],
  ['redux or zustand state management', 'estado'], ['cooking recipes', null],
  // new: portfolio facts (backend + real projects)
  ['que sabe de backend', 'backend'], ['usa nestjs y postgresql', 'backend'], ['sabe docker', 'backend'], ['cuentame de vogue', 'vogue'],
  ['que es mis consultas', 'misconsultas'], ['magneto hr', 'magneto'], ['hizo una red social profesional para buscar empleo', 'magneto'],
  ['does he know node and databases', 'backend'], ['what is vogue el salvador', 'vogue'], ['what is magneto hr', 'magneto'], ['tell me about mis consultas', 'misconsultas'],
  ['is he full stack', 'backend'], ['tiene github', 'contacto'], ['tiene proyectos de mobile', 'mobile'], ['does he have mobile projects', 'mobile'], ['que proyectos hizo', 'logros'], ['que es cafe ritual', 'cafe'], ['cuentame de la cafeteria', 'cafe'], ['what is cafe ritual', 'cafe'], ['does he have a table booking project', 'cafe'], ['descargar cv', 'contacto'], ['download resume', 'contacto'], ['dame un resumen', 'perfil'], ['does he have a github profile', 'contacto'], ['sus repositorios', 'contacto'], ['quien es el cliente de vogue', 'vogue'], ['que hizo con websockets', 'redsocial'], ['chatbot con ia en fiserv', 'ia']
];
for (const [q, exp] of cases) {
  const r = find(q); const got = r ? r.id : null;
  const ok = got === exp; check(ok, `${JSON.stringify(q)} -> ${got} (expected ${exp})`);
  console.log(ok ? 'OK  ' : 'FAIL', JSON.stringify(q), '->', got);
}

// --- data integrity --------------------------------------------------------
const ids = new Set(KB.map((e) => e.id));
const EN = vm.runInContext('KB_EN', ctx);
for (const e of KB) {
  for (const f of e.follow) check(ids.has(f), `bad follow ${e.id}->${f}`);
  for (const k of e.kw) check(k === norm(k), `ES kw not normalized ${e.id}: ${k}`);
  check(!!EN[e.id], `missing EN entry for ${e.id}`);
  if (EN[e.id]) {
    for (const k of EN[e.id].kw) check(k === norm(k), `EN kw not normalized ${e.id}: ${k}`);
    for (const f of ['label', 'html', 'src']) check(EN[e.id][f] && EN[e.id][f].length > 5, `EN ${e.id}.${f} empty`);
  }
}
for (const k of Object.keys(EN)) check(ids.has(k), `EN entry without ES counterpart: ${k}`);
for (const f of vm.runInContext('KB_GREETING', ctx).follow.concat(vm.runInContext('KB_FALLBACK', ctx).follow)) check(ids.has(f), `bad follow greeting/fallback ${f}`);

// --- engine flow, both languages ------------------------------------------
function run(lang) {
  log.children.length = 0;
  const chat = ctx.initProfileChat(root, { lang });
  const greeting = log.children[0].innerHTML;
  chat.ask('who is javier', 'perfil');
  const botMsgs = log.children.filter((c) => /msg--bot/.test(c.className));
  return { greeting, last: botMsgs[botMsgs.length - 1].innerHTML, user: log.children.find((c) => /msg--user/.test(c.className)).innerHTML };
}
const es = run('es'), en = run('en');
check(/Hola, soy el asistente/.test(es.greeting) && /Perfil de Javier/.test(es.last) && /Fuente en el CV/.test(es.last), 'ES flow strings');
check(/Hi, I'm the profile assistant/.test(en.greeting) && /Javier's profile/.test(en.last) && /Source in the CV/.test(en.last) && /Keep asking/.test(en.last), 'EN flow strings');
check(/years of experience/.test(en.last) && !/años de experiencia/.test(en.last), 'EN answer is English');
// fallback in EN
log.children.length = 0; const chat2 = ctx.initProfileChat(root, { lang: 'en' }); chat2.ask('cooking recipes');
check(/could not find that/.test(log.children[log.children.length - 1].innerHTML), 'EN fallback');
// setLang re-renders greeting before conversation starts, keeps it after
log.children.length = 0; const c3 = ctx.initProfileChat(root, { lang: 'es' }); c3.setLang('en');
check(/Hi, I'm the profile assistant/.test(log.children[0].innerHTML), 'setLang re-renders greeting');
c3.ask('who is javier'); c3.setLang('es'); check(log.children.length === 3, 'setLang keeps conversation once started');
// engine stays backward compatible when KB_EN is absent (artboards 02/03): load engine with KB only
const ctx2 = { console, setTimeout: (f) => f(), CustomEvent: class {}, document: { createElement: mkNode } }; ctx2.window = ctx2; ctx2.matchMedia = () => ({ matches: false });
vm.createContext(ctx2); vm.runInContext(rd('knowledge-base.js') + '\n' + rd('chat-engine.js'), ctx2);
log.children.length = 0; const c4 = ctx2.initProfileChat(root); c4.ask('who is javier', 'perfil'); c4.ask('quien es javier');
check(/Perfil de Javier/.test(log.children[log.children.length - 1].innerHTML), 'ES-only engine works without KB_EN');

console.log('entries', KB.length, 'failures', bad);
process.exit(bad ? 1 : 0);
