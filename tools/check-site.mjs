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

  // Enforce strict CSP compatibility across all HTML sources (no inline executable JS or inline event handlers)
  for (const scriptMatch of contents.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = scriptMatch[1] || '';
    const hasSrc = /\bsrc\s*=/.test(attrs);
    const isJsonLd = /\btype\s*=\s*["']application\/ld\+json["']/i.test(attrs);
    if (!hasSrc && !isJsonLd) {
      errors.push(`${sourceFile}: inline <script> found (blocked by script-src 'self' CSP)`);
    }
  }

  const inlineHandlers = contents.match(/<[^>]+\son[a-z]+\s*=/gi);
  if (inlineHandlers && inlineHandlers.length > 0) {
    errors.push(`${sourceFile}: ${inlineHandlers.length} inline on* event attribute(s) found (blocked by script-src-attr 'none' CSP)`);
  }
}

// Verify built HTML files in dist/ are also CSP-compliant
for (const builtHtml of ['index.html', 'story.html', 'programs.html', 'press.html', 'contact.html', 'donate.html', '404.html']) {
  const builtPath = path.join(root, 'dist', builtHtml);
  if (!fs.existsSync(builtPath)) {
    errors.push(`dist/${builtHtml}: missing built HTML output`);
    continue;
  }
  const builtContents = fs.readFileSync(builtPath, 'utf8');
  for (const scriptMatch of builtContents.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = scriptMatch[1] || '';
    const hasSrc = /\bsrc\s*=/.test(attrs);
    const isJsonLd = /\btype\s*=\s*["']application\/ld\+json["']/i.test(attrs);
    if (!hasSrc && !isJsonLd) {
      errors.push(`dist/${builtHtml}: inline <script> found (blocked by script-src 'self' CSP)`);
    }
  }
  const builtHandlers = builtContents.match(/<[^>]+\son[a-z]+\s*=/gi);
  if (builtHandlers && builtHandlers.length > 0) {
    errors.push(`dist/${builtHtml}: ${builtHandlers.length} inline on* handler(s) found`);
  }
}

// Verify vercel.json security configuration (HSTS, global strict CSP, HTTPS redirect rule)
const rootHeaderRule = (vercelConfig.headers || []).find(h => h.source === '/(.*)');
const rootHeadersMap = Object.fromEntries((rootHeaderRule?.headers || []).map(h => [h.key, h.value]));
if (!rootHeadersMap['Strict-Transport-Security']) {
  errors.push('vercel.json: missing Strict-Transport-Security header on /(.*)');
}
const globalCsp = rootHeadersMap['Content-Security-Policy'] || '';
for (const directive of ["script-src 'self'", "script-src-attr 'none'", 'upgrade-insecure-requests']) {
  if (!globalCsp.includes(directive)) {
    errors.push(`vercel.json: global Content-Security-Policy missing "${directive}"`);
  }
}
const hasHttpsRedirect = (vercelConfig.redirects || []).some(
  r => (r.has || []).some(cond => cond.key === 'x-forwarded-proto' && cond.value === 'http')
    && typeof r.destination === 'string'
    && r.destination.startsWith('https://'),
);
if (!hasHttpsRedirect) {
  errors.push('vercel.json: missing HTTP->HTTPS redirect rule');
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
