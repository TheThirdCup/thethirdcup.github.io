import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {setImmediate} from 'node:timers/promises';
import {test} from 'node:test';
import {runInNewContext} from 'node:vm';

function deferred() {
  let resolve, reject;
  const promise = new Promise((yes, no) => { resolve = yes; reject = no; });
  return {promise, resolve, reject};
}

function element() {
  const handlers = {};
  const ctx = new Proxy({measureText: () => ({width:0}), createLinearGradient: () => ({addColorStop(){}})}, {
    get: (target, key) => target[key] ?? (() => {}),
  });
  return {
    value:'', textContent:'',
    addEventListener(type, handler) { (handlers[type] ??= []).push(handler); },
    emit(type) { return Promise.all((handlers[type] ?? []).map(handler => handler({preventDefault(){}}))); },
    setAttribute(){}, removeAttribute(){}, classList:{toggle(){}}, focus(){}, after(){}, append(){}, replaceChildren(){},
    getContext() { return ctx; },
    showModal() { this.open = true; },
    close() { this.open = false; return this.emit('close'); },
  };
}

async function zodiacPage(t) {
  const elements = new Map(), images = [], copied = [];
  const $ = id => {
    if (!elements.has(id)) elements.set(id, element());
    return elements.get(id);
  };
  const globals = {
    document:{getElementById:$, createElement:element}, window:element(),
    matchMedia:() => ({matches:true}), TTC_I18N:{lang:'en', t:key => key},
    navigator:{clipboard:{async writeText(text) { copied.push(text); }}},
    Image:class {
      naturalWidth = 380;
      naturalHeight = 338;
      constructor() { images.push(this); }
      decoding = deferred();
      decode() { return this.decoding.promise; }
      removeAttribute() { this.src = ''; }
    },
  };
  for (const [key, value] of Object.entries(globals)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, {value, configurable:true});
    t.after(() => previous ? Object.defineProperty(globalThis, key, previous) : delete globalThis[key]);
  }
  t.mock.method(console, 'error', () => {});
  const calendar = $('calendar');
  calendar.type = 'date';
  Object.defineProperty(calendar, 'validity', {get: () => ({valid:!calendar.value ||
    (calendar.value >= '1901-01-01' && calendar.value <= '2027-12-31')})});
  await import(`../events/zodiac/app.mjs?fixture=${encodeURIComponent(t.name)}`);
  const fields = ['year', 'month', 'day'].map($);
  const manual = async values => {
    for (const [i, value] of values.entries()) {
      fields[i].value = value;
      await fields[i].emit('input');
    }
  };
  const pick = (value, type = 'change') => { calendar.value = value; return calendar.emit(type); };
  const submit = () => $('finder').emit('submit');
  const ready = () => {
    const pending = submit();
    for (const image of images) image.decoding.resolve();
    return pending;
  };
  const assertError = key => {
    assert.ok(!$('result').open);
    assert.equal($('error').hidden, false);
    assert.equal($('error').textContent, `zodiac.ui.${key}`);
  };
  return {$, calendar, images, copied, fields, manual, pick, submit, ready, assertError};
}

test('wishes are immediately visible and copyable; stuck images time out and a retry is independent', async t => {
  t.mock.timers.enable({apis:['setTimeout']});
  const {$, images, copied, pick, submit} = await zodiacPage(t);
  await pick('2027-02-05');
  const stuck = submit();
  assert.equal($('animal-name').textContent, 'zodiac.animal.horse');
  assert.equal($('reveal-content').hidden, false);
  assert.equal($('reveal-actions').hidden, false);
  assert.equal($('reveal-loading').hidden, false);
  assert.equal($('copy-image').disabled, true);
  assert.equal($('download').disabled, true);
  await $('copy-wish').emit('click');
  assert.ok(copied[0].includes($('card-wish-en').textContent));

  t.mock.timers.tick(5000);
  await stuck;
  assert.equal($('status').textContent, 'zodiac.ui.failed');
  assert.equal($('reveal-loading').hidden, true);
  assert.equal($('postcard').hidden, true);
  assert.deepEqual(images.map(image => image.src), ['', '']);

  await $('result').close();
  const firstRetry = submit();
  assert.equal(images.length, 4);
  await $('result').close();
  await pick('2027-02-06');
  const reopened = submit();
  assert.equal(images.length, 6);
  for (const image of images.slice(0, 4)) image.decoding.resolve();
  await firstRetry;
  assert.equal($('animal-name').textContent, 'zodiac.animal.goat');
  assert.equal($('reveal-loading').hidden, false);
  assert.equal($('postcard').hidden, true);
  for (const image of images.slice(4)) image.decoding.resolve();
  await reopened;
  assert.equal($('status').textContent, 'zodiac.ui.ready');
  assert.equal($('postcard').hidden, false);
  assert.equal($('download').disabled, false);

  await $('result').close();
  await submit();
  assert.equal(images.length, 6, 'successful decodes are reused');
});

