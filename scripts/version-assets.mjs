// Run `node scripts/version-assets.mjs` before committing CSS or JS changes.
// Run with --check to verify the references without writing anything.
import {createHash} from 'node:crypto';
import {readFileSync, writeFileSync} from 'node:fs';

const root = new URL('../', import.meta.url);
const page = new URL('index.html', root);
const html = readFileSync(page, 'utf8');
const changed = [];
const refs = /\b(?:href|src)=["']((?:css|js)\/[\w./-]+\.(?:css|js))(?:\?v=[\w.-]+)?(?=["'])/g;
const next = html.replace(refs, (ref, path) => {
  const bytes = readFileSync(new URL(path, root));
  const digest = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
  const updated = ref.split('?')[0] + '?v=' + digest;
  if (updated !== ref) changed.push(path);
  return updated;
});
if (!html.match(refs)) throw Error('No local CSS or JS references found');
if (changed.length && process.argv.includes('--check')) {
  console.error('Stale asset versions:', changed.join(', '), '\nRun node scripts/version-assets.mjs');
  process.exitCode = 1;
} else if (changed.length) {
  writeFileSync(page, next);
  console.log('Updated:', changed.join(', '));
} else console.log('Asset versions OK:', html.match(refs).length);
