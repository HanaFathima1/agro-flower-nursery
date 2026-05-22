import { existsSync, readFileSync } from 'fs';
import { resolve } from 'path';

const PLACEHOLDER = 'your-secret-password-here';

export function isNetlifyBuild() {
  return Boolean(
    process.env.NETLIFY ||
      process.env.NETLIFY_BUILD_BASE ||
      process.env.CONTEXT
  );
}

export function parseEnvFile(filePath) {
  if (!existsSync(filePath)) return '';
  const content = readFileSync(filePath, 'utf8');
  const match = content.match(/^VITE_SITE_PASSWORD=(.+)$/m);
  if (!match) return '';
  return match[1].trim().replace(/^["']|["']$/g, '');
}

/** Password for this build: Netlify env var first, then local .env only */
export function getBuildPassword(rootDir) {
  const fromProcess = process.env.VITE_SITE_PASSWORD?.trim() ?? '';
  if (fromProcess) return fromProcess;

  const envPath = resolve(rootDir, '.env');
  return parseEnvFile(envPath);
}

export function isValidPassword(password) {
  return password.length > 0 && password !== PLACEHOLDER;
}
