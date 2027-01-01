import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createContext, runInContext} from 'node:vm';

const source = name => readFileSync(new URL(`../js/${name}.js`, import.meta.url), 'utf8');
const article = (id, username = `writer-${id}`, extra = {}) => ({
  id, title:`Story ${id}`, url:`https://dev.to/thethirdcup/post-${id}`,
  published_at:'2026-12-12T00:00:00Z', reading_time_minutes:5,
  user:{username, name:username}, organization:{username:'thethirdcup'}, ...extra
});

function homepage({catalog = [article(1), article(2)], picks = [], lang = 'en', translations = {}, start = '2026-12-30T12:00:00Z'} = {}) {
  const elements = {}, selectors = {}, intervals = new Map(), timers = new Map(), events = new Map(), published = [];
  let document, respond, nextTimer = 0, now = Date.parse(start);
  class Node {
    constructor(tag = '') { this.tag = tag; }
    nodes = []; attributes = {}; dataset = {}; style = {setProperty(){}};
    value = ''; scrollTop = 0; text = ''; classes = new Set();
    classList = {
      add: value => this.classes.add(value), remove: value => this.classes.delete(value),
      contains: value => this.classes.has(value) || !!this.className?.split(' ').includes(value),
      toggle: (value,on) => on ? this.classes.add(value) : this.classes.delete(value)
    };
    get href(){ return this.getAttribute('href'); }
    set href(value){ this.setAttribute('href',value); }
    get textContent(){ return this.text + this.nodes.map(n => n.textContent).join(''); }
    set textContent(text){ this.replaceChildren(); this.text = text; }
    get children(){ return this.nodes; }
    get childNodes(){ return this.nodes; }
    get firstElementChild(){ return this.nodes[0]; }
    get lastElementChild(){ return this.nodes.at(-1); }
    setAttribute(key,value){ this.attributes[key] = value; }
    getAttribute(key){ return this.attributes[key] ?? null; }
    hasAttribute(key){ return Object.hasOwn(this.attributes,key); }
    removeAttribute(key){ delete this.attributes[key]; }
    append(...nodes){ for (const node of nodes) this.insertBefore(node,null); }
    appendChild(node){ this.append(node); }
    prepend(node){ this.insertBefore(node,this.firstElementChild); }
    remove(){
      if (!this.parentNode) return;
      if (this.contains(document.activeElement)) document.activeElement = document.body;
      this.parentNode.nodes.splice(this.parentNode.nodes.indexOf(this),1);
      this.parentNode = null;
    }
    insertBefore(node,ref){
      node.remove(); const offset = ref ? this.nodes.indexOf(ref) : this.nodes.length;
      this.nodes.splice(offset,0,node); node.parentNode = this;
    }
    replaceChildren(...nodes){ [...this.nodes].forEach(n => n.remove()); this.append(...nodes); }
    contains(target){ return target === this || this.nodes.some(n => n.contains(target)); }
    querySelector(selector){
      if (selector === 'form button') return this.querySelector('form')?.querySelector('button');
      return this.nodes.find(n => selector.startsWith('.') ? n.classList.contains(selector.slice(1)) : n.tag === selector)
        || this.nodes.map(n => n.querySelector(selector)).find(Boolean);
    }
    querySelectorAll(){ return this.nodes; }
    focus(){ document.activeElement = this; }
    addEventListener(){}
    showModal(){ this.open = true; }
    close(){ this.open = false; }
    scrollBy(args){ this.lastScroll = args; }
  }
  const get = id => elements[id] ??= new Node();
  const select = selector => selectors[selector] ??= new Node();
  for (const side of ['.before','.after']) select(side).append(new Node('img'));
  for (const name of ['.demo','.shelf-controls']) select(name).append(new Node('button'),new Node('button'));
  select('.bookshelf-scroll').clientWidth = 200;
  select('.bookshelf-scroll').scrollWidth = 800;
  select('.bookshelf-scroll').scrollLeft = 0;
  const form = new Node('form'); form.append(new Node('button')); get('writer-card').append(form);
  get('reader-controls').parentNode = new Node();
  document = {
    body:new Node(), documentElement:new Node(), hidden:true,
    querySelectorAll:() => [],
    querySelector:selector => selector === 'dialog[open]' ? [get('archive'),get('writer-card')].find(d => d.open) : select(selector),
    getElementById:get, addEventListener(){}, createElement:tag => new Node(tag)
  };
  document.activeElement = document.body;
  const reduced = {matches:false,addEventListener:(_,fn) => reduced.change = fn};
  const context = createContext({
    document, console:{warn(){}}, matchMedia:() => reduced, MutationObserver:class { observe(){} },
    Image:class extends Node { constructor(){ super('img'); } },
    Date:class extends Date { static now(){ return now; } },
    AbortController, CustomEvent:class { constructor(type,init){ this.type = type; Object.assign(this,init); } },
    setInterval:(fn,ms) => intervals.set(ms,fn),
    setTimeout:(fn,ms) => { const id = ++nextTimer; timers.set(id,{fn,ms}); return id; },
    clearTimeout:id => timers.delete(id),
    fetch:(url,options) => ({ok:true,json:() => respond(Number(new URL(url).searchParams.get('page')),options.signal)}),
    addEventListener:(name,fn) => events.set(name,fn), dispatchEvent:event => published.push(event.detail),
    TTC_I18N:{lang,t:(key,params) => translations[key] ?? (params ? `${key}:${JSON.stringify(params)}` : key)},
    TTC_STORIES:picks,
    CAFE_POSTS:catalog.map(a => ({id:a.id,title:a.title,url:a.url,profile:a.user.username,author:a.user.name,date:a.published_at.slice(0,10)}))
  });
  context.window = context;
  runInContext(source('guests'),context);
  runInContext(source('main'),context);
  document.hidden = false;
  return {
    get, select, document, reduced, published, context,
    source:() => get('reader-controls').dataset.source,
    featured:() => get('stories-featured').firstElementChild.firstElementChild,
    guests:() => get('stories-secondary').children.map(a => a.firstElementChild),
    refresh:async reply => {
      respond = typeof reply === 'function' ? reply : () => reply;
      // Invoke the same auto-refresh callback as online after advancing past its throttle.
      now += 300001;
      await intervals.get(320000)();
    },
    deadline:() => [...timers.values()].find(t => t.ms === 15000).fn(),
    tickDay:seconds => { now += seconds*1000; intervals.get(60000)(); }
  };
}

