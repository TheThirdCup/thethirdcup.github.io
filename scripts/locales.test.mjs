import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';

const url='https://thethirdcup.org';
const root=new URL('../',import.meta.url);
const routes=['','events/','events/zodiac/'];
const read=path=>readFileSync(new URL(path,root),'utf8');
const file=path=>existsSync(new URL(path.replace(/^\//,'').split(/[?#]/)[0],root));

for(const route of routes)test(`localized static route /${route}`,()=>{
  for(const [lang,prefix] of [['en',''],['zh-CN','zh/']]){
    const content=read(`${prefix}${route}index.html`);
    assert.match(content,new RegExp(`<html lang="${lang}">`));
    assert.match(content,/<header\b[^>]*>[\s\S]*?<a\b[^>]*class="brand"[^>]*>[\s\S]*?<span class="brand-name" lang="en">The Third Cup<\/span>\s*<\/a>/);
    assert(content.includes(`rel="canonical" href="${url}/${prefix}${route}"`));
    for(const [tag,alternate] of [['en',''],['zh-CN','zh/'],['x-default','']]){
      assert(content.includes(`rel="alternate" hreflang="${tag}" href="${url}/${alternate}${route}"`));
    }
    for(const [tag,other] of [['en',''],['zh-CN','zh/']]){
      assert(content.includes(`hreflang="${tag}" href="/${other}${route}"`));
    }
    for(const [,path] of content.matchAll(/\b(?:href|src)="(\/(?!\/)[^"]+)"/g))assert(file(path),`Missing local resource ${path}`);
    const embedded=JSON.parse(content.match(/<script id="ttc-messages" type="application\/json">(.*?)<\/script>/s)[1]);
    assert.equal(embedded.lang,lang);
    assert.equal(embedded.messages['common.brand'],lang==='en'?'The Third Cup':'第三杯');
  }
});

test('crawl discovery lists all localized canonicals and nothing else',()=>{
  const sitemap=read('sitemap.xml');
  const expected=routes.flatMap(route=>['','zh/'].map(prefix=>`${url}/${prefix}${route}`));
  const entries=[...sitemap.matchAll(/<url><loc>([^<]+)<\/loc><\/url>/g)].map(([,loc])=>loc);
  assert.match(sitemap,/<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.deepEqual(entries,expected);
  for(const loc of entries){
    const html=read(`${new URL(loc).pathname.slice(1)}index.html`);
    assert(html.includes(`rel="canonical" href="${loc}"`));
  }
  assert.equal(read('robots.txt'),`User-agent: *\nDisallow:\n\nSitemap: ${url}/sitemap.xml\n`);
});
