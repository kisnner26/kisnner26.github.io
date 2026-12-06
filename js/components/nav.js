import { h } from '../lib/dom.js';
import { toggleTheme, currentTheme } from '../lib/theme.js';
import { lang, ui } from '../lib/i18n.js';

const items = ['inicio', 'proyectos', 'oss', 'writeups', 'experiencia', 'certificados', 'contacto'].map((id) => ({ id, label: () => ui(`nav.${id}`) }));

/** Barra inferior. En pantallas anchas muestra todos los enlaces; en teléfonos queda colapsada
 *  en una pastilla con la sección actual y abre el resto como una hoja hacia arriba. */
export function renderNav({ onLang, signal }) {
  const links = items.map(({ id, label }) =>
    h('a', { class: 'nav-btn', href: `#${id}`, 'data-target': id }, h('span', {}, h('i', { class: 'nav-glyph', 'aria-hidden': 'true' }, '✦ '), label())));

  let themeBtn;
  const themeLabel = h('span', {}, '');
  const setLabel = () => {
    themeLabel.textContent = currentTheme() === 'night' ? ui('common.light') : ui('common.night');
    themeBtn?.setAttribute('aria-label', `${themeLabel.textContent}: ${ui('common.theme')}`);
  };
  themeBtn = h('button', {
    class: 'nav-btn nav-btn--theme', type: 'button',
    onClick: () => { toggleTheme(); setLabel(); },
  }, themeLabel);
  setLabel();

  const current = h('span', { class: 'nav-current' }, items[0].label());

  const langBtn = h('button', {
    class: 'nav-btn nav-btn--lang', type: 'button', 'aria-label': `${lang() === 'es' ? 'EN' : 'ES'}: ${ui('common.language')}`, lang: lang() === 'es' ? 'en' : 'es',
    onClick: () => onLang?.(lang() === 'es' ? 'en' : 'es'),
  }, lang() === 'es' ? 'EN' : 'ES');
  const menuBtn = h('button', {
    class: 'nav-menu', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'nav-links',
  }, h('span', { class: 'nav-menu-glyph', 'aria-hidden': 'true' }, '✦'), current, h('span', { class: 'nav-chevron', 'aria-hidden': 'true' }, '▴'));

  const sheet = h('div', { class: 'nav-links', id: 'nav-links' }, ...links);
  const nav = h('nav', { class: 'nav-bar', 'aria-label': ui('common.sections') }, menuBtn, sheet, langBtn, themeBtn);

  const setOpen = (open) => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  menuBtn.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  sheet.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link || !nav.classList.contains('open')) return;
    setOpen(false);
    const target = document.getElementById(link.dataset.target);
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  });
  document.addEventListener('click', (e) => { if (!nav.contains(e.target)) setOpen(false); }, { signal });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !nav.classList.contains('open')) return;
    setOpen(false);
    if (nav.contains(document.activeElement) || document.activeElement === document.body) menuBtn.focus();
  }, { signal });

  // resalta el enlace de la sección que está en pantalla y lo muestra en la pastilla
  const byId = new Map(links.map((a) => [a.dataset.target, a]));
  const labels = new Map(items.map(({ id, label }) => [id, label()]));
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach((a) => a.classList.remove('active-nav'));
      byId.get(entry.target.id)?.classList.add('active-nav');
      current.textContent = labels.get(entry.target.id) ?? current.textContent;
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  signal.addEventListener('abort', () => io.disconnect(), { once: true });
  queueMicrotask(() => !signal.aborted && items.forEach(({ id }) => { const el = document.getElementById(id); if (el) io.observe(el); }));

  return nav;
}
