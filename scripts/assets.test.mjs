import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { test } from 'node:test';
import { createAssetVersioner } from './version-assets.mjs';

const repo = fileURLToPath(new URL('../', import.meta.url));
const text = path => readFile(path, 'utf8');
const run = (cwd, ...args) => {
  const env = { ...process.env };
  delete env.NODE_TEST_CONTEXT; // A nested node --test must run as its own test runner.
  return spawnSync(process.execPath, args, { cwd, env, encoding: 'utf8' });
};
const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8' });
const build = (cwd, ...args) => run(cwd, 'scripts/build-locales.mjs', ...args);
function success(result) {
  assert.equal(result.status, 0, result.error?.message ?? result.stderr);
}
async function fixture(t) {
  const dir = await mkdtemp(join(tmpdir(), 'thirdcup-assets-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}
async function copySite(to) {
  for (const path of ['assets', 'css', 'events', 'js', 'locales', 'scripts', 'templates', '.gitattributes']) {
    await cp(join(repo, path), join(to, path), { recursive: true });
  }
}

function page(html) {
  const map = html.match(/<script type="importmap">(.*?)<\/script>/s);
  const entry = html.match(/<script type="module" src="([^"]+)"/);
  assert(map && entry && map.index < entry.index, 'import map must precede the module entry');
  return { entry: entry[1], imports: JSON.parse(map[1]).imports };
}

test('leaf-only changes invalidate real module request URLs, not unrelated assets', async t => {
  const dir = await fixture(t);
  await copySite(dir);
  success(build(dir));
  success(build(dir, '--check'));
  success(run(dir, 'scripts/version-assets.mjs', '--route=tablemate', '--check'));

  const tablePath = join(dir, 'events/tablemate/index.html');
  const zodiacPath = join(dir, 'events/zodiac/index.html');
  const zhPath = join(dir, 'zh/events/zodiac/index.html');
  const table = page(await text(tablePath));
  const zodiac = page(await text(zodiacPath));
  assert.deepEqual(page(await text(zhPath)), zodiac);
  assert.match(table.entry, /^\.\/app\.js\?v=[0-9a-f]{12}$/);
  assert.match(await text(tablePath), /href="style\.css\?v=[0-9a-f]{12}"/);
  assert.match(await text(tablePath), /content="noindex, nofollow"/);
  assert.doesNotMatch(await text(join(dir, 'sitemap.xml')), /tablemate/);
  const changes = [
    { file: 'events/tablemate/rain.js', old: '/events/tablemate/rain.js', page: table, path: tablePath },
    { file: 'events/zodiac/wishes.mjs', old: '/events/zodiac/wishes.mjs?v=wishes-2', page: zodiac, path: zodiacPath },
  ];
  for (const change of changes) {
    const source = join(dir, change.file);
    await writeFile(source, `${await text(source)}\n// leaf-only fixture edit\n`);
  }
  const stale = build(dir, '--check');
  assert.notEqual(stale.status, 0);
  assert.match(stale.stderr, /events\/zodiac\/index.html is stale/);
  assert.deepEqual(page(await text(tablePath)), table, '--check must never write');
  success(build(dir, '--route=tablemate'));
  assert.deepEqual(page(await text(zodiacPath)), zodiac, 'targeted generation preserves sibling routes');
  success(build(dir));
  for (const change of changes) {
    const next = page(await text(change.path));
    assert.notEqual(next.entry, change.page.entry);
    const cached = new Map(Object.values(change.page.imports).map(url => [url, 'previous module bytes']));
    const request = next.imports[change.old];
    assert.match(request, new RegExp(`^/${change.file.replace('.', '\\.')}\\?v=[0-9a-f]{12}$`));
    assert(!cached.has(request), 'the previous cache cannot answer the changed leaf request');
  }
  const nextTable = page(await text(tablePath));
  const nextZodiac = page(await text(zodiacPath));
  assert.equal(nextTable.imports['/events/tablemate/score.js?v=copy1'], table.imports['/events/tablemate/score.js?v=copy1']);
  const card = Object.keys(zodiac.imports).find(url => url.startsWith('/events/zodiac/card.mjs'));
  assert.notEqual(nextZodiac.imports[card], zodiac.imports[card], 'indirect imports must change too');
  assert.deepEqual(page(await text(zhPath)), nextZodiac);
  success(build(dir, '--check'));
});

test('local module cycles, re-exports and literal dynamic imports resolve', async t => {
  const dir = await fixture(t);
  await writeFile(join(dir, 'a.mjs'), "import './b.mjs';\nexport {c} from './c.mjs';\nimport('./d.mjs');\n");
  await writeFile(join(dir, 'b.mjs'), "import './a.mjs';\n");
  await writeFile(join(dir, 'c.mjs'), 'export const c = 1;\n');
  await writeFile(join(dir, 'd.mjs'), 'export const d = 1;\n');
  const version = createAssetVersioner(pathToFileURL(`${dir}/`));
  const html = '<head><script type="module" src="./a.mjs"></script></head>';
  const result = page(await version(html, 'index.html'));
  assert.deepEqual(Object.keys(result.imports), ['/a.mjs', '/b.mjs', '/c.mjs', '/d.mjs']);
  assert.equal(new URL(result.entry, 'https://example.com/').search,
    new URL(result.imports['/a.mjs'], 'https://example.com/').search);
});

test('stale dictionaries and image-only deletions fail the verification checks', async t => {
  const dir = await fixture(t);
  await copySite(dir);
  success(build(dir));
  const en = join(dir, 'locales/en.json');
  const original = await text(en);
  const dict = JSON.parse(original);
  dict['common.brand'] += ' fixture';
  await writeFile(en, JSON.stringify(dict));
  const stale = build(dir, '--check');
  assert.notEqual(stale.status, 0);
  assert.match(stale.stderr, /index.html is stale/);
  await writeFile(en, original);
  success(build(dir, '--check'));
  await rm(join(dir, 'assets/yearbook-mark.svg'));
  const broken = run(dir, '--test', 'scripts/locales.test.mjs');
  assert.notEqual(broken.status, 0);
  assert.match(broken.stdout, /Missing local resource \/assets\/yearbook-mark\.svg/);
});

test('Git materializes LF inputs and outputs with either core.autocrlf setting', async t => {
  const dir = await fixture(t);
  const source = join(dir, 'source');
  await mkdir(source);
  await copySite(source);
  success(build(source));
  git(source, 'init', '-q');
  git(source, '-c', 'core.autocrlf=false', 'add', '.');

  const paths = ['templates/tablemate.html', 'events/tablemate/rain.js', 'events/zodiac/wishes.mjs',
    'index.html', 'events/tablemate/index.html', 'events/zodiac/index.html'];
  for (const autocrlf of ['true', 'false']) {
    const dest = join(dir, autocrlf);
    await mkdir(dest);
    git(source, '-c', `core.autocrlf=${autocrlf}`, 'checkout-index', '--all', `--prefix=${dest.replaceAll('\\', '/')}/`);
    success(build(dest, '--check'));
    for (const path of paths) {
      const bytes = await readFile(join(dest, path));
      assert(!bytes.includes(13), `${path}: core.autocrlf=${autocrlf} must not introduce CR`);
      assert.deepEqual(bytes, await readFile(join(source, path)));
    }
  }
});
