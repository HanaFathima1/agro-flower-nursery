const SESSION_KEY = 'paneri-auth-session';
const REMEMBER_KEY = 'paneri-auth-remember';

/** Changes each build — old "remember me" tokens stop working after redeploy */
const BUILD_ID =
  typeof __BUILD_TIME__ !== 'undefined' ? __BUILD_TIME__ : 'dev';

/** Set in .env before build, or Netlify env var VITE_SITE_PASSWORD */
export const SITE_PASSWORD = import.meta.env.VITE_SITE_PASSWORD ?? '';

export function isProtectionEnabled(): boolean {
  return SITE_PASSWORD.length > 0;
}

export function isAuthenticated(): boolean {
  if (!isProtectionEnabled()) return true;
  const token = BUILD_ID;
  return (
    sessionStorage.getItem(SESSION_KEY) === token ||
    localStorage.getItem(REMEMBER_KEY) === token
  );
}

export function unlock(remember: boolean): void {
  const token = BUILD_ID;
  sessionStorage.setItem(SESSION_KEY, token);
  if (remember) {
    localStorage.setItem(REMEMBER_KEY, token);
  }
}

export function logout(): void {
  sessionStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(REMEMBER_KEY);
}

export function checkPassword(input: string): boolean {
  return input === SITE_PASSWORD;
}
