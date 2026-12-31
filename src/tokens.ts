import tokensJson from '../tokens.json';

export const tokens = tokensJson;
export type RunUITokens = typeof tokensJson;
export type RunUITheme = 'light' | 'dark';
export const themeStorageKey = tokens.cookie.storageKey;
export const themeCookieName = tokens.cookie.name;
