import { roles } from './data.js?v=copy1';
import { score, point, deal, anchoredVoice, cardShort } from './score.js?v=copy1';
import { rainStreams, paintCardRain } from './rain.js';
import { regularPerspective } from './followups.js?v=copy1';
import { plainFor } from './plain.js?v=plain1';

const words={
  eyebrow:['第三杯 · 社区活动','THE THIRD CUP · COMMUNITY EVENT'],heading:['你的同桌是谁？','Who’s at your table?'],
  lead:['选你平常会先做的那一步，看看最后谁会坐到你对面。','Pick what you’d actually do first and see who comes to sit across from you.'],
  'arrival-title':['推门之后','Through the door'],
  'arrival-scene':['你推开第三杯的门，门铃响了一声。六位熟客今晚都在，有的靠窗，有的坐在角落。吧台只剩一个空位。','The bell rings as you step into The Third Cup. All six regulars are here tonight, some by the window, some in the corners. There’s one stool left at the bar.'],
  'arrival-voice':['吧台后的男人把一杯水推到你面前：「先在这儿坐会儿。咖啡待会儿再点。」','The man behind the bar slides you a glass of water. “Sit here for a bit. Coffee can wait.”'],
  'arrival-ai-title':['半协议 AI // 吧台终端','Half-Protocol AI // Counter terminal'],
  'arrival-ai':['已在吧台入座。同桌尚未确定。','Seated at the bar. Tablemates still to be determined.'],
  'cast-title':['今晚的六位熟客','Tonight’s six regulars'],
  'cast-from':['他们从《','From '],
  'cast-to':['》一路走到《',' to '],
  'cast-stratagems':['三十六计','AI, Ego & the 36 Stratagems'],
  'cast-end':['》。今晚，六个人都在第三杯。',', their stories have led them here. Tonight, all six are at The Third Cup.'],
  'review-title':['半协议 AI // 复盘','Half-Protocol AI // Review'],
  'skip-typing':['跳过打字','Skip typing'],
  start:['开始答题','Take a seat'],'intro-note':['每轮 9 道 IT 情境 · 约三分钟 · 答案不上传','9 tech scenarios per round · About three minutes · No answers uploaded'],
  foot:['第三杯 · 一张有点像你的桌签。','The Third Cup · A place card that feels a little like you.'],
  back:['上一题','Back'],next:['下一题','Next'],reveal:['看看我的同桌','Meet my tablemate'],
  'result-kicker':['第三杯 · 今晚的桌签','THE THIRD CUP · YOUR PLACE CARD'],single:['今晚的同桌','At your table'],tie:['今晚的同桌（并列）','At your table (tied)'],close:['紧跟其后','Close behind'],
  'chart-title':['做事倾向','Working tendencies'],'score-note':['每位常客每轮都有 6 次被选中的机会。图和数字只表示你选了几次，不是能力等级或匹配概率。','Each regular appears in six scenes per round. The chart counts your picks, not skill levels or match probabilities.'],
  'chart-hint':['移到或轻点一条轴，查看对应角色。','Hover over or tap an axis to see the regular.'],
  'first-question-note':['这不是技术考试，没有标准答案。选你最想先做的那一步。','This isn’t a tech exam. There’s no right answer. Pick what you’d actually do first.'],
  'plain-title':['用白话说','In plain English'],
  'coffee-title':['今晚的咖啡','TONIGHT’S COFFEE'],
  'rain-pause':['暂停雨幕','Pause rain'],'rain-play':['播放雨幕','Play rain'],
  'others-title':['其他常客也留了句话','A word from the other regulars'],save:['下载桌签 PNG','Download PNG'],retry:['再坐一次','Start over'],
  'general-reply':['这位常客的做事视角','How this regular approaches a problem'],
  'support-lead':['如果愿意，可以','If you’d like, you can '],
  'support-link':['请吧台后的男人喝杯咖啡','buy the man behind the bar a coffee'],
  'support-end':['。不请也没关系，下次再来坐坐。','—or just drop by again.'],
  basis:['你选的这一步','The step you chose'],download:['已发起下载。','Download started.'],failed:['没能导出图片，请重试。','Couldn’t export the card. Try again.']
};
const $=id=>document.getElementById(id), t=k=>words[k][lang];
const make=(tag,text,cls)=>{ const node=document.createElement(tag); if(text)node.textContent=text; if(cls)node.className=cls; return node; };
const bios={
  mark:['公司把他的经验做成 AI 技能，然后裁了他。到了《三十六计》，他在一份审计报告里留了个空白，Lena 却早已看见。','His company turned his expertise into an AI skill, then let him go. In the Stratagems, he leaves a gap in an audit report that Lena has already spotted.'],
  p:['一个号称不会出错的 AI 网关，P 为它留了八个月的记录。到了《三十六计》，轮到 P 常用的入口出了问题。','P spent eight months documenting what an allegedly infallible AI gateway was doing. In the Stratagems, it’s P’s own way in that stops being reliable.'],
  leo:['公司换了新平台，裁了他的团队；新系统一出事，又请他切回旧系统。《三十六计》里，他凌晨赶到客户现场，处理一场支付故障。','A new platform cost his team their jobs. When it failed, the company called him back to restore the old system. In the Stratagems, he turns up at a client’s office after midnight to fix a payment outage.'],
  lena:['她和 Derek 在同一场竞标里交过手。《三十六计》里，她走进董事会，提议停掉自己当初力推的 AI 产品，留下核心引擎。','She faced Derek across a bidding table. In the Stratagems, she walks into the boardroom and proposes shutting down the AI product she once championed while keeping its core engine.'],
  derek:['那场竞标上，他答应了四天交付，最后连公司也不肯认这句承诺。《三十六计》里，他又不得不放弃一套自己曾信任的预测基线。','He promised delivery in four days; when the bid fell apart, his company disowned the promise. In the Stratagems, he has to give up a predictive baseline he once trusted.'],
  alex:['AI 平台取代了他的岗位；出故障的那个凌晨，客户还是打给了他。《三十六计》里，面板依旧亮绿灯，他却不能把看到的那一小块当成全部。','An AI platform took over his job. When it failed in the middle of the night, the client still called him. In the Stratagems, the dashboard stays green, but he can only speak for the slice he’s watching.'],
};
function coffeeOrder(leaders,language){
  if(leaders.length>1)return {
    line:language?'Your tablemates have different coffee picks. Which cup would you choose?':'同桌们各推一杯，你会选哪一杯？',
    menu:leaders.map(role=>`${role.name} · ${role.coffee[language]}`),
  };
  const drink=leaders[0].coffee[language];
  return {line:language?`Tonight’s perfect for ${/^[aeiou]/i.test(drink)?'an':'a'} ${drink}.`:`今晚非常适合喝一杯${drink}。`,menu:[]};
}
let lang=new URLSearchParams(location.search).get('lang')==='zh'?0:1;
let rainPaused=false;
function renderRainToggle(){
  $('rain-toggle').textContent=t(rainPaused?'rain-play':'rain-pause');
  $('code-rain').classList.toggle('is-paused',rainPaused);
}
const rain=$('code-rain');
rain.replaceChildren(...rainStreams(57).map(({x,speed,phase,opacity,text})=>{
  const stream=make('span',text.slice(0,-1).join('\n'),'code-stream');
  stream.append(make('span',text.at(-1),'code-tip'));
  stream.setAttribute('style',`--x:${(x*100).toFixed(2)}%;--speed:${speed.toFixed(2)}s;--delay:${(-phase*speed).toFixed(2)}s;--rest:${(phase*100).toFixed(2)}vh;--strength:${(opacity*.65).toFixed(2)}`);
  return stream;
}));
$('rain-toggle').hidden=false;
$('rain-toggle').addEventListener('click',()=>{rainPaused=!rainPaused;renderRainToggle();});
let step=0, answers=[], view='intro', result, deck, selectedRoleId;
let roundId=0, pendingExport, exportStatus;
const dealKey='ttc-tablemate-deal-it-v2';
let previous=[];
try{const saved=JSON.parse(sessionStorage.getItem(dealKey));if(Array.isArray(saved))previous=saved;}catch{}
function nextDeal(){
  const {deck,history}=deal(previous);
  previous=history;
  // Remember variant IDs for started rounds, never answers or results.
  try{sessionStorage.setItem(dealKey,JSON.stringify(history));}catch{}
  return deck;
}
function renderExportStatus(){
  $('save').setAttribute('aria-disabled',String(Boolean(pendingExport)));
  $('status').textContent=exportStatus?t(exportStatus):'';
}
if(typeof ResizeObserver==='function'){
  for(const id of ['quiz-dock','mast']){
    const bar=$(id);
    new ResizeObserver(()=>{
      const height=bar.getBoundingClientRect().height;
      if(height>0)document.documentElement.style.setProperty(`--${id}-height`,`${Math.ceil(height)}px`);
    }).observe(bar);
  }
}
function render(focus=false){
  for(const id of ['intro','quiz','result']) $(id).hidden=id!==view;
  document.documentElement.lang=lang?'en':'zh-CN';
  $('brand-home').href=lang?'https://thethirdcup.org/':'https://thethirdcup.org/zh/';
  document.title=t('heading')+' · The Third Cup';
  $('locale').textContent=lang?'简体中文':'English'; $('locale').lang=lang?'zh-CN':'en';
  renderRainToggle();
  renderExportStatus();
  for(const id of ['eyebrow','heading','lead','arrival-title','arrival-scene','arrival-voice','arrival-ai-title','arrival-ai','cast-title','cast-from','cast-to','cast-stratagems','cast-end','start','intro-note','foot','result-kicker','review-title','chart-title','score-note','others-title','save','retry','support-lead','support-link','support-end']) $(id).textContent=t(id);
  $('quiz-foot').textContent=t('foot');
  if(view==='intro')$('cast-list').replaceChildren(...roles.map(({id,name})=>{
    const row=make('div');row.append(make('dt',name),make('dd',bios[id][lang]));return row;
  }));
  if(view==='quiz') renderQuestion(focus);
  if(view==='result') renderResult(focus);
}
let shownQuestionKey;
function renderQuestion(focus){
  $('progress').textContent=(lang?'SCENE ':'场景 ')+`${String(step+1).padStart(2,'0')} / ${String(deck.length).padStart(2,'0')}`;
  $('bar').max=deck.length; $('bar').value=answers.filter(a=>Number.isInteger(a)).length;
  $('bar').setAttribute('aria-label',lang?'Quiz progress':'答题进度');
  $('question').textContent=deck[step].text[lang];
  $('first-question-note').hidden=step!==0;
  $('first-question-note').textContent=t('first-question-note');
  const currentKey=deck[step].key, plain=plainFor(currentKey), details=$('plain-details');
  if(shownQuestionKey!==currentKey)details.open=false;
  shownQuestionKey=currentKey;
  details.hidden=!plain;
  $('plain-title').textContent=t('plain-title');
  $('plain-text').textContent=plain?.[lang]??'';
  $('options').replaceChildren(...deck[step].options.map((o,i)=>{
    const l=make('label',null,'option'), radio=make('input');
    Object.assign(radio,{type:'radio',name:'answer',value:String(i),checked:answers[step]===i,required:true});
    radio.addEventListener('change',()=>{answers[step]=i;$('next').disabled=false;$('bar').value=answers.filter(a=>Number.isInteger(a)).length;});
    const marker=make('span','ABCD'[i],'option-key');marker.setAttribute('aria-hidden','true');
    l.append(radio,marker,make('span',o.text[lang])); return l;
  }));
  $('back').textContent=t('back'); $('back').disabled=step===0;
  $('next').textContent=t(step===deck.length-1?'reveal':'next'); $('next').disabled=!Number.isInteger(answers[step]);
  if(focus) $('question').focus();
}
const svg=(tag,attrs,str)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag); for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v); if(str)n.textContent=str; return n;};
const polygon=(values,cx,cy,r)=>values.map((v,i)=>point(i,v,cx,cy,r).join(',')).join(' ');
const graphValues=data=>roles.map(r=>data.counts[r.id]/6);
let lastChart;
function chart(data){
  const cx=175,cy=160,r=110, parts=[];
  const entering=data!==lastChart;
  lastChart=data;
  const defs=svg('defs',{}), glow=svg('linearGradient',{id:'radar-fill',x1:'0%',y1:'100%',x2:'100%',y2:'0%'});
  glow.append(svg('stop',{offset:'0%','stop-color':'#28d388','stop-opacity':'.17'}),svg('stop',{offset:'100%','stop-color':'#7bffb8','stop-opacity':'.45'}));
  defs.append(glow);parts.push(defs);
  for(let j=6;j>0;j--)parts.push(svg('polygon',{points:polygon(Array(6).fill(j/6),cx,cy,r),fill:j%2===0?'#153329':'none',stroke:j===6?'#4d8e71':'#244a39','stroke-dasharray':j%2?'2 4':'none'}));
  const ratios=graphValues(data);
  const trace=svg('g',{class:entering?'radar-data radar-enter':'radar-data'});
  trace.append(svg('polygon',{points:polygon(ratios,cx,cy,r),fill:'url(#radar-fill)',stroke:'#76ffb6','stroke-width':2.4,class:'radar-trace'}));
  const axes=roles.map((role,i)=>{
    const [tx,ty]=point(i,1.23,cx,cy,r), [x,y]=point(i,1,cx,cy,r);
    const [dx,dy]=point(i,ratios[i],cx,cy,r), [hx,hy]=point(i,.1,cx,cy,r);
    const lead=data.leaders.includes(role);
    const axis=svg('g',{class:'radar-axis',style:`--axis-delay:${i*55}ms`});
    axis.append(svg('line',{x1:cx,y1:cy,x2:x,y2:y,class:'radar-spoke'}),svg('text',{x:tx,y:ty,'text-anchor':'middle','dominant-baseline':'middle',fill:lead?'#ffdb9a':'#b2dcc5','font-size':14,'font-family':'monospace',class:'radar-name'},role.name));
    const marker=svg('g',{class:ratios[i]?'radar-marker':'radar-marker radar-zero',style:`--axis-delay:${i*55}ms`});
    marker.append(svg('circle',{cx:dx,cy:dy,r:lead?5:3.5,fill:lead?'#ffdb9a':'#93ffcb',stroke:'#101f18','stroke-width':1.5,class:'radar-dot'}),svg('circle',{cx:dx,cy:dy,r:10,class:'radar-halo'}));
    trace.append(marker);
    const hit=svg('g',{class:'radar-hit'});
    hit.append(svg('line',{x1:hx,y1:hy,x2:tx,y2:ty,stroke:'transparent','stroke-width':28}),svg('rect',{x:tx-25,y:ty-21,width:50,height:42,fill:'transparent'}));
    return {role,axis,marker,hit};
  });
  parts.push(entering?svg('g',{class:'radar-sweep'}):svg('g',{}));
  parts.at(-1).append(...axes.map(({axis})=>axis));
  parts.push(trace);
  const ticks=[2,4,6];
  for(const n of ticks){const [,y]=point(0,n/6,cx,cy,r);parts.push(svg('text',{x:cx+7,y:y+4,fill:'#9cb6a8','font-size':10,'font-family':'monospace'},String(n)));}
  parts.push(...axes.map(({hit})=>hit));
  $('chart').replaceChildren(...parts);
  const buttons=new Map();
  let hovered,focused,preferHover=false;
  const refresh=()=>{
    const active=(preferHover?hovered:null)??focused??roles.find(role=>role.id===selectedRoleId);
    for(const {role,axis,marker} of axes){
      const on=role===active, button=buttons.get(role);
      axis.classList.toggle('is-active',on);marker.classList.toggle('is-active',on);
      button.classList.toggle('is-active',on);button.setAttribute('aria-pressed',String(role.id===selectedRoleId));
    }
    $('chart-detail').textContent=active?`${active.name} · ${lang?`${data.counts[active.id]} / 6 picks`:`${data.counts[active.id]} / 6 次`}`:t('chart-hint');
  };
  function wire(target,role){
    const preview=e=>{if(e.pointerType!=='touch'&&(!preferHover||hovered!==role)){hovered=role;preferHover=true;refresh();}};
    target.addEventListener('pointerenter',preview);
    target.addEventListener('pointermove',preview);
    target.addEventListener('pointerleave',()=>{if(hovered===role){hovered=null;refresh();}});
    target.addEventListener('click',e=>{
      if(e.detail===0||hovered!==role)preferHover=false;
      if(e.detail!==0&&focused!==role)focused=null;
      selectedRoleId=selectedRoleId===role.id?null:role.id;refresh();
    });
  }
  for(const {role,hit} of axes)wire(hit,role);
  $('ranks').replaceChildren(...data.ranking.map(role=>{
    const li=make('li'),button=make('button',null,'radar-rank');
    const n=data.counts[role.id];
    button.type='button';
    button.append(make('span',role.name+' · '+role.axis[lang]),make('strong',lang?`${n} ${n===1?'pick':'picks'}`:`${n} 次`));
    buttons.set(role,button);wire(button,role);
    button.addEventListener('focus',()=>{focused=role;preferHover=false;refresh();});
    button.addEventListener('keydown',()=>{focused=role;preferHover=false;refresh();});
    button.addEventListener('blur',()=>{focused=null;refresh();});
    li.append(button);return li;
  }));
  refresh();
}
function storyLink(role){const a=make('a',role.story[lang],'story');a.href=role.url;a.rel='noreferrer';a.target='_blank';return a;}
let finishTyping=()=>{};
const motion=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null;
$('skip-typing').addEventListener('click',()=>finishTyping());
function typeResult(stages){
  if(motion?.matches||typeof requestAnimationFrame!=='function')return;
  const button=$('skip-typing');
  const total=stages.reduce((sum,{lines})=>sum+lines.reduce((n,line)=>n+Array.from(line).length,0),0);
  const msPerGlyph=Math.min(32,1750/Math.max(total,1));
  let end=1080, frame, start;
  const timeline=stages.map(stage=>stage.lines.map(line=>{
    const glyphs=Array.from(line), at=end;
    end+=glyphs.length*msPerGlyph+140;
    return {glyphs,at};
  }));
  for(const {box,ink} of stages){ink.textContent='';box.classList.toggle('is-typing',true);}
  stages[0].ink.classList.toggle('has-cursor',true);
  stages[0].ink.classList.toggle('is-waiting',true);
  button.textContent=t('skip-typing');button.hidden=false;
  finishTyping=()=>{
    cancelAnimationFrame(frame);
    if(document.activeElement===button)$('result-title').focus();
    button.hidden=true;
    for(const {box,ink} of stages){
      box.classList.toggle('is-typing',false);
      ink.classList.toggle('has-cursor',false);ink.classList.toggle('is-waiting',false);ink.textContent='';
    }
    finishTyping=()=>{};
  };
  function tick(now){
    start??=now;
    const elapsed=now-start;
    if(elapsed>=end||motion?.matches){finishTyping();return;}
    let cursor=0;
    stages.forEach(({ink},i)=>{
      const rows=timeline[i].filter(({at})=>elapsed>=at);
      if(rows.length)cursor=i;
      const text=rows.map(({glyphs,at})=>glyphs.slice(0,1+Math.floor((elapsed-at)/msPerGlyph)).join('')).join('\n');
      if(ink.textContent!==text)ink.textContent=text;
    });
    stages.forEach(({ink},i)=>ink.classList.toggle('has-cursor',i===cursor));
    stages[0].ink.classList.toggle('is-waiting',elapsed<1080);
    frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
}
function renderResult(focus){
  finishTyping();
  const {leaders,closest}=result;
  const names=leaders.map(r=>r.name).join(' / '), count=result.counts[leaders[0].id];
  const lines=lang
    ? ['Radar chart generated.',...(leaders.length===1?[`${names} came up most often (${count} ${count===1?'pick':'picks'}).`,'This records what you chose tonight.']:[`${names} tied at ${count} picks each.`,'The chart can’t break the tie. Neither can I pick your coffee.'])]
    : ['雷达图已生成。',...(leaders.length===1?[`你最常选的是 ${names} 的做法（${count} 次）。`,'这张图只记录你今晚怎么选。']:[`${names} 各 ${count} 次，并列。`,'图上分不出先后，咖啡我也不替你选。'])];
  $('review-line').textContent=lines.join('\n');
  const stages=[{box:$('review-output'),ink:$('review-ink'),lines}];
  $('result-title').textContent=t(leaders.length===1?'single':'tie')+' · '+leaders.map(r=>r.name).join(' / ');
  $('close').hidden=!closest.length; $('close').textContent=closest.length?t('close')+' · '+closest.map(r=>r.name).join(' / '):'';
  const coffee=coffeeOrder(leaders,lang);
  $('coffee-title').textContent=t('coffee-title'); $('coffee-line').textContent=coffee.line;
  $('coffee-menu').hidden=!coffee.menu.length;
  $('coffee-menu').replaceChildren(...coffee.menu.map(item=>make('li',item)));
  $('voices').replaceChildren(...leaders.map(r=>{const d=make('div',null,'voice');
    const note=anchoredVoice(r,result);
    d.append(make('h3',r.name),storyLink(r));
    if(note){
      const box=make('p',null,'typing-output'), ink=make('span',null,'typing-ink');
      ink.setAttribute('aria-hidden','true');
      box.append(make('span',note.reaction[lang],'typing-source'),ink);
      stages.push({box,ink,lines:[note.reaction[lang]]});
      d.append(make('p',t('basis'),'fine'),make('blockquote',note.choice[lang],'answer-anchor'));
      if(!note.specific)d.append(make('p',t('general-reply'),'fine'));
      d.append(box);
    }
    return d;
  }));
  $('others').replaceChildren(...roles.filter(r=>!leaders.includes(r)).map(r=>{const d=make('div');
    d.append(make('strong',r.name),make('p',regularPerspective[r.id][lang]));return d;
  }));
  chart(result);
  if(focus){$('result-title').focus();typeResult(stages);}
}
$('locale').addEventListener('click',()=>{lang=1-lang;render();});
function beginRound(){
  finishTyping();
  roundId++;pendingExport=null;exportStatus=null;
  deck=nextDeal();step=0;answers=[];result=null;selectedRoleId=null;
  view='quiz';render(true);
}
$('start').addEventListener('click',()=>{if(view==='intro')beginRound();});
$('back').addEventListener('click',()=>{if(step){step--;renderQuestion(true);}});
$('form').addEventListener('submit',e=>{
  e.preventDefault(); if(view!=='quiz'||!Number.isInteger(answers[step]))return;
  if(step<deck.length-1){step++;renderQuestion(true);return;}
  result=score(answers,deck);view='result';render(true);
  try{globalThis.umami?.track('tablemate_complete')?.catch?.(()=>{});}catch{}
});
$('retry').addEventListener('click',()=>{if(view==='result')beginRound();});
$('save').addEventListener('click',async()=>{
  if(!result||pendingExport)return;
  // A request keeps its card language; starting over cancels the previous round's export.
  const request=pendingExport={round:roundId};
  const isCurrent=()=>pendingExport===request&&request.round===roundId;
  exportStatus=null;renderExportStatus();
  const cardResult=result, langNow=lang;
  try{
    const logo=$('brand-logo');
    if(!logo.complete || !logo.naturalWidth)await logo.decode();
    if(!isCurrent())return;
    const c=make('canvas');c.width=1080;
    const g=c.getContext('2d'), left=76, bodyWidth=928;
    // Keep Latin punctuation in the same font run, even on CJK systems.
    const printable=text=>text.replace(/([A-Za-z])[‘’](?=[A-Za-z])/g,"$1'");
    const font=sz=>`${sz}px ${langNow?"Arial, 'Segoe UI', sans-serif":"'Microsoft YaHei', 'PingFang SC', 'Noto Sans CJK SC', sans-serif"}`;
    function wrap(text,sz,width=bodyWidth){
      g.font=font(sz);
      text=printable(text);
      const tokens=langNow?text.split(/\s+/):Array.from(text), sep=langNow?' ':'';
      const rows=[];let row='';
      for(const token of tokens){
        const next=row?row+sep+token:token;
        if(row&&g.measureText(next).width>width){
          if(!langNow&&/^[，。！？；：、）》」』】”’]$/.test(token)){row=next;continue;}
          if(!langNow&&/[（《「『【“‘]$/.test(row)&&row.length>1){rows.push(row.slice(0,-1));row=row.slice(-1)+token;}
          else{rows.push(row);row=token;}
        }else row=next;
      }
      if(row)rows.push(row);return rows;
    }
    const compact=cardResult.leaders.length>1;
    const stories=cardResult.leaders.map(role=>wrap((compact?role.name+' / ':'')+role.story[langNow],30));
    const coffee=coffeeOrder(cardResult.leaders,langNow);
    const coffeeTop=374+stories.reduce((n,rows)=>n+rows.length*39+8,0);
    const coffeeSize=compact?32:42, coffeeRows=wrap(coffee.line,coffeeSize,bodyWidth-48);
    const coffeeHeight=70+coffeeRows.length*46+Math.ceil(coffee.menu.length/2)*38;
    const cx=540,traceTop=coffeeTop+coffeeHeight+22,r=cardResult.leaders.length>2?178:226;
    const cy=traceTop+84+Math.ceil(1.23*r),traceBottom=cy+Math.ceil(1.23*r)+22;
    const quoteTop=traceBottom+18;
    const quoteSize=compact?36:43, gap=compact?39:65, spacing=compact?14:0;
    const rowHeight=Math.ceil(quoteSize*1.34);
    const quotes=cardResult.leaders.map(role=>({role,rows:wrap('“'+cardShort(role)[langNow]+'”',quoteSize)}));
    const blockHeight=quotes.reduce((n,{rows})=>n+gap+rowHeight*rows.length+spacing,0);
    const note=compact?null:anchoredVoice(cardResult.leaders[0],cardResult);
    const anchorRows=note?wrap(note.choice[langNow],36,bodyWidth-56):[];
    const anchorHeight=anchorRows.length?72+anchorRows.length*50:0;
    // Measure before painting: setting the canvas height clears its pixels and state.
    const needed=quoteTop+54+blockHeight+(anchorHeight?anchorHeight+20:0)+72;
    c.height=Math.max(1920,Math.ceil(needed/8)*8);
    const anchorTop=c.height-72-anchorHeight;
    const quoteLimit=anchorHeight?anchorTop-20:c.height-72;
    const label=(s,x,y,sz,max=bodyWidth,color='#d8f9e7')=>{
      s=printable(s);g.fillStyle=color;g.font=font(sz);
      const width=g.measureText(s).width;
      if(width>max)g.font=font(Math.floor(sz*max/width));
      g.fillText(s,x,y,max);
    };
    const rule=(x,y,u,v,color)=>{g.strokeStyle=color;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();};
    g.fillStyle='#0c1511';g.fillRect(0,0,c.width,c.height);
    paintCardRain(g,c.width,c.height);
    g.strokeStyle='#3f795d';g.lineWidth=2;g.strokeRect(24,24,1032,c.height-48);
    rule(left,127,1004,127,'#3f795d');
    g.drawImage(logo,left,34,82,82);
    g.strokeStyle='#a47746';g.strokeRect(left,34,82,82);
    label('THE THIRD CUP  //  TABLEMATE',left+104,87,32,bodyWidth-104,'#77ffb7');
    label(words[compact?'tie':'single'][langNow],left,197,34,bodyWidth,'#a3c7b3');
    label(cardResult.leaders.map(r=>r.name).join(' / '),left,308,cardResult.leaders.length>2?64:99,bodyWidth,'#ffdb9a');
    let y=366;
    for(const rows of stories){for(const row of rows){label(row,left,y,30,bodyWidth,'#8ce8b8');y+=39;}y+=8;}
    g.fillStyle='#16251c';g.fillRect(left,coffeeTop,bodyWidth,coffeeHeight);
    g.fillStyle='#ffdb9a';g.fillRect(left,coffeeTop,4,coffeeHeight);
    label(words['coffee-title'][langNow],left+24,coffeeTop+40,27,bodyWidth-48,'#77ffb7');
    coffeeRows.forEach((row,i)=>label(row,left+24,coffeeTop+84+i*46,coffeeSize,bodyWidth-48,'#ffdb9a'));
    coffee.menu.forEach((item,i)=>label(item,left+24+(i%2)*442,coffeeTop+84+coffeeRows.length*46+Math.floor(i/2)*38,29,422));
    rule(left,traceTop,1004,traceTop,'#315a49');
    label(words['chart-title'][langNow],left,traceTop+53,30,bodyWidth,'#77ffb7');
    g.textAlign='right';label(words['review-title'][langNow],left+bodyWidth,traceTop+53,26,bodyWidth/2,'#a3c7b3');g.textAlign='start';
    for(let x=92;x<=988;x+=40)rule(x,traceTop+72,x,traceBottom,'#172c22');
    for(let v=traceTop+72;v<=traceBottom;v+=40)rule(92,v,988,v,'#172c22');
    function shape(v,fill){g.beginPath();v.forEach((n,i)=>{const [x,y]=point(i,n,cx,cy,r);if(i)g.lineTo(x,y);else g.moveTo(x,y);});g.closePath();if(fill){g.fillStyle='#76ffb649';g.fill();}g.strokeStyle=fill?'#76ffb6':'#315a49';g.stroke();}
    for(let j=1;j<=6;j++)shape(Array(6).fill(j/6),false);
    for(let i=0;i<6;i++){const [x,y]=point(i,1,cx,cy,r);g.beginPath();g.moveTo(cx,cy);g.lineTo(x,y);g.stroke();}
    const values=graphValues(cardResult);
    shape(values,true);
    roles.forEach((role,i)=>{
      const [x,y]=point(i,1.23,cx,cy,r), lead=cardResult.leaders.includes(role);
      const [dx,dy]=point(i,values[i],cx,cy,r);
      g.fillStyle=lead?'#ffdb9a':'#76ffb6';g.fillRect(dx-5,dy-5,10,10);
      g.textAlign='center';label(`${role.name} ${cardResult.counts[role.id]}`,x,y+9,28,174,lead?'#ffdb9a':'#bcebd2');
    });g.textAlign='start';
    rule(left,quoteTop,1004,quoteTop,'#315a49');
    let quoteY=quoteTop+54;
    if(!compact)quoteY=Math.max(quoteY,Math.min(quoteTop+96,quoteLimit-blockHeight));
    for(const {role,rows} of quotes){
      label(role.name+' /',left,quoteY,compact?24:29,bodyWidth,'#77ffb7');quoteY+=gap;
      for(const row of rows){label(row,left,quoteY,quoteSize);quoteY+=rowHeight;}
      quoteY+=spacing;
    }
    if(anchorRows.length){
      const top=anchorTop;
      g.fillStyle='#16251c';g.fillRect(left,top,bodyWidth,anchorHeight);
      g.fillStyle='#77ffb7';g.fillRect(left,top,4,anchorHeight);
      label(words.basis[langNow],left+28,top+42,28,bodyWidth-56,'#77ffb7');
      anchorRows.forEach((row,i)=>label(row,left+28,top+90+i*50,36,bodyWidth-56));
    }
    const blob=await new Promise(resolve=>c.toBlob(resolve,'image/png'));
    if(!isCurrent())return;
    if(blob){
      const a=make('a'), url=URL.createObjectURL(blob);
      setTimeout(()=>URL.revokeObjectURL(url),5000);
      a.href=url;a.download='the-third-cup-tablemate.png';a.click();exportStatus='download';
    }else exportStatus='failed';
  }catch{if(isCurrent())exportStatus='failed';}
  finally{if(isCurrent()){pendingExport=null;renderExportStatus();}}
});
$('start').disabled=false;render();
