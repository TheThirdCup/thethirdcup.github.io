import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {anchoredVoice, deal, score} from '../events/tablemate/score.js';
import {rounds} from '../events/tablemate/questions.js';

const appUrl=new URL('../events/tablemate/app.js',import.meta.url);
const html=readFileSync(new URL('../events/tablemate/index.html',import.meta.url),'utf8');
const dealKey='ttc-tablemate-deal-it-v2';
let instance=0;

async function loadApp(t,{search='',reducedMotion=true,storage=new Map()}={}){
  class Element {
    children=[];
    events=new Map();
    attributes=new Map();
    classes=new Set();
    classList={toggle:(name,on)=>on?this.classes.add(name):this.classes.delete(name)};
    setAttribute(name,value){this.attributes.set(name,String(value));}
    append(...children){this.children.push(...children);}
    replaceChildren(...children){this.children=children;}
    addEventListener(name,callback){this.events.set(name,callback);}
    emit(name,event={}){return this.events.get(name)?.({detail:0,preventDefault(){},...event});}
    focus(){document.activeElement?.emit('blur');document.activeElement=this;this.emit('focus');}
    click(){downloads.push(this.download);}
  }
  const elements=new Map(Array.from(html.matchAll(/<[^>]+\bid="([^"]+)"[^>]*>/g),([tag,id])=>[
    id,Object.assign(new Element(),{hidden:/\shidden(?:\s|>)/.test(tag)}),
  ]));
  const get=id=>elements.get(id);
  const downloads=[], encoded=[], labels=[], writes=[], tracked=[], timers=[];
  const noop=()=>{};
  function createElement(tag){
    const element=new Element();
    if(tag==='canvas'){
      element.getContext=()=>({
        measureText:text=>({width:text.length*10}),fillText:text=>labels.push(text),
        fillRect:noop,strokeRect:noop,drawImage:noop,beginPath:noop,moveTo:noop,lineTo:noop,
        closePath:noop,fill:noop,stroke:noop,
      });
      element.toBlob=(callback,type)=>{assert.equal(type,'image/png');encoded.push(callback);};
    }
    return element;
  }
  const document={documentElement:{},getElementById:get,createElement,createElementNS:(_,tag)=>createElement(tag)};
  const globals={document,location:{search},matchMedia:()=>({matches:reducedMotion}),
    requestAnimationFrame:()=>1,cancelAnimationFrame:noop,
    sessionStorage:{getItem:key=>storage.get(key)??null,setItem:(key,value)=>{writes.push([key,value]);storage.set(key,value);}},
    umami:{track:(...args)=>tracked.push(args)},setTimeout:callback=>timers.push(callback),
  };
  for(const [key,value] of Object.entries(globals)){
    const prior=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{configurable:true,value});
    t.after(()=>{if(prior)Object.defineProperty(globalThis,key,prior);else delete globalThis[key];});
  }
  t.mock.method(Math,'random',()=>0);
  const revoked=[];
  t.mock.method(URL,'createObjectURL',()=>`blob:test-${downloads.length}`);
  t.mock.method(URL,'revokeObjectURL',url=>revoked.push(url));
  Object.assign(get('brand-logo'),{complete:true,naturalWidth:64});
  const url=new URL(appUrl);url.searchParams.set('test',++instance);
  await import(url);
  return {document,get,downloads,encoded,labels,writes,tracked,timers,revoked,
    answer:(choice=0)=>get('options').children[choice].children[0].emit('change'),
    next:()=>get('form').emit('submit'),
  };
}

function finishQuiz(app){
  for(let i=0;i<9;i++){app.answer();app.next();}
  assert.equal(app.get('result').hidden,false);
}

test('only the Chinese allowlist value selects Chinese on first render',async t=>{
  for(const [search,language,title,home] of [
    ['?lang=zh','zh-CN','你的同桌是谁？','https://thethirdcup.org/zh/'],
    ['','en','Who’s at your table?','https://thethirdcup.org/'],
    ['?lang=zh-CN','en','Who’s at your table?','https://thethirdcup.org/'],
  ]) await t.test(search||'missing lang',async t=>{
    const {document,get,answer,next}=await loadApp(t,{search});
    assert.equal(document.documentElement.lang,language);
    assert.equal(document.title,`${title} · The Third Cup`);
    assert.equal(get('brand-home').href,home);
    get('start').emit('click');answer(2);get('locale').emit('click');
    assert.equal(get('options').children[2].children[0].checked,true);
    assert.equal(get('bar').value,1);
    next();assert.match(get('progress').textContent,/02 \/ 09/);
  });
});

test('intro reloads do not consume variants; start and retry store only variant IDs',async t=>{
  const first=deal([],()=>0), second=deal(first.history,()=>0), third=deal(second.history,()=>0);
  const storage=new Map([[dealKey,JSON.stringify(first.history)]]);
  for(let i=0;i<3;i++) await t.test(`intro reload ${i+1}`,async t=>{
    const {writes,get}=await loadApp(t,{storage});
    get('locale').emit('click');
    assert.deepEqual(writes,[]);
    assert.equal(storage.get(dealKey),JSON.stringify(first.history));
  });
  await t.test('played rounds',async t=>{
    const app=await loadApp(t,{storage});
    app.get('start').emit('click');app.get('start').emit('click');
    assert.equal(app.get('question').textContent,second.deck[0].text[1]);
    finishQuiz(app);
    assert.deepEqual(app.tracked,[['tablemate_complete']]);
    assert.deepEqual(app.writes,[[dealKey,JSON.stringify(second.history)]]);
    app.get('retry').emit('click');
    assert.equal(app.get('question').textContent,third.deck[0].text[1]);
    assert.deepEqual(app.writes.at(-1),[dealKey,JSON.stringify(third.history)]);
  });
});

