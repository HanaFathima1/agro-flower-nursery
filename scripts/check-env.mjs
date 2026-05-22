import { existsSync, readFileSync } from 'fs';
import { resolve } from 'path';

const root = resolve(import.meta.dirname, '..');
const envPath = resolve(root, '.env');
const examplePath = resolve(root, '.env.example');

function parsePassword(filePath) {
  if (!existsSync(filePath)) return '';
  const content = readFileSync(filePath, 'utf8');
  const match = content.match(/^VITE_SITE_PASSWORD=(.*)$/m);
  if (!match) return '';
  return match[1].trim().replace(/^["']|["']$/g, '');
}

const fromEnv = process.env.VITE_SITE_PASSWORD?.trim() ?? '';
const fromFile = parsePassword(envPath);
const fromExample = parsePassword(examplePath);
const password = fromEnv || fromFile;

if (!password) {
  console.error('\n❌ PASSWORD NOT SET — login screen will NOT appear on Netlify!\n');
  console.error('   You edited .env.example, but Vite only reads a file named .env\n');
  console.error('   Fix (run in project folder):\n');
  console.error('     cp .env.example .env');
  console.error('     # then edit .env and set VITE_SITE_PASSWORD=your-password');
  console.error('     npm run build\n');
  if (fromExample && fromExample !== 'your-secret-password-here') {
    console.error('\n   ⚠️  Password found in .env.example — copy it to .env:\n');
    console.error('     cp .env.example .env\n');
  }
  process.exit(1);
}

if (!fromFile && fromExample) {
  console.warn('\n⚠️  Using password from .env.example — create .env for GitHub/Netlify:\n');
  console.warn('     cp .env.example .env\n');
}

console.log('✓ Site password configured for build\n');
