import { describe, expect, it } from 'vitest';
import { offersWhatsapp, whatsappLink, WHATSAPP_NUMBER } from './whatsapp';

describe('whatsappLink', () => {
  it('opens Javier\'s number with the question already written (Spanish)', () => {
    const url = new URL(whatsappLink('cual es su color favorito?', 'es'));
    expect(url.origin + url.pathname).toBe(`https://wa.me/${WHATSAPP_NUMBER}`);
    expect(url.searchParams.get('text')).toBe('Hola Javier, vi tu portfolio y quería preguntarte: cual es su color favorito?');
  });

  it('uses the English greeting for the English page', () => {
    const url = new URL(whatsappLink('what is his favorite color', 'en'));
    expect(url.searchParams.get('text')).toBe('Hi Javier, I saw your portfolio and wanted to ask: what is his favorite color');
  });

  it('encodes special characters and collapses whitespace', () => {
    const link = whatsappLink('  hola &  ¿qué\ntal? #1  ', 'es');
    expect(link).not.toMatch(/[ \n#](?=.*$)/);
    expect(new URL(link).searchParams.get('text')).toBe('Hola Javier, vi tu portfolio y quería preguntarte: hola & ¿qué tal? #1');
  });

  it('truncates very long questions', () => {
    const text = new URL(whatsappLink('a'.repeat(1000), 'es')).searchParams.get('text') ?? '';
    expect(text.length).toBeLessThanOrEqual('Hola Javier, vi tu portfolio y quería preguntarte: '.length + 300);
  });
});

describe('offersWhatsapp', () => {
  it('only offers it when the answer says the information is not loaded', () => {
    expect(offersWhatsapp('fallback')).toBe(true);
    expect(offersWhatsapp('fuera')).toBe(true);
    expect(offersWhatsapp('fiserv')).toBe(false);
    expect(offersWhatsapp('busca')).toBe(false);
  });
});