test('same ID updates the featured link, image, and title without moving focus', async () => {
  const h = homepage();
  await h.refresh([article(1),article(2)]);
  const anchor = h.featured(); anchor.focus();
  const edited = article(2, 'writer-2', {
    title:'Edited story', url:'https://dev.to/thethirdcup/renamed', cover_image:'https://media2.dev.to/edited.jpg'
  });
  await h.refresh([article(3),edited,article(1)]);
  assert.equal(h.featured(),anchor);
  assert.equal(h.document.activeElement,anchor);
  assert.equal(anchor.href,edited.url);
  assert.equal(anchor.querySelector('img').src,edited.cover_image);
  assert.equal(anchor.querySelector('.story-title').textContent,edited.title);
  h.get('archive-open').onclick();
  assert.equal(h.get('results').children[1].href,anchor.href);
});

test('open archive preserves keyed links, scroll and focus and handles focused deletion', async () => {
  const h = homepage();
  const initial = [article(1),article(2),article(3)];
  await h.refresh(initial);
  h.get('archive-open').onclick();
  const results = h.get('results'), focus = results.children[1];
  results.scrollTop = 79; focus.focus();
  await h.refresh(initial);
  assert.equal(h.document.activeElement,focus);
  assert.equal(results.children[1],focus);
  await h.refresh([article(4),article(3),article(1),article(2,'writer-2',{title:'Changed'})]);
  assert.equal(results.children[2],focus); // Same node moved in sorted DOM.
  assert.equal(h.document.activeElement,focus);
  assert.equal(focus.firstElementChild.textContent,'Changed');
  assert.equal(results.scrollTop,79);
  await h.refresh([article(4),article(3),article(1)]);
  assert.equal(h.document.activeElement,results.children[2]);
  h.get('filter').value = 'Story 1'; h.get('filter').oninput();
  await h.refresh([article(4),article(3)]);
  assert.equal(h.document.activeElement,h.get('filter'));
});