test('invalid native dates clear stale birthdays across toggle and submit, and both sources can recover', async t => {
  const {$, calendar, fields, manual, pick, submit, ready, assertError} = await zodiacPage(t);
  for (const [value, event] of [['', 'input'], ['2028-02-06', 'change']]) {
    await pick('2027-02-05');
    assert.deepEqual(fields.map(field => field.value), ['2027', '02', '05']);
    await pick(value, event);
    $('calendar-option').open = false;
    await $('calendar-option').emit('toggle');
    assert.deepEqual(fields.map(field => field.value), ['', '', '']);
    await submit();
    assertError('year');
    $('calendar-option').open = true;
    await $('calendar-option').emit('toggle');
    assert.equal(calendar.value, '');
  }
  await pick('2027-02-06');
  await ready();
  assert.equal($('animal-name').textContent, 'zodiac.animal.goat');
  await $('result').close();
  await manual(['2027','2','5']);
  assert.equal(calendar.value, '2027-02-05');
  await ready();
  assert.equal($('animal-name').textContent, 'zodiac.animal.horse');
});

test('manual dates normalize full-width and mixed digits but still validate real Gregorian dates and syntax', async t => {
  const {$, calendar, manual, submit, ready, assertError} = await zodiacPage(t);
  for (const [parts, iso, animal] of [
    [['２０２７', '０２', '０５'], '2027-02-05', 'horse'],
    [['20２7', '２', '0６'], '2027-02-06', 'goat'],
    [['２0００', '２', '２９'], '2000-02-29', 'dragon'],
  ]) {
    await manual(parts);
    assert.equal(calendar.value, iso);
    await ready();
    assert.equal($('animal-name').textContent, `zodiac.animal.${animal}`);
    await $('result').close();
  }
  for (const [parts, key] of [
    [['２００１', '２', '２９'], 'day'], [['２０２７', '２', '５x'], 'day'],
    [['２０２７', '＋２', '５'], 'month'], [['²０２７', '２', '５'], 'year'],
  ]) {
    await manual(parts);
    assert.equal(calendar.value, '');
    await submit();
    assertError(key);
  }
});

function localePage() {
  const status = {textContent:''}, requests = [];
  const location = {origin:'https://example.test', pathname:'/events/zodiac/', hash:'#finder'};
  const linkHref = `${location.origin}/zh/events/zodiac/`;
  let click;
  const document = {
    documentElement:{lang:'en'}, title:'English',
    addEventListener(type, handler) { click = handler; },
    getElementById:() => ({textContent:JSON.stringify({lang:'en', messages:{'common.switchFailed':'Switch failed'}})}),
    querySelector: selector => selector === '#finder' ? {} : null,
    querySelectorAll: selector => selector === '[data-i18n-switch-status]' ? [status] : [],
  };
  const translated = {
    getElementById:() => ({textContent:JSON.stringify({lang:'zh-CN', messages:{}})}),
    querySelector:() => ({}), title:'中文',
  };
  const source = readFileSync(new URL('../js/i18n.js', import.meta.url), 'utf8');
  runInNewContext(source, {
    document, location, URL, AbortSignal:{timeout(){}}, Event, window:{dispatchEvent(){}},
    history:{replaceState(state, title, href) { location.pathname = href.split('#')[0]; }},
    fetch() { const request = deferred(); requests.push(request); return request.promise; },
    DOMParser:class { parseFromString() { return translated; } },
  });
  const switchLanguage = () => {
    const link = {href:linkHref, hreflang:'zh-CN', closest:() => ({querySelector:() => ({focus(){}})})};
    click({button:0, target:{closest:() => link}, preventDefault(){}});
    return link;
  };
  return {document, status, requests, switchLanguage, linkHref};
}

test('an older language failure cannot replace a newer success or rewrite its link', async () => {
  const {document, status, requests, switchLanguage, linkHref} = localePage();
  const old = switchLanguage();
  switchLanguage();
  requests[1].resolve({ok:true, async text(){ return ''; }});
  await setImmediate();
  assert.equal(document.documentElement.lang, 'zh-CN');
  assert.equal(status.textContent, '');
  requests[0].reject(new Error('timed out'));
  await setImmediate();
  assert.equal(status.textContent, '');
  assert.equal(old.href, linkHref);
});

test('an older language success cannot replace a newer failure', async () => {
  const {document, status, requests, switchLanguage, linkHref} = localePage();
  switchLanguage();
  const newest = switchLanguage();
  requests[1].reject(new Error('timed out'));
  await setImmediate();
  assert.equal(status.textContent, 'Switch failed');
  assert.equal(newest.href, `${linkHref}#finder`);
  requests[0].resolve({ok:true, async text(){ return ''; }});
  await setImmediate();
  assert.equal(document.documentElement.lang, 'en');
  assert.equal(status.textContent, 'Switch failed');
});
