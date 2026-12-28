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

test('loads the latest valid beta, keeps stable ZIP, and restores fallbacks on refresh failure', async () => {
  const elements = Object.fromEntries(['', 'relay-'].flatMap(prefix =>
    ['version', 'date', 'notes', 'download'].map(key => [`${prefix}release-${key}`, {hidden: true}])));
  const stable = release(translator, 'v1.5.10', false);
  const zip = `${translator}/download/v1.5.10/Local-Translator-1.5.10.zip`;
  stable.assets = [{ name: 'Local-Translator-1.5.10.zip', state: 'uploaded', size: 42, browser_download_url: zip }];
  let failed = false, refresh, now = 1e9;
  runInNewContext(script, {
    TTC_I18N: {lang: 'en', t: key => key}, AbortController, setTimeout, clearTimeout,
    Date: class extends Date {static now() {return now;}},
    document: {hidden: false, getElementById: id => elements[id], addEventListener() {}},
    setInterval(fn) { refresh = fn; },
    async fetch(url) {
      assert.ok(url.endsWith('/releases/latest') || url.endsWith('/releases?per_page=30'));
      if (failed && url.includes('cup-relay')) return {ok: false};
      return {ok: true, json: async () => url.includes('local-translator') ? stable : [
        release(relay, 'v0.10.0-beta.14', true, '27'),
        {...release(relay, 'v0.10.0-beta.16', true, '29'), draft: true},
        {...release(relay, 'v0.10.0-beta.17', true, '29'), html_url: 'https://example.test/'},
        release(relay, 'v0.10.0-beta.15', true),
      ]};
    },
  });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(elements['relay-release-version'].textContent, 'v0.10.0-beta.15');
  assert.equal(elements['relay-release-date'].dateTime, '2026-12-28T00:00:00Z');
  assert.equal(elements['relay-release-download'].href, `${relay}/tag/v0.10.0-beta.15`);
  assert.equal(elements['release-download'].href, zip);
  failed = true;
  now += 15 * 60 * 1000;
  await refresh();
  assert.equal(elements['relay-release-version'].hidden, true);
  assert.equal(elements['relay-release-notes'].textContent, 'home.betaReleases');
  assert.equal(elements['relay-release-download'].href, relay);
  assert.equal(elements['release-download'].href, zip);
});
