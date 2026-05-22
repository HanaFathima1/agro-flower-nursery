import { writeFileSync, readFileSync, existsSync, readdirSync } from 'fs';
import { resolve } from 'path';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const envPath = resolve(root, '.env');

function parsePassword(filePath) {
  if (!existsSync(filePath)) return '';
  const content = readFileSync(filePath, 'utf8');
  const match = content.match(/^VITE_SITE_PASSWORD=(.+)$/m);
  return match ? match[1].trim() : '';
}

const password = parsePassword(envPath);
const built = new Date().toISOString();
const protected_ = password.length > 0;

const info = `Paneri Mannuthi — build info
Built: ${built}
Password login: ${protected_ ? 'YES (enabled)' : 'NO (missing .env — fix before upload!)'}
Upload: ONLY the "dist" folder to Netlify (do NOT upload .env)
Check live: open https://paneri-munnuthi.netlify.app/build-info.txt after deploy
`;

writeFileSync(resolve(dist, 'build-info.txt'), info);

let loginInBundle = false;
const jsDir = resolve(dist, 'assets');
if (existsSync(jsDir)) {
  const jsFile = readdirSync(jsDir).find((f) => f.startsWith('index-') && f.endsWith('.js'));
  if (jsFile) {
    const content = readFileSync(resolve(jsDir, jsFile), 'utf8');
    loginInBundle = content.includes('Private access');
  }
}

console.log('\n========================================');
console.log('  DEPLOY CHECKLIST');
console.log('========================================');
console.log(protected_ ? '  ✓ Password is IN this dist build' : '  ✗ NO password in build!');
console.log(loginInBundle ? '  ✓ Login screen is IN this dist build' : '  ✗ Login screen missing!');
console.log('  → Upload ONLY the folder:  dist/');
console.log('  → Do NOT upload .env');
console.log('  → After deploy, open:');
console.log('      https://paneri-munnuthi.netlify.app/build-info.txt');
console.log('  → If login still missing: clear browser cache (DEPLOY.md)');
console.log('========================================\n');

if (!protected_ || !loginInBundle) {
  process.exit(1);
}
