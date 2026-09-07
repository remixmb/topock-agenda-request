import { access, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const page = resolve(root, 'index.html');
const html = await readFile(page, 'utf8');
const failures = [];

async function checkLocalReferences(label, path, source) {
  for (const match of source.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const target = match[1];
    if (/^(?:https?:|mailto:|#|data:)/.test(target)) continue;
    const file = target.split(/[?#]/, 1)[0];
    try {
      await access(resolve(dirname(path), file));
    } catch {
      failures.push(`${label}: broken local reference ${target}`);
    }
  }
}

for (const marker of ['<title>', '<main', '<h1', '<footer', 'Privacy:', 'Information checked September 7, 2026', 'does not require the district']) {
  if (!html.includes(marker)) failures.push(`index.html: missing ${marker}`);
}

await checkLocalReferences('index.html', page, html);

const archivePage = resolve(root, 'archive/index-august-21-2024.html');
const archiveHtml = await readFile(archivePage, 'utf8');
await checkLocalReferences('archive/index-august-21-2024.html', archivePage, archiveHtml);

const expectedContact = 'tinabobo@topockschool.com';
if ((html.match(new RegExp(expectedContact, 'g')) ?? []).length < 3) failures.push('index.html: district contact is not wired through display, initial link, and update function');
for (const stale of ['klee@topockschool.com', 'dspiegel@topockschool.com', 'lhewlett@topockschool.com']) {
  if (html.includes(stale)) failures.push(`index.html: stale recipient remains (${stale})`);
}

const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(match => match[1]);
for (const [index, source] of scripts.entries()) {
  try {
    new Function(source);
  } catch (error) {
    failures.push(`index.html: inline script ${index + 1} is invalid: ${error.message}`);
  }
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log('Checked structure, links, freshness, legal boundary, current contact, and inline JavaScript.');