test('guest edition uses the current pool, refreshed metadata and UTC+8 daily boundary', async () => {
  const h = homepage({catalog:[1,2,3,4].map(id => article(id))});
  h.get('another-round').onclick();
  const shown = h.guests().map(a => Number(a.href.split('-').at(-1)));
  const retained = shown.map(id => article(id,`writer-${id}`,{title:`New ${id}`}));
  await h.refresh([...retained,article(5),article(6)]);
  assert.deepEqual(h.guests().map(a => a.href),retained.map(a => a.url));
  assert.deepEqual(h.guests().map(a => a.querySelector('.story-title').textContent),retained.map(a => a.title));
  h.get('another-round').onclick();
  assert.deepEqual(new Set(h.guests().map(a => a.href)),new Set([article(5).url,article(6).url]));
  await h.refresh([...retained,article(6),article(7)]);
  assert.ok(h.guests().every(a => a.href !== article(5).url));
  assert.equal(runInContext("guestDay(Date.parse('2026-12-30T16:00:00Z')) - guestDay(Date.parse('2026-12-30T15:59:59Z'))",h.context),1);
  const utc = homepage({catalog:[1,2,3,4].map(id => article(id)),start:'2026-12-30T15:59:59Z'});
  const earlier = utc.guests().map(a => a.href);
  utc.tickDay(1);
  assert.ok(utc.guests().every(a => !earlier.includes(a.href)));
});

test('writer dialog updates in place, retains expansion, and closes when its author disappears', async () => {
  const first = [1,2,3,4].map(id => article(id,'author'));
  const h = homepage({catalog:[...first,article(10)]});
  const writer = h.get('writers').children[0].firstElementChild;
  writer.onclick({preventDefault(){}});
  assert.equal(h.get('writer-posts').children.length,3);
  await h.refresh([...first.slice(1),article(5,'author'),article(10)]);
  h.get('writer-more').onclick();
  const posts = h.get('writer-posts');
  assert.deepEqual(posts.children.map(a => a.href),[5,4,3,2].map(id => article(id).url));
  await h.refresh([...first.slice(1),article(5,'author'),article(6,'author'),article(10)]);
  assert.equal(posts.children.length,5);
  await h.refresh([article(10)]);
  assert.equal(h.get('writer-card').open,false);
  assert.equal(h.document.activeElement,h.get('writers').children[0].firstElementChild);
});

test('a fourth Chinese pick uses explicit translation or its own fallback in snapshot and DEV', async () => {
  for (const key of [undefined,'home.testMissing','home.fourth']) {
    const a = article(9);
    const h = homepage({catalog:[a], lang:'zh-CN', translations:{'home.fourth':'第四篇摘要'},
      picks:[{id:9,url:a.url,excerptKey:key,excerpt:'Fourth editorial excerpt',event:'story_custom'}]});
    const expected = key === 'home.fourth' ? '第四篇摘要' : 'Fourth editorial excerpt';
    const excerpt = () => h.featured().querySelector('.story-excerpt').textContent;
    assert.equal(excerpt(),expected);
    await h.refresh([a]);
    assert.equal(h.source(),'dev');
    assert.equal(excerpt(),expected);
  }
});

test('global quiet, system reduction, and local rotation do not override each other', () => {
  const h = homepage();
  const still = h.get('still'), play = h.get('playback');
  const quiet = () => h.document.body.classList.contains('quiet');
  play.onclick(); // Explicitly pause only the reader.
  assert.equal(quiet(),false);
  assert.equal(play.textContent,'▶');
  still.onclick(); play.onclick();
  assert.equal(quiet(),true);
  assert.equal(play.getAttribute('aria-disabled'),'true');
  h.select('.shelf-controls').lastElementChild.onclick();
  assert.equal(h.select('.bookshelf-scroll').lastScroll.behavior,'instant');
  h.reduced.matches = true; h.reduced.change();
  h.reduced.matches = false; h.reduced.change();
  assert.equal(quiet(),true);
  still.onclick();
  assert.equal(quiet(),false);
  assert.equal(play.textContent,'▶');
  play.onclick();
  assert.equal(play.textContent,'Ⅱ');
  h.reduced.matches = true; h.reduced.change();
  play.onclick(); still.onclick();
  assert.equal(quiet(),true);
  assert.equal(play.textContent,'▶');
  h.reduced.matches = false; h.reduced.change();
  assert.equal(quiet(),false);
});

