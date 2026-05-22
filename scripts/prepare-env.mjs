import { writeFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import { getBuildPassword, isValidPassword } from './lib/password.mjs';

const root = resolve(import.meta.dirname, '..');
const envPath = resolve(root, '.env');
const password = getBuildPassword(root);

// On Netlify: write .env from dashboard variable so Vite + post-build both see it
if (isValidPassword(password) && !existsSync(envPath)) {
  writeFileSync(envPath, `VITE_SITE_PASSWORD=${password}\n`, 'utf8');
  console.log('✓ Created .env from Netlify environment variable for this build\n');
}
