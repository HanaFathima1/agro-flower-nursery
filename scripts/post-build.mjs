import { writeFileSync, readFileSync, existsSync, readdirSync } from 'fs';
import { resolve } from 'path';
import { getBuildPassword, isValidPassword } from './lib/password.mjs';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');

const password = getBuildPassword(root);
const built = new Date().toISOString();
const protected_ = isValidPassword(password);

let loginInBundle = false;
const jsDir = resolve(dist, 'assets');
if (existsSync(jsDir)) {
  const jsFile = readdirSync(jsDir).find(
    (f) => f.startsWith('index-') && f.endsWith('.js')
  );
  if (jsFile) {
    const content = readFileSync(resolve(jsDir, jsFile), 'utf8');
    loginInBundle = content.includes('Private access');
  }
}

const info = `Paneri Mannuthi — build info
Built: ${built}
Password login: ${loginInBundle && protected_ ? 'YES (enabled)' : 'NO — check Netlify VITE_SITE_PASSWORD'}
Upload: ONLY the "dist" folder to Netlify (do NOT upload .env)
Check live: https://paneri-munnuthi.netlify.app/build-info.txt
`;

writeFileSync(resolve(dist, 'build-info.txt'), info);

console.log('\n========================================');
console.log('  DEPLOY CHECKLIST');
console.log('========================================');
console.log(
  protected_
    ? '  ✓ Password configured for this build'
    : '  ✗ NO password configured (set VITE_SITE_PASSWORD in Netlify)'
);
console.log(
  loginInBundle
    ? '  ✓ Login screen is IN this dist build'
    : '  ✗ Login screen missing — rebuild with Netlify env var'
);
console.log('========================================\n');

// Fail only if login screen is actually missing from the built app
if (!loginInBundle) {
  process.exit(1);
}
