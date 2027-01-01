import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const script = readFileSync(new URL('../js/release.js', import.meta.url), 'utf8');
const relay = 'https://github.com/TheThirdCup/cup-relay/releases';
const translator = 'https://github.com/TheThirdCup/local-translator/releases';
const release = (base, tag, prerelease, day = '28') => ({
  draft: false, prerelease, tag_name: tag,
  published_at: `2026-12-${day}T00:00:00Z`, html_url: `${base}/tag/${tag}`,
});

function setup(fetchRelease, lang = 'en') {
  const messages = JSON.parse(readFileSync(new URL(`../locales/${lang}.json`, import.meta.url), 'utf8'));
  const elements = Object.fromEntries(['', 'relay-'].flatMap(prefix =>
    ['version', 'date', 'notes', 'download'].map(key => [`${prefix}release-${key}`, {
      hidden: key === 'version' || key === 'date',
      href: prefix ? relay : `${translator}/latest`,
    }])));
  let refresh, now = 1e9;
  runInNewContext(script, {
    TTC_I18N: {lang, t: (key, params = {}) => (messages[key] ?? key).replace(/\{(\w+)\}/g,
      (match, name) => Object.hasOwn(params, name) ? params[name] : match)},
    AbortController, setTimeout, clearTimeout,
    Date: class extends Date {static now() {return now;}},
    document: {hidden: false, getElementById: id => elements[id], addEventListener() {}},
    setInterval(fn) { refresh = fn; },
    async fetch(url, options) {
      assert.ok(url.endsWith('/releases/latest') || url.endsWith('/releases?per_page=30'));
      return fetchRelease(url.includes('cup-relay'), options);
    },
  });
  return {elements, async refresh() {now += 15 * 60 * 1000; await refresh();}};
}

const ok = data => ({ok: true, json: async () => data});
const settle = () => new Promise(resolve => setImmediate(resolve));

test('keeps each last confirmed version stale independently and restores verified links on recovery', async () => {
  const stable = release(translator, 'v1.5.10', false);
  const zip = `${translator}/download/v1.5.10/Local-Translator-1.5.10.zip`;
  stable.assets = [{ name: 'Local-Translator-1.5.10.zip', state: 'uploaded', size: 42, browser_download_url: zip }];
  let relayFailed = false, stableFailed = false;
  const {elements, refresh} = setup((beta, options) => {
    assert.equal(options.cache, 'no-cache');
    if (beta && relayFailed) return {ok: false};
    if (!beta && stableFailed) throw Error('Offline');
    return ok(beta ? [
      release(relay, 'v0.10.0-beta.14', true, '27'),
      {...release(relay, 'v0.10.0-beta.16', true, '29'), draft: true},
      {...release(relay, 'v0.10.0-beta.17', true, '29'), html_url: 'https://example.test/'},
      release(relay, 'v0.10.0-beta.15', true),
    ] : stable);
  });
  await settle();
  assert.equal(elements['relay-release-version'].textContent, 'v0.10.0-beta.15');
  assert.equal(elements['relay-release-date'].dateTime, '2026-12-28T00:00:00Z');
  assert.equal(elements['relay-release-download'].href, `${relay}/tag/v0.10.0-beta.15`);
  assert.equal(elements['release-download'].href, zip);
  relayFailed = true;
  await refresh();
  assert.equal(elements['relay-release-version'].hidden, false);
  assert.equal(elements['relay-release-version'].textContent, 'v0.10.0-beta.15 · Last checked · current release unavailable');
  assert.equal(elements['relay-release-date'].hidden, false);
  assert.equal(elements['relay-release-date'].dateTime, '2026-12-28T00:00:00Z');
  assert.equal(elements['relay-release-notes'].textContent, 'Browse beta releases ↗');
  assert.equal(elements['relay-release-download'].href, relay);
  assert.equal(elements['release-download'].href, zip);

  stableFailed = true;
  await refresh();
  assert.equal(elements['relay-release-version'].textContent, 'v0.10.0-beta.15 · Last checked · current release unavailable');
  assert.equal(elements['release-version'].textContent, 'v1.5.10 · Last checked · current release unavailable');
  assert.equal(elements['release-notes'].href, `${translator}/latest`);
  assert.equal(elements['release-download'].href, `${translator}/latest`);
  assert.equal(elements['release-download'].textContent, 'Get the extension ↗');

  relayFailed = stableFailed = false;
  await refresh();
  assert.equal(elements['relay-release-version'].textContent, 'v0.10.0-beta.15');
  assert.equal(elements['release-version'].textContent, 'v1.5.10');
  assert.equal(elements['release-download'].href, zip);
});

test('uses GitHub fallbacks on first failure without inventing release metadata', async () => {
  const {elements} = setup(beta => ok(beta ? [] : {tag_name: 'v1.5.10'}));
  await settle();
  for (const [prefix, target] of [['', `${translator}/latest`], ['relay-', relay]]) {
    assert.equal(elements[`${prefix}release-version`].hidden, true);
    assert.equal(elements[`${prefix}release-date`].hidden, true);
    assert.equal(elements[`${prefix}release-notes`].href, target);
    assert.equal(elements[`${prefix}release-download`].href, target);
  }
});

test('a valid version without a verified ZIP links to release notes, and the stale status is localized', async () => {
  const stable = release(translator, 'v1.5.11', false);
  const asset = {name: 'Local-Translator-1.5.11.zip', state: 'uploaded', size: 42,
    browser_download_url: `${translator}/download/v1.5.11/Local-Translator-1.5.11.zip`};
  stable.assets = [
    {...asset, browser_download_url: 'https://example.test/Local-Translator-1.5.11.zip'},
    {...asset, size: 0},
    {...asset, size: '42'},
    {...asset, state: 'new'},
  ];
  let failed = false;
  const {elements, refresh} = setup(beta => ok(beta ? [] : failed ? null : stable), 'zh-CN');
  await settle();
  assert.equal(elements['release-version'].textContent, 'v1.5.11');
  assert.equal(elements['release-download'].href, stable.html_url);
  failed = true;
  await refresh();
  assert.equal(elements['release-version'].textContent, 'v1.5.11 · 上次查询结果 · 暂无法确认最新版本');
  assert.equal(elements['release-download'].href, `${translator}/latest`);
});
