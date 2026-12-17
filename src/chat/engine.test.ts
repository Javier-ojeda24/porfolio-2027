import { describe, expect, it } from 'vitest';
import { KB, KB_FALLBACK, KB_GREETING } from './kb.es';
import { KB_EN, KB_FALLBACK_EN, KB_GREETING_EN } from './kb.en';
import { answerFor, entryFor, fallback, findEntry, greeting, isKbId, labelFor, normalize } from './engine';
import { chatUi } from './strings';
import { KB_IDS } from './types';

const EXPECTED_IDS = [
  'perfil', 'fortalezas', 'logros', 'vogue', 'misconsultas', 'magneto', 'cafe', 'backend', 'stack', 'estado', 'calidad', 'ia',
  'educacion', 'contacto', 'fuera', 'experiencia', 'fiserv', 'roots', 'tsg', 'fintech', 'ecommerce', 'rendimiento', 'paneles',
  'redsocial', 'mobile', 'busca', 'idiomas', 'metodologia', 'henry',
];

// Ported from reference/boceto-src/test-kb.mjs
const cases: ReadonlyArray<readonly [string, string | null]> = [
  ['quien es javier', 'perfil'], ['contame sobre él', 'perfil'], ['que hace en fiserv?', 'fiserv'], ['trabaja actualmente donde', 'fiserv'],
  ['experiencia con react native', 'mobile'], ['sabe typescript?', 'stack'], ['cómo mejoró las ventas del ecommerce', 'ecommerce'],
  ['usa IA?', 'ia'], ['cuál es su mail', 'contacto'], ['cuanto cobra / sueldo', 'busca'], ['habla inglés', 'idiomas'],
  ['hizo paneles admin con tablas', 'paneles'], ['por qué contratarlo', 'fortalezas'], ['que estudio', 'educacion'],
  ['rendimiento y seo', 'rendimiento'], ['red social con chat', 'redsocial'], ['migración de escritorio', 'tsg'], ['fintech tarjetas', 'fintech'],
  ['usa redux o zustand', 'estado'], ['hace tests con jest', 'calidad'], ['recetas de cocina', null], ['hola', null],
  ['cuéntame su experiencia', 'experiencia'], ['que experiencia tiene en mobile', 'mobile'], ['que hace javier', 'perfil'], ['en que trabaja', 'fiserv'],
  // English
  ['who is javier', 'perfil'], ['what does he do at fiserv', 'fiserv'], ['why should we hire him', 'fortalezas'],
  ['how did he increase online sales', 'ecommerce'], ['does he know react native', 'mobile'], ["what's his tech stack", 'stack'],
  ['does he use ai tools', 'ia'], ['how can I contact him', 'contacto'], ['salary expectations', 'busca'], ['what are his achievements', 'logros'],
  ['tell me about his education', 'educacion'], ['experience in fintech', 'fintech'], ['does he have mobile experience', 'mobile'],
  ['where has he worked', 'experiencia'], ['did he build a social network', 'redsocial'], ['admin dashboards', 'paneles'],
  ['how does he improve performance', 'rendimiento'], ['what did he do at TSG', 'tsg'], ['how does he test his code', 'calidad'],
  ['redux or zustand state management', 'estado'], ['cooking recipes', null],
  // portfolio facts (backend + real projects)
  ['que sabe de backend', 'backend'], ['usa nestjs y postgresql', 'backend'], ['sabe docker', 'backend'], ['cuentame de vogue', 'vogue'],
  ['que es mis consultas', 'misconsultas'], ['magneto hr', 'magneto'], ['hizo una red social profesional para buscar empleo', 'magneto'],
  ['does he know node and databases', 'backend'], ['what is vogue el salvador', 'vogue'], ['what is magneto hr', 'magneto'], ['tell me about mis consultas', 'misconsultas'],
  ['is he full stack', 'backend'], ['tiene github', 'contacto'], ['tiene proyectos de mobile', 'mobile'], ['does he have mobile projects', 'mobile'], ['que proyectos hizo', 'logros'], ['que es cafe ritual', 'cafe'], ['cuentame de la cafeteria', 'cafe'], ['what is cafe ritual', 'cafe'], ['does he have a table booking project', 'cafe'], ['descargar cv', 'contacto'], ['download resume', 'contacto'], ['dame un resumen', 'perfil'], ['does he have a github profile', 'contacto'], ['sus repositorios', 'contacto'], ['quien es el cliente de vogue', 'vogue'], ['que hizo con websockets', 'redsocial'], ['chatbot con ia en fiserv', 'ia'],
  // answers confirmed by Javier
  ['que busca, esta abierto a ofertas', 'busca'], ['trabaja remoto o presencial', 'busca'], ['is he open to remote or hybrid work', 'busca'],
  ['que nivel de ingles tiene', 'idiomas'], ['what is his english level', 'idiomas'], ['usa scrum', 'metodologia'], ['does he use agile methodologies', 'metodologia'],
  ['como usa el orquestador con agentes', 'metodologia'], ['cuantos años de experiencia tiene', 'experiencia'], ['how many years of experience does he have', 'experiencia'], ['tiene hobbies', 'fuera'], ['does he have hobbies', 'fuera'],
  // AI integration skills, from his LinkedIn
  ['sabe function calling', 'ia'], ['usa structured outputs', 'ia'], ['streaming de respuestas de IA', 'ia'],
  ['does he know function calling', 'ia'], ['structured outputs with llms', 'ia'], ['does he do response streaming', 'ia'],
  // first experience (Henry), from his LinkedIn
  ['que hizo en henry', 'henry'], ['cuentame de not-waste', 'henry'], ['como empezo su carrera', 'henry'], ['cual fue su primer trabajo', 'henry'],
  ['what did he do at henry', 'henry'], ['what is the countries app', 'henry'], ['how did his career start', 'henry'], ['what was his first job', 'henry'],
];

