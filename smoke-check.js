const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = __dirname;
const sharedFiles = new Set(['shared.css', 'shared-icons.js', 'shared-room.js', 'shared-ui.js', 'shared-test-data.js']);
const versions = new Map();
const errors = [];
const htmlFiles = [];

function findHtml(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) findHtml(file);
    else if (entry.isFile() && /\.html$/i.test(entry.name)) htmlFiles.push(file);
  }
}

function decodeEntities(value) {
  return value.replace(/&(?:amp|#(\d+)|#x([0-9a-f]+));/gi, (entity, decimal, hex) => {
    if (!decimal && !hex) return '&';
    const code = parseInt(decimal || hex, decimal ? 10 : 16);
    return code <= 0x10ffff ? String.fromCodePoint(code) : entity;
  });
}

function checkReference(page, reference) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(reference)) return;
  const pageName = path.relative(root, page);
  try {
    const base = new URL(`https://smoke.invalid/${pageName.split(path.sep).map(encodeURIComponent).join('/')}`);
    const url = new URL(reference, base);
    const asset = path.resolve(root, `.${decodeURIComponent(url.pathname)}`);
    const name = path.relative(root, asset);
    if (name.startsWith(`..${path.sep}`) || name === '..' || !fs.existsSync(asset) || !fs.statSync(asset).isFile()) {
      errors.push(`${pageName}: missing local asset "${reference}"`);
      return;
    }

    if (sharedFiles.has(path.basename(asset))) {
      if (!url.searchParams.get('v')) errors.push(`${pageName}: shared asset "${reference}" needs a non-empty ?v= token`);
      const previous = versions.get(asset);
      if (previous && previous.query !== url.search) {
        errors.push(`${pageName}: inconsistent query for ${name}: "${url.search}" (expected "${previous.query}" from ${previous.page})`);
      } else if (!previous) {
        versions.set(asset, { query: url.search, page: pageName });
      }
    }
  } catch (error) {
    errors.push(`${pageName}: invalid local asset "${reference}": ${error.message}`);
  }
}

findHtml(root);
if (!htmlFiles.length) errors.push('No HTML pages found');

for (const page of htmlFiles.sort()) {
  const html = fs.readFileSync(page, 'utf8');
  const tags = /<!--[\s\S]*?(?:-->|$)|<script\b(?:[^>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/script\s*>|<style\b(?:[^>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/style\s*>|<(?:[^>"']|"[^"]*"|'[^']*')*>/gi;
  for (const match of html.matchAll(tags)) {
    const tag = match[0];
    const opening = /^<(script|link)\b((?:[^>"']|"[^"]*"|'[^']*')*)>/i.exec(tag);
    if (!opening) continue;
    const attributeName = opening[1].toLowerCase() === 'script' ? 'src' : 'href';
    const attributes = opening[2].matchAll(/([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g);
    for (const attribute of attributes) {
      if (attribute[1].toLowerCase() === attributeName && (attribute[2] !== undefined || attribute[3] !== undefined || attribute[4] !== undefined)) {
        checkReference(page, decodeEntities(attribute[2] ?? attribute[3] ?? attribute[4]));
        break;
      }
    }
  }
}

for (const file of ['shared-icons.js', 'shared-room.js', 'shared-ui.js', 'shared-test-data.js']) {
  const result = spawnSync(process.execPath, ['--check', path.join(root, file)], { encoding: 'utf8' });
  if (result.status !== 0) errors.push(`${file}: syntax check failed\n${result.stderr || result.error?.message || ''}`);
}

if (errors.length) {
  console.error(`Smoke check failed:\n${errors.map(error => `- ${error}`).join('\n')}`);
  process.exitCode = 1;
} else {
  console.log(`Smoke check passed: ${htmlFiles.length} HTML pages and 4 shared JavaScript files.`);
}
