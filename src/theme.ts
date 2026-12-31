import type { RunUITheme } from './tokens';
import { themeCookieName, themeStorageKey } from './tokens';

/** Mirrors run-ui.js getTheme(): rui_theme cookie > localStorage > prefers-color-scheme. */
export function getTheme(): RunUITheme {
  try {
    const m = document.cookie.match(new RegExp(`(?:^|;\\s*)${themeCookieName}=(dark|light)(?:;|$)`));
    const v = m ? m[1] : localStorage.getItem(themeStorageKey);
    if (v === 'dark' || v === 'light') return v;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch { return 'light'; }
}
export function setTheme(theme: RunUITheme): void {
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.colorScheme = theme;
  try {
    localStorage.setItem(themeStorageKey, theme);
    document.cookie = `${themeCookieName}=${theme}; path=/; domain=.rohan.run.place; max-age=31536000; SameSite=Lax`;
  } catch { /* storage unavailable */ }
}
export function toggleTheme(): RunUITheme {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  setTheme(next);
  return next;
}