describe('findEntry (keyword matching, Spanish and English)', () => {
  it.each(cases)('%j -> %s', (question, expected) => {
    expect(findEntry(question)?.id ?? null).toBe(expected);
  });

  it('ports every case of the boceto test (75+)', () => {
    expect(cases.length).toBeGreaterThanOrEqual(75);
  });

  it('matches short keywords (<4 chars) as whole words only', () => {
    expect(findEntry('usa ia')?.id).toBe('ia');
    expect(findEntry('radiador viaje')).toBeNull();
  });

  it('returns null for an empty or symbol-only question', () => {
    expect(findEntry('')).toBeNull();
    expect(findEntry('¿¿??!!')).toBeNull();
  });
});

describe('normalize', () => {
  it('lowercases, strips accents and punctuation, collapses spaces', () => {
    expect(normalize('  ¿Cómo   MEJORÓ las ventas?  ')).toBe('como mejoro las ventas');
    expect(normalize("what's his tech stack")).toBe('what s his tech stack');
  });
});

describe('entryFor / greeting / fallback / answerFor', () => {
  it('returns the Spanish view with the Spanish label and keeps follow ids', () => {
    const v = entryFor('perfil', 'es');
    expect(v.label).toBe('¿Quién es Javier y qué hace?');
    expect(v.html).toMatch(/años de experiencia/);
    expect(v.follow).toEqual(['logros', 'backend', 'experiencia']);
  });

  it('returns the English view (answer in English, same follow ids)', () => {
    const v = entryFor('perfil', 'en');
    expect(v.label).toBe('Who is Javier and what does he do?');
    expect(v.html).toMatch(/years of experience/);
    expect(v.html).not.toMatch(/años de experiencia/);
    expect(v.follow).toEqual(entryFor('perfil', 'es').follow);
  });

  it('labelFor is localized', () => {
    expect(labelFor('fortalezas', 'es')).toBe('¿Por qué contratarlo?');
    expect(labelFor('fortalezas', 'en')).toBe('Why hire him?');
  });

  it('greeting and fallback are localized and have no label/src', () => {
    expect(greeting('es').html).toMatch(/Hola, soy el asistente/);
    expect(greeting('en').html).toMatch(/Hi, I'm the profile assistant/);
    expect(fallback('es').html).toMatch(/Todavía no tengo una respuesta/);
    expect(fallback('es').html).toMatch(/seguimos trabajando/);
    expect(fallback('en').html).toMatch(/don't have an answer for that yet/);
    expect(fallback('en').html).toMatch(/still working/);
    expect(greeting('en').src).toBe('');
    expect(fallback('en').follow).toEqual(KB_FALLBACK.follow);
    expect(greeting('es').follow).toEqual(KB_GREETING.follow);
  });

  it('answerFor: id wins, else keyword match, else fallback; works in both languages', () => {
    expect(answerFor('cualquier cosa', 'es', 'cafe').id).toBe('cafe');
    expect(answerFor('who is javier', 'en').id).toBe('perfil');
    expect(answerFor('quien es javier', 'en').html).toMatch(/years of experience/);
    expect(answerFor('cooking recipes', 'en').id).toBe('fallback');
    expect(answerFor('recetas de cocina', 'es').id).toBe('fallback');
  });

  it('flow strings per language (bot name, source prefix, follow title)', () => {
    expect(chatUi.bot.es).toBe('Perfil de Javier');
    expect(chatUi.srcPrefix.es).toBe('Fuente: ');
    expect(chatUi.bot.en).toBe("Javier's profile");
    expect(chatUi.srcPrefix.en).toBe('Source: ');
    expect(chatUi.follow.en).toBe('Keep asking');
    expect(chatUi.user.es).toBe('Vos');
    expect(chatUi.user.en).toBe('You');
  });

  it('isKbId accepts only known ids', () => {
    expect(isKbId('perfil')).toBe(true);
    expect(isKbId('greeting')).toBe(false);
    expect(isKbId('nope')).toBe(false);
    expect(isKbId(undefined)).toBe(false);
  });
});

describe('knowledge base integrity', () => {
  const ids = new Set<string>(KB.map((e) => e.id));

  it('has exactly the contract ids, unique', () => {
    expect(KB.map((e) => e.id).sort()).toEqual([...EXPECTED_IDS].sort());
    expect(ids.size).toBe(KB.length);
    expect([...KB_IDS].sort()).toEqual([...EXPECTED_IDS].sort());
    expect(KB.length).toBeGreaterThanOrEqual(24);
  });

  it('every follow id exists (entries, greeting, fallback)', () => {
    for (const e of KB) for (const f of e.follow) expect(ids.has(f), `${e.id} -> ${f}`).toBe(true);
    for (const f of [...KB_GREETING.follow, ...KB_FALLBACK.follow]) expect(ids.has(f), f).toBe(true);
  });

  it('every keyword is normalized (Spanish and English)', () => {
    for (const e of KB) {
      for (const k of e.kw) expect(k, `ES ${e.id}`).toBe(normalize(k));
      for (const k of KB_EN[e.id].kw) expect(k, `EN ${e.id}`).toBe(normalize(k));
    }
  });

  it('every Spanish entry has an English counterpart, and vice versa', () => {
    for (const e of KB) {
      const en = KB_EN[e.id];
      expect(en, `missing EN ${e.id}`).toBeDefined();
      for (const f of ['label', 'html', 'src'] as const) expect(en[f].length, `EN ${e.id}.${f}`).toBeGreaterThan(5);
      expect(e.label.length).toBeGreaterThan(5);
      expect(e.html.length).toBeGreaterThan(5);
    }
    for (const k of Object.keys(KB_EN)) expect(ids.has(k), `EN without ES: ${k}`).toBe(true);
  });

  it('no HTML answer contains an external script, inline handler or javascript: URL', () => {
    const all = [
      ...KB.map((e) => e.html),
      ...Object.values(KB_EN).map((e) => e.html),
      KB_GREETING.html, KB_FALLBACK.html, KB_GREETING_EN.html, KB_FALLBACK_EN.html,
    ];
    for (const h of all) {
      expect(h).not.toMatch(/<script/i);
      expect(h).not.toMatch(/\son[a-z]+\s*=/i);
      expect(h).not.toMatch(/javascript:/i);
      expect(h).not.toMatch(/<(iframe|object|embed|link)\b/i);
    }
  });

  it('every external link opens with rel="noopener" and the CV link is site-absolute', () => {
    const all = [...KB.map((e) => e.html), ...Object.values(KB_EN).map((e) => e.html)];
    for (const h of all) {
      for (const m of h.matchAll(/<a\b[^>]*>/g)) {
        const tag = m[0];
        if (/target="_blank"/.test(tag)) expect(tag).toMatch(/rel="noopener"/);
        if (/\.pdf/.test(tag)) expect(tag).toMatch(/href="\/Javier-Ojeda-CV-Frontend-Mobile\.pdf"/);
      }
    }
  });
});

describe('specificity and greetings (Judgment Day fixes)', () => {
  it.each([
    ['por qué usa React Native', 'mobile'],
    ['what does he do now', 'fiserv'],
    ['does he build native apps', 'mobile'],
    ['is he a native english speaker', 'idiomas'],
    ['que busca, esta abierto a ofertas', 'busca'],
  ])('%j -> %s', (question, expected) => {
    expect(findEntry(question)?.id).toBe(expected);
  });

  it('answers a bare greeting with the welcome message, not with "no answer yet"', () => {
    for (const q of ['hola', 'Hola!', 'buenas tardes', 'hi', 'Hello there']) {
      expect(answerFor(q, q.startsWith('H') && q.includes('there') ? 'en' : 'es').id).toBe('greeting');
    }
  });

  it('keeps the fallback for unrelated text, even when it starts like a greeting', () => {
    expect(answerFor('hola cual es tu color favorito', 'es').id).toBe('fallback');
  });

  it('answers the Mis Consultas question with a single "visit" paragraph', () => {
    const html = entryFor('misconsultas', 'es').html;
    expect(html.match(/Podés visitarlo en/g)?.length).toBe(1);
  });
});
