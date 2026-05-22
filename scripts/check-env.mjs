import { existsSync, readFileSync } from 'fs';
import { resolve } from 'path';
import {
  getBuildPassword,
  isValidPassword,
  isNetlifyBuild,
  parseEnvFile,
} from './lib/password.mjs';

const root = resolve(import.meta.dirname, '..');
const examplePath = resolve(root, '.env.example');
const isNetlify = isNetlifyBuild();
const fromProcess = process.env.VITE_SITE_PASSWORD?.trim() ?? '';
const password = getBuildPassword(root);
const fromExample = parseEnvFile(examplePath);

if (!isValidPassword(password)) {
  console.error('\n❌ BUILD FAILED — password not set\n');

  if (isNetlify) {
    console.error('   Netlify must provide VITE_SITE_PASSWORD (your .env is not on GitHub).\n');
    console.error('   1. https://app.netlify.com/sites/paneri-munnuthi/configuration/env');
    console.error('   2. Add variable:  Key = VITE_SITE_PASSWORD');
    console.error('      Value = your shop password');
    console.error('   3. Scopes: Production + Deploy previews + Branch deploys');
    console.error('   4. Save → Deploys → Trigger deploy\n');
    if (fromProcess === '' && fromExample && isValidPassword(fromExample)) {
      console.error('   ⚠️  Password is only in .env.example on GitHub — that does NOT work.');
      console.error('       Remove it from .env.example and set it in Netlify UI instead.\n');
    }
  } else {
    console.error('   Create .env with:  VITE_SITE_PASSWORD=your-password');
    console.error('   Then run:  npm run build\n');
  }

  process.exit(1);
}

if (isNetlify && fromProcess) {
  console.log('✓ Password from Netlify environment variable\n');
} else if (existsSync(resolve(root, '.env'))) {
  console.log('✓ Password from .env file\n');
} else {
  console.log('✓ Site password configured for build\n');
}
