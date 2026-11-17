/**
 * Basic, dependency-free regression check for local page and asset links.
 * Run with: npm run check:site
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const sourceFiles = [
  'index.html',
  'story.html',
  'programs.html',
  'press.html',
  'contact.html',
  'donate.html',
  '404.html',
  'partials/navbar.html',
  'partials/footer.html',
];
const vercelConfig = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
const configuredRoutes = new Set([
  ...(vercelConfig.rewrites || []),
  ...(vercelConfig.redirects || []),
].map(route => route.source));
const errors = [];

function isLocalReference(value) {
  return value.startsWith('/')
    && !value.startsWith('//')
    && !value.startsWith('/#');
}

function localTargetExists(reference) {
  const pathname = decodeURIComponent(reference.split(/[?#]/, 1)[0]);
  if (configuredRoutes.has(pathname)) return true;

  const target = pathname.replace(/^\/+/, '');
  return fs.existsSync(path.join(root, target))
    || fs.existsSync(path.join(root, 'public', target));
}

for (const sourceFile of sourceFiles) {
  const contents = fs.readFileSync(path.join(root, sourceFile), 'utf8');
  const references = contents.matchAll(/(?:href|src)="([^"\s]+)"/g);

  for (const match of references) {
    const reference = match[1];
    if (isLocalReference(reference) && !localTargetExists(reference)) {
      errors.push(`${sourceFile}: missing local target ${reference}`);
    }
  }
}

for (const apiFile of ['api/donate.js', 'api/newsletter.js', 'api/health.js']) {
  const endpointPath = path.join(root, apiFile);
  if (!fs.existsSync(endpointPath)) {
    errors.push(`${apiFile}: API endpoint is missing`);
    continue;
  }

  const result = spawnSync(process.execPath, ['--check', endpointPath], { encoding: 'utf8' });
  if (result.status !== 0) {
    errors.push(`${apiFile}: ${result.stderr.trim() || 'syntax check failed'}`);
  }
}

if (errors.length) {
  console.error('Site check failed:\n' + errors.map(error => `- ${error}`).join('\n'));
  process.exit(1);
}

console.log(`Site check passed: ${sourceFiles.length} HTML sources and 3 API endpoints verified.`);