test('default score matches the keyed first deck and retains specific feedback',()=>{
  const deck=rounds[0].map((question,i)=>({...question,key:`${i}:0`}));
  const answers=deck.map(({options})=>Math.max(0,options.findIndex(o=>o.role==='leo')));
  const result=score(answers);
  assert.deepEqual(result,score(answers,deck));
  assert.equal(result.leaders[0].id,'leo');
  assert.equal(anchoredVoice(result.leaders[0],result).specific,true);
});

test('radar keyboard navigation overrides a stationary pointer; language preserves selection, retry clears it',async t=>{
  const app=await loadApp(t), {get}=app;
  get('start').emit('click');finishQuiz(app);
  const [a,b]=get('ranks').children.map(row=>row.children[0]);
  const name=button=>button.children[0].textContent.split(' · ')[0];
  a.emit('pointerenter',{pointerType:'mouse'});
  assert.ok(get('chart-detail').textContent.startsWith(`${name(a)} ·`));
  b.focus();
  assert.ok(get('chart-detail').textContent.startsWith(`${name(b)} ·`));
  a.emit('pointermove',{pointerType:'mouse'});
  assert.ok(get('chart-detail').textContent.startsWith(`${name(a)} ·`));
  b.emit('keydown',{key:'Enter'});b.emit('click');
  assert.equal(b.attributes.get('aria-pressed'),'true');
  assert.ok(b.classes.has('is-active'));
  assert.ok(get('chart-detail').textContent.startsWith(`${name(b)} ·`));
  get('locale').focus();get('locale').emit('click');
  assert.match(get('chart-detail').textContent,/\/ 6 次$/);
  assert.ok(get('chart-detail').textContent.startsWith(`${name(b)} ·`));
  assert.equal(get('ranks').children[1].children[0].attributes.get('aria-pressed'),'true');
  get('retry').emit('click');finishQuiz(app);
  assert.ok(get('ranks').children.every(row=>row.children[0].attributes.get('aria-pressed')==='false'));
});

test('retry cancels pending decode and encoding without disturbing the new round',async t=>{
  const app=await loadApp(t), {get,encoded,downloads}=app;
  get('start').emit('click');finishQuiz(app);
  const logo=get('brand-logo');
  let rejectDecode;
  Object.assign(logo,{complete:false,decode:()=>new Promise((_,reject)=>{rejectDecode=reject;})});
  const decoding=get('save').emit('click');
  get('retry').emit('click');finishQuiz(app);
  logo.complete=true;
  const oldEncoding=get('save').emit('click');
  rejectDecode(new Error('old image'));await decoding;
  assert.equal(encoded.length,1);
  assert.equal(get('save').attributes.get('aria-disabled'),'true');
  assert.equal(get('status').textContent,'');
  get('retry').emit('click');finishQuiz(app);
  const newEncoding=get('save').emit('click');
  encoded[0](new Blob());await oldEncoding;
  assert.deepEqual(downloads,[]);
  assert.equal(get('save').attributes.get('aria-disabled'),'true');
  assert.equal(get('status').textContent,'');
  encoded[1](null);await newEncoding;
  assert.match(get('status').textContent,/Try again/);
  assert.equal(get('save').attributes.get('aria-disabled'),'false');
});

test('double click is ignored during export; manual language switch translates status, not the PNG',async t=>{
  const app=await loadApp(t), {get,encoded,downloads,labels,timers,revoked}=app;
  get('start').emit('click');finishQuiz(app);
  const job=get('save').emit('click');
  get('save').emit('click');get('locale').emit('click');get('save').emit('click');
  assert.equal(encoded.length,1);
  assert.ok(labels.some(text=>text.startsWith('At your table')));
  assert.equal(get('save').attributes.get('aria-disabled'),'true');
  encoded[0](new Blob());await job;
  assert.deepEqual(downloads,['the-third-cup-tablemate.png']);
  assert.equal(get('status').textContent,'已发起下载。');
  assert.equal(get('save').attributes.get('aria-disabled'),'false');
  timers[0]();assert.deepEqual(revoked,['blob:test-0']);
});

test('typing skip is the first result action, returns focus to the title, and is absent in reduced motion',async t=>{
  assert.match(html,/<h2 id="result-title" tabindex="-1"><\/h2>\s*<button[^>]+id="skip-typing"/);
  for(const reducedMotion of [false,true]) await t.test(`reduced motion: ${reducedMotion}`,async t=>{
    const app=await loadApp(t,{reducedMotion}), {get,document}=app;
    get('start').emit('click');finishQuiz(app);
    assert.equal(document.activeElement,get('result-title'));
    assert.equal(get('skip-typing').hidden,reducedMotion);
    if(!reducedMotion){
      assert.ok(get('review-output').classes.has('is-typing'));
      const button=get('skip-typing');button.focus();button.emit('click');
      assert.equal(document.activeElement,get('result-title'));
      assert.equal(button.hidden,true);
    }
    assert.equal(get('review-output').classes.has('is-typing'),false);
    assert.ok(get('review-line').textContent);
  });
});
