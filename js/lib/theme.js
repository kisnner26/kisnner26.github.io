/** Tema claro (papel) y oscuro (noche). Guarda la preferencia si el navegador lo permite. */
const KEY = 'theme';

export const currentTheme = () => document.documentElement.dataset.theme === 'night' ? 'night' : 'paper';

export function toggleTheme() {
  const next = currentTheme() === 'night' ? 'paper' : 'night';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem(KEY, next); } catch { /* sin almacenamiento */ }
  return next;
}
