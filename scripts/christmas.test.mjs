import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

test('festive trim follows UTC+8 boundaries and refreshes after a hidden tab returns', () => {
  let now=Date.parse('2026-12-19T15:59:59Z'), timer, delay, disconnected=0;
  const classes=new Set(), handlers={}, ornamentClasses=new Set();
  const ornament={classList:{toggle:(key,on)=>on ? ornamentClasses.add(key) : ornamentClasses.delete(key),remove:key=>ornamentClasses.delete(key)}};
  const IntersectionObserver=class {
    constructor(cb){this.cb=cb;}
    observe(node){this.cb([{target:node,isIntersecting:true}]);}
    disconnect(){disconnected++;}
  };
  const window={IntersectionObserver,addEventListener:(key,fn)=>{handlers[key]=fn;}};
  const document={readyState:'complete',hidden:false,documentElement:{classList:{toggle:(key,on)=>on?classes.add(key):classes.delete(key),contains:key=>classes.has(key)}},
    querySelectorAll:()=>[ornament],addEventListener:(key,fn)=>{handlers[key]=fn;}};
  runInNewContext(readFileSync(new URL('../js/christmas.js',import.meta.url),'utf8'),{
    window,document,IntersectionObserver,Date:class extends Date{static now(){return now;}},
    setTimeout(fn,ms){timer=fn;delay=ms;return 1;},clearTimeout(){timer=undefined;},
  });
  assert(!classes.has('christmas-cafe'));assert.equal(delay,1020);
  now+=delay;timer();assert(classes.has('christmas-cafe'));assert(ornamentClasses.has('is-celebrating'));
  document.hidden=true;handlers.visibilitychange();assert.equal(timer,undefined);
  now=Date.parse('2026-12-26T16:00:00Z');document.hidden=false;handlers.visibilitychange();
  assert(!classes.has('christmas-cafe'));assert.equal(disconnected,1);assert(!ornamentClasses.has('is-celebrating'));
});
