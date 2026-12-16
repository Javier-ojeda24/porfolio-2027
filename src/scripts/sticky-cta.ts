import { sectionIds } from '../lib/l10n';

export function initStickyCta(): (() => void) | void {
  if (typeof document === 'undefined') return;
  const pill = document.querySelector<HTMLElement>('.sticky');
  if (!pill) return;
  const hero = document.getElementById(sectionIds.top);
  const chat = document.getElementById(sectionIds.chat);
  const projects = document.getElementById(sectionIds.projects);
  const contact = document.getElementById(sectionIds.contact);

  let lastY = scrollY;
  let ticking = false;

  const update = (): void => {
    ticking = false;
    const vh = innerHeight;
    const pastHero = hero ? hero.getBoundingClientRect().bottom < 0 : scrollY > vh;
    const on = (el: HTMLElement | null, a: number, b: number): boolean => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.top < vh * a && r.bottom > vh * b;
    };
    const inChat = on(chat, 0.7, 0.3);
    const inProjects = on(projects, 0.6, 0.4);
    const atEnd = !!contact && contact.getBoundingClientRect().top < vh * 0.85;
    pill.hidden = !(pastHero && !inChat && !atEnd && !inProjects);

    const y = scrollY;
    if (y > lastY + 3) {
      pill.classList.add('is-away');
      lastY = y;
    } else if (y < lastY - 3) {
      pill.classList.remove('is-away');
      lastY = y;
    }
  };
  const schedule = (): void => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  update();
  return () => {
    removeEventListener('scroll', schedule);
    removeEventListener('resize', schedule);
  };
}