test('offset drift retries once, while repeated or oversized pages and empty organizations are rejected', async () => {
  const list = Array.from({length:105}, (_,index) => article(105-index));
  for (const drift of [list.slice(1),[article(106),...list], [list[0],list[2],list[1],...list.slice(3)]]) {
    const h = homepage();
    const pages = [];
    await h.refresh(page => {
      pages.push(page);
      const rows = pages.length === 1 || pages.length === 4 ? list : drift;
      // Use the original second page for insertion so the ordered head check sees the drift.
      return (page === 2 && drift.length > list.length ? list : rows).slice((page-1)*100,page*100);
    });
    assert.deepEqual(pages,[1,2,1,1,2,1]);
    assert.equal(h.source(),'snapshot');
    assert.equal(h.published.length,0);
    await h.refresh(page => drift.slice((page-1)*100,page*100));
    assert.equal(h.source(),'dev');
    assert.deepEqual(Array.from(h.published[0],a => a.id),drift.map(a => a.id).sort((a,b) => b-a));
    await h.refresh(() => list.slice(0,100));
    assert.equal(h.source(),'last-good');
    await h.refresh(() => []);
    assert.equal(h.source(),'last-good');
    await h.refresh(() => list);
    assert.equal(h.source(),'last-good');
    assert.equal(h.published.length,1);
  }
});

test('the shared request deadline and page cap prevent unbounded refresh', async () => {
  const h = homepage();
  let fetches = 0, signal, resolve;
  const blocked = h.refresh((page,s) => { signal = s; return new Promise(r => resolve = r); });
  // Let the simulated fetch resolve to a response whose JSON is still pending.
  await Promise.resolve();
  h.deadline();
  assert.equal(signal.aborted,true);
  resolve([article(3)]);
  await blocked;
  assert.equal(h.source(),'snapshot');
  await h.refresh(page => {
    fetches++;
    return Array.from({length:100}, (_,i) => article(page*100+i));
  });
  assert.equal(fetches,20);
  assert.equal(h.source(),'snapshot');
  assert.equal(h.published.length,0);
});

test('an exact 100-item page accepts the empty terminator only after rechecking the head', async () => {
  const h = homepage();
  const rows = Array.from({length:100}, (_,i) => article(i+1));
  const pages = [];
  await h.refresh(page => { pages.push(page); return page === 1 ? rows : []; });
  assert.deepEqual(pages,[1,2,1]);
  assert.equal(h.source(),'dev');
  assert.equal(h.published[0].length,100);
});

test('an insertion that overlaps offset pages is retried and published only after stabilization', async () => {
  const h = homepage();
  const before = Array.from({length:105}, (_,i) => article(105-i));
  const after = [article(106),...before];
  const pages = [];
  await h.refresh(page => {
    pages.push(page);
    return (pages.length === 1 ? before : after).slice((page-1)*100,page*100);
  });
  assert.deepEqual(pages,[1,2,1,2,1]);
  assert.equal(h.source(),'dev');
  assert.deepEqual(Array.from(h.published[0],a => a.id),after.map(a => a.id));
});

test('invalid field types, preparation failures and partial render failures have truthful sources', async () => {
  const h = homepage();
  const initial = h.featured().href;
  for (const malformed of [article(2,'two',{title:42}),article(2,'two',{user:{username:'two',name:42}})]) {
    await h.refresh([article(1),malformed]);
    assert.equal(h.source(),'snapshot');
    assert.equal(h.featured().href,initial);
    assert.equal(h.published.length,0);
  }
  const create = h.document.createElement;
  h.document.createElement = () => { throw Error('prepare failure'); };
  await h.refresh([article(3),article(4)]);
  assert.equal(h.source(),'story-render-failed');
  assert.equal(h.featured().href,initial);
  assert.equal(h.published.length,0);
  h.document.createElement = create;
  h.get('archive-open').onclick();
  const results = h.get('results'), originalInsert = results.insertBefore;
  results.insertBefore = () => { throw Error('one view failed'); };
  await h.refresh([article(3),article(4)]);
  assert.equal(h.source(),'story-partial');
  assert.equal(h.featured().href,article(4).url);
  assert.equal(h.published.length,1);
  await h.refresh([]);
  assert.equal(h.source(),'story-partial');
  results.insertBefore = originalInsert;
  await h.refresh([article(3),article(4)]);
  assert.equal(h.source(),'dev');
  assert.equal(results.children[0].href,h.featured().href);
});
