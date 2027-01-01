import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { createAssetVersioner } from './version-assets.mjs';

const root = new URL('../', import.meta.url);
const languages = [
  { lang: 'en', prefix: '', label: 'English' },
  { lang: 'zh-CN', prefix: 'zh/', label: '简体中文' },
];
const routes = new Map([
  ['home', ''], ['events', 'events/'], ['zodiac', 'events/zodiac/'],
]);
const independent = new Map([['tablemate', 'events/tablemate/']]);
const versionAssets = createAssetVersioner(root);
const origin = 'https://thethirdcup.org';
const wordmark = '<span class="brand-name" lang="en">The Third Cup</span>';
const escape = s => String(s).replace(/[&<>"']/g, x => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const pathFor = (language, route) => `/${language.prefix}${routes.get(route)}`;
const json = value => JSON.stringify(value).replace(/</g, '\\u003c');
const check = process.argv.includes('--check');
const selected = process.argv.find(x=>x.startsWith('--route='))?.slice(8);
assert(!selected || routes.has(selected) || independent.has(selected), `Unknown route ${selected}`);
const read = path => readFile(new URL(path, root), 'utf8');
const messages = new Map();
for (const {lang} of languages) messages.set(lang, JSON.parse(await read(`locales/${lang}.json`)));
const baseline = messages.get(languages[0].lang);
const placeholders = message => [...message.matchAll(/\{([A-Za-z][\w]*)\}/g)].map(x=>x[1]).sort();
for (const [lang, data] of messages) {
  assert.deepEqual(Object.keys(data).sort(), Object.keys(baseline).sort(), `${lang}: missing or extra translation keys`);
  for (const key of Object.keys(baseline)) {
    assert(typeof data[key] === 'string' && data[key].trim(), `${lang}: invalid ${key}`);
    assert.deepEqual(placeholders(data[key]), placeholders(baseline[key]), `${lang}: mismatched placeholders for ${key}`);
  }
}

async function output(path, text) {
  const target = new URL(path, root);
  if (check) {
    assert(await read(path) === text, `${path} is stale; run node scripts/build-locales.mjs`);
  } else {
    await mkdir(dirname(fileURLToPath(target)), {recursive:true});
    await writeFile(target, text);
  }
}

for (const [route] of routes) {
  if (selected && selected !== route) continue;
  const template = await read(`templates/${route}.html`);
  for (const language of languages) {
    const {lang, prefix, label} = language;
    const dict = messages.get(lang);
    const alternates = languages.map(other => `<link rel="alternate" hreflang="${other.lang}" href="${origin}${pathFor(other, route)}">`);
    alternates.push(`<link rel="alternate" hreflang="x-default" href="${origin}${pathFor(languages[0], route)}">`);
    const seo = [`<link rel="canonical" href="${origin}${pathFor(language, route)}">`, ...alternates].join('\n  ');
    const switcher = `<details class="ttc-language"><summary aria-label="${escape(dict['common.switchLanguage'])}" data-i18n-attr="aria-label:common.switchLanguage"><svg class="ttc-globe" aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.55"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span data-ttc-current>${escape(label)}</span></summary><ul>${languages.map(other => `<li><a lang="${other.lang}" hreflang="${other.lang}" href="${pathFor(other, route)}"${other.lang === lang ? ' aria-current="page"' : ''}>${escape(other.label)}</a></li>`).join('')}</ul></details>`;
    const pageMessages=Object.fromEntries(Object.entries(dict).filter(([key])=>key.startsWith('common.')||
      (route==='home'?!key.startsWith('zodiac.')&&!key.startsWith('events.'):key.startsWith(`${route}.`)||route==='zodiac'&&key==='events.find')));
    const bundle = `<script id="ttc-messages" type="application/json">${json({lang,messages:pageMessages})}</script>\n  <script src="/js/i18n.js"></script>`;
    const html = template.replace(/\{\{([^{}]+)\}\}/g, (_, key) => {
      if (key === 'lang') return lang;
      if (key === 'wordmark') return wordmark;
      if (key === 'seo') return seo;
      if (key === 'switcher') return switcher;
      if (key === 'localeBundle') return bundle;
      if (key.startsWith('url:')) {
        const target = key.slice(4);
        assert(routes.has(target), `Unknown route ${target}`);
        return pathFor(language, target);
      }
      assert(Object.hasOwn(dict,key), `${lang}/${route}: unknown key ${key}`);
      return escape(dict[key]);
    });
    assert(!/\{\{[^{}]*\}\}/.test(html), `${lang}/${route}: unresolved template token`);
    const path = `${prefix}${routes.get(route)}index.html`;
    await output(path, await versionAssets(html, path));
  }
}

for (const [route, prefix] of independent) {
  if (selected && selected !== route) continue;
  const path = `${prefix}index.html`;
  await output(path, await versionAssets(await read(`templates/${route}.html`), path));
}

// Derive sitemap URLs from the same routes and origin as canonical links.
if (!selected) {
  const urls = [...routes.keys()].flatMap(route =>
    languages.map(language => `  <url><loc>${escape(origin + pathFor(language, route))}</loc></url>`));
  await output('sitemap.xml', [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls, '</urlset>', '',
  ].join('\n'));
  await output('robots.txt', `User-agent: *\nDisallow:\n\nSitemap: ${origin}/sitemap.xml\n`);
}
console.log(`${check ? 'Checked' : 'Generated'} ${selected || 'site pages and crawl discovery files'}`);
