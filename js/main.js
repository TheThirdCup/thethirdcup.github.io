// The Third Cup — minimal, dependency-free enhancements.
// The site works fully without JavaScript; motion is opt-in via .has-motion.

(function () {
  'use strict';
  const {lang,t:translate}=globalThis.TTC_I18N;
  const t=(key,params)=>translate(`ui.${key}`,params);
  const localAsset=path=>path&&!/^[a-z]+:/i.test(path)&&!path.startsWith('/')?`/${path}`:path;

  var externalLinks = document.querySelectorAll('a[target="_blank"]');
  externalLinks.forEach(function (link) {
    link.setAttribute('rel', 'noopener noreferrer');
  });

  // Render the interactive story index over the static HTML reading picks.
  // The static links and excerpts stay readable if JavaScript is unavailable.
  var stories = window.TTC_STORIES || [];
  var featuredHost = document.getElementById('stories-featured');
  var secondaryHost = document.getElementById('stories-secondary');

  const dateFormat = new Intl.DateTimeFormat(lang,{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
  function fmtDate(iso) {
    const date = new Date(iso);
    return Number.isFinite(date.getTime()) ? dateFormat.format(date) : iso;
  }
  const minutes = count => t('minutes',{count});

  function makeCard(story, large) {
    var card = document.createElement('a');
    card.className = 'story-link' + (large ? ' story-card-featured' : '');
    card.href = story.url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    if (story.event) card.setAttribute('data-umami-event', story.event);

    var cover = document.createElement('span');
    cover.className = 'story-cover';
    var img = document.createElement('img');
    img.src = localAsset(story.image) || '/assets/hero-cafe.webp';
    img.onerror = () => { img.onerror = null; img.src = '/assets/hero-cafe.webp'; };
    img.alt = story.imageAlt || story.title;
    img.width = 1200;
    img.height = 630;
    img.loading = large ? 'eager' : 'lazy';
    cover.appendChild(img);

    var body = document.createElement('span');
    body.className = 'story-body';
    var title = document.createElement('span');
    title.className = 'story-title';
    title.textContent = story.title;
    var excerpt = document.createElement('span');
    excerpt.className = 'story-excerpt';
    excerpt.textContent = story.excerpt;
    var meta = document.createElement('span');
    meta.className = 'story-meta';
    meta.textContent = fmtDate(story.date) + (story.minutes ? '  ·  ' + minutes(story.minutes) : '');
    if (large) {
      var pick = document.createElement('span');
      pick.className = 'kicker'; pick.textContent = t(story.featured?'pick':'fromCafe'); body.appendChild(pick);
    }
    body.appendChild(title);
    body.appendChild(excerpt);
    body.appendChild(meta);

    card.appendChild(cover);
    card.appendChild(body);
    var article = document.createElement('article');
    var author = document.createElement('a');
    author.className = 'byline'; author.href = 'https://dev.to/' + (story.profile || 'thethirdcup');
    author.textContent = story.author + ' ↗';
    if (!large && story.avatar) {
      const portrait = new Image(28,28);
      portrait.loading = 'lazy'; portrait.referrerPolicy = 'no-referrer'; portrait.alt = '';
      portrait.onerror = () => portrait.remove(); portrait.src = story.avatar;
      author.prepend(portrait);
    }
    article.append(card, author);
    return article;
  }

  const catalog = window.CAFE_POSTS?.length ? window.CAFE_POSTS : stories;
  const itemsByUrl = new Map(stories.map(s => [s.url, s]));
  let slides = catalog.map(s => {
    const pick=itemsByUrl.get(s.url);
    return {...s,...pick,...(pick&&lang==='zh-CN'?{excerpt:translate(`home.${pick.event==='story_featured'?'warExcerpt':pick.event==='story_docs'?'docsExcerpt':'testExcerpt'}`)}:{})};
  });
  const get = id => document.getElementById(id);
  const round = get('another-round');
  let edition, manual = false, showing = [];
  function displayGuests(posts) {
    showing = posts;
    get('guest-table').hidden = !posts.length;
    round.hidden = !edition.canRotate;
    secondaryHost.replaceChildren(...posts.map(p => makeCard({...p,event:'guest_story'},false)));
  }
  function refreshGuests() {
    const fresh = guestEdition(slides);
    if (edition?.day === fresh.day && manual && showing.every(p => slides.some(s => s.url === p.url))) return;
    manual = false;
    edition = fresh;
    if (JSON.stringify(showing) !== JSON.stringify(edition.daily)) displayGuests(edition.daily);
    round.hidden = !edition.canRotate;
  }
  refreshGuests();
  round.onclick = () => {
    manual = true;
    displayGuests(edition.next(slides[index]?.url));
  };
  function checkDate() {
    if (!document.hidden && Math.floor((Date.now()+28800000)/86400000) !== edition.day) refreshGuests();
  }
  document.addEventListener('visibilitychange',checkDate);
  setInterval(checkDate,60000);
  const controls = get('reader-controls');
  const slideDuration = 5000;
  controls.style.setProperty('--slide-duration', slideDuration + 'ms');
  const playback = get('playback');
  const archive = get('archive');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, interacted = false;
  let stopped = false, hovering = false, inView = false, timer;
  const still = get('still');
  const hero = document.querySelector('.hero');
  const hour = new Date().getHours();
  hero.dataset.hour = hour < 6 || hour >= 21 ? 'night' : hour < 11 ? 'morning' : hour < 17 ? 'day' : 'evening';
  function setQuiet(value) {
    document.body.classList.toggle('quiet',value);
    still.textContent = t(value?'resume':'pause');
    still.setAttribute('aria-pressed',String(value));
    schedule();
  }
  still.onclick = () => setQuiet(!document.body.classList.contains('quiet'));
  document.querySelector('.atmosphere').hidden=false;
  hero.addEventListener('pointermove', e=>{
    if (e.pointerType!=='mouse' || document.body.classList.contains('quiet')) return;
    hero.style.setProperty('--drift',`${(e.clientX/innerWidth-.5)*14}px`);
  });
  hero.onpointerleave=()=>hero.style.setProperty('--drift','0px');
  const listen=get('listen');
  let audio;
  listen.onclick=async()=>{
    try {
      if (!audio) {
        audio=new AudioContext();
        const noise=audio.createBuffer(1,audio.sampleRate*6,audio.sampleRate);
        const data=noise.getChannelData(0);
        for(let i=0;i<data.length;i++) data[i]=Math.random()*2-1;
        const rain=audio.createBufferSource(), filter=audio.createBiquadFilter(), gain=audio.createGain();
        rain.buffer=noise;rain.loop=true;filter.type='lowpass';filter.frequency.value=1450;
        gain.gain.value=.085;rain.connect(filter).connect(gain).connect(audio.destination);rain.start();
      }
      const on=listen.getAttribute('aria-pressed')!=='true';
      if(on) await audio.resume(); else await audio.suspend();
      listen.setAttribute('aria-pressed',String(on));
      listen.lastElementChild.textContent=t(on?'stopRain':'rain');
    } catch {listen.textContent=t('audio');listen.disabled=true;}
  };
  const sides=[document.querySelector('.before'),document.querySelector('.after')];
  function previews(){
    sides.forEach((button,i)=>{
      button.hidden=slides.length<3;
      if(button.hidden)return;
      const item=slides[(index+(i?1:-1)+slides.length)%slides.length];
      const img=button.querySelector('img');
       img.onerror=()=>{img.onerror=null;img.src='/assets/hero-cafe.webp'};
       img.src=localAsset(item.image)||'/assets/hero-cafe.webp';
      button.setAttribute('aria-label',t(i?'next':'previous',{title:item.title}));
      button.onclick=()=>move(i?1:-1);
    });
  }
  function schedule() {
    clearTimeout(timer);
    const running = !stopped && !document.body.classList.contains('quiet') && !hovering && inView && !document.hidden && !document.querySelector('dialog[open]') && slides.length > 1;
    controls.classList.toggle('running', running);
    const paused = stopped || document.body.classList.contains('quiet');
    playback.textContent = paused ? '▶' : 'Ⅱ';
    playback.setAttribute('aria-label', t(paused?'play':'pauseRotation'));
    playback.title = playback.getAttribute('aria-label');
    featuredHost.setAttribute('aria-live', stopped ? 'polite' : 'off');
    if (running) timer = setTimeout(() => render(index + 1), slideDuration);
  }
  function render(n) {
    if (!slides.length) return;
    index = (n + slides.length) % slides.length;
    const card = makeCard(slides[index], true);
    card.querySelector('img').loading = 'eager';
    featuredHost.replaceChildren(card);
    previews();
    get('position').textContent = String(index+1).padStart(2,'0') + ' / ' + slides.length;
    controls.hidden = false;
    controls.classList.remove('running');
    void controls.offsetWidth;
    schedule();
  }
  function move(step) { interacted = true; stopped = true; render(index + step); }
  get('previous').onclick = () => move(-1);
  get('next').onclick = () => move(1);
  playback.onclick = () => {
    interacted = true;
    if(document.body.classList.contains('quiet')) { stopped=false;setQuiet(false); }
    else {stopped = !stopped;schedule();}
  };
  featuredHost.onmouseenter = () => { hovering = true; schedule(); };
  featuredHost.onmouseleave = () => { hovering = false; schedule(); };
  featuredHost.addEventListener('focusin', () => { stopped = true; schedule(); });
  controls.parentNode.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault(); const right = e.key === 'ArrowRight';
    move(right ? 1 : -1); get(right ? 'next' : 'previous').focus();
  });
  let touch, suppressClickUntil = 0;
  featuredHost.addEventListener('touchstart', e => { touch = e.touches.length === 1 ? e.touches[0] : null; }, {passive:true});
  featuredHost.addEventListener('touchend', e => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.clientX;
    const dy = e.changedTouches[0].clientY - touch.clientY;
    touch = null;
    if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5) { suppressClickUntil=Date.now()+350; move(dx<0?1:-1); }
  });
  featuredHost.addEventListener('click', e => { if(Date.now()<suppressClickUntil) e.preventDefault(); },true);
  let dragStart;
  featuredHost.ondragstart=e=>e.preventDefault();
  featuredHost.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse' && e.button===0 && e.target.closest('.story-cover')) dragStart=e.clientX;
  });
  window.addEventListener('pointerup',e=>{
    if(dragStart==null)return;
    const dx=e.clientX-dragStart;dragStart=null;
    if(Math.abs(dx)>48){suppressClickUntil=Date.now()+350;move(dx<0?1:-1);}
  });
  window.addEventListener('pointercancel',()=>{dragStart=null;touch=null});
  reduced.addEventListener('change', () => setQuiet(reduced.matches));
  setQuiet(reduced.matches);
  new MutationObserver(schedule).observe(document.body,{attributes:true,subtree:true,attributeFilter:['open']});
  document.addEventListener('visibilitychange', schedule);
  render(index);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;schedule();},{threshold:.25}).observe(featuredHost);
  } else { inView=true; schedule(); }

  const filter=get('filter');
  function search(){
    const q=filter.value.toLowerCase().trim();
    const found=slides.filter(s=>[s.title,s.author,s.profile].join(' ').toLowerCase().includes(q));
    get('matches').textContent=t('matches',{found:found.length,total:slides.length});
    get('results').replaceChildren(...found.map(s=>{
      const link=document.createElement('a');
      link.href=s.url; link.target='_blank'; link.rel='noopener noreferrer';link.textContent=s.title;
      const info=document.createElement('small'); info.textContent=s.author+' · '+fmtDate(s.date)+' · '+minutes(s.minutes);
      link.append(info);return link;
    }));
  }
  get('archive-open').textContent=t('browse',{count:slides.length});
  get('archive-open').onclick=()=>{filter.value='';search();archive.showModal();schedule();};
  archive.onclose=schedule; filter.oninput=search;

  const writerCard=get('writer-card');
  function openWriter(key) {
    const posts=slides.filter(s=>s.profile?.toLowerCase()===key);
    if(!posts.length)return;
    get('writer-name').textContent=posts[0].author;
    get('writer-total').textContent=t(posts.length===1?'writerOne':'writerMany',{count:posts.length});
    get('writer-link').href='https://dev.to/'+posts[0].profile;
    const more=get('writer-more');
    const show=count=>{
      get('writer-posts').replaceChildren(...posts.slice(0,count).map(s=>{
        const a=document.createElement('a');a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';
        a.textContent=s.title;
        const meta=document.createElement('small');meta.textContent=fmtDate(s.date)+' · '+minutes(s.minutes)+' ↗';
        a.append(meta);return a;
      }));
      more.hidden=posts.length<=count;
    };
    show(3);more.onclick=()=>{show(posts.length);get('writer-posts').children[3]?.focus()};
    writerCard.showModal();get('writer-posts').scrollTop=0;
  }

  // Count distinct contributors, not members or comments. Newest byline wins.
  function showWriters(posts) {
    const writers = new Map();
    for (const post of posts) {
      if (!post.profile) continue;
      const key = post.profile.toLowerCase();
      if (!writers.has(key)) writers.set(key, post);
    }
    const list = get('writers');
    const links = new Map([...list.children].map(li => [li.dataset.profile, li]));
    let i = 0;
    const byName = new Intl.Collator('en', {sensitivity:'base', numeric:true, ignorePunctuation:true});
    const sortName = writer => writer.author.normalize('NFKC').replace(/^[^\p{L}\p{N}]+/u,'') || writer.profile;
    const ordered = [...writers].sort(([a,x],[b,y]) =>
      byName.compare(sortName(x),sortName(y)) || byName.compare(a,b));
    for (const [key, writer] of ordered) {
      const li = links.get(key) || document.createElement('li');
      if (!links.has(key)) {
        li.dataset.profile = key;
        const link = document.createElement('a');
        link.href = 'https://dev.to/' + writer.profile;
        link.target = '_blank'; link.rel = 'noopener noreferrer';
        link.dataset.umamiEvent = 'writer_card';
        link.setAttribute('aria-haspopup','dialog');
        link.onclick=e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();openWriter(key)}};
        const portrait = document.createElement('span');
        portrait.setAttribute('aria-hidden', 'true');
        portrait.className = 'portrait';
        portrait.textContent = Array.from(key)[0].toUpperCase();
        link.append(portrait, document.createElement('span'));
        li.append(link);
      }
      const link = li.firstElementChild;
      link.lastElementChild.textContent = writer.author;
      link.title = writer.author + ' · @' + writer.profile;
      const portrait = link.firstElementChild;
      const previous = portrait.querySelector('img');
      if (previous?.src !== writer.avatar) {
        previous?.remove();
        if (writer.avatar) {
          const img = new Image(64,64);
          img.alt = ''; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer';
          img.onerror = () => img.remove(); img.src = writer.avatar;
          portrait.append(img);
        }
      }
      if (list.children[i] !== li) list.insertBefore(li,list.children[i] || null);
      i++;
    }
    for (const [key,li] of links) if (!writers.has(key)) li.remove();
    get('story-count').textContent = t(posts.length===1?'storyOne':'storyMany',{count:posts.length});
    get('voice-count').textContent = t(writers.size===1?'voiceOne':'voiceMany',{count:writers.size});
    get('voices').hidden = !writers.size;
  }
  showWriters(slides);

  // The bundled catalogue paints immediately. Replace it only after a complete
  // public DEV response; no author credentials, no partial page overwrites.
  const refreshMs = 5 * 60 * 1000;
  let loading = false, refreshed = 0, firstFetch = true;
  function setStorySource(source) {
    controls.dataset.source = source;
    const note = get('story-source');
    note.textContent = t(source);
    note.hidden = false;
  }
  setStorySource('loading');
  async function refreshStories() {
    if (loading || document.hidden || Date.now() - refreshed < refreshMs) return;
    loading = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const articles = new Map();
      for (let page = 1; ; page++) {
        const response = await fetch(`https://dev.to/api/organizations/thethirdcup/articles?per_page=100&page=${page}`, {
          credentials: 'omit', referrerPolicy: 'no-referrer', signal: controller.signal
        });
        if (!response.ok) throw Error('DEV unavailable');
        const batch = await response.json();
        if (!Array.isArray(batch)) throw Error('Unexpected data');
        const before = articles.size;
        for (const a of batch) {
          if (!a.id || !a.title || a.organization?.username !== 'thethirdcup' ||
              !a.url?.startsWith('https://dev.to/thethirdcup/') || !a.user?.username ||
              !Number.isFinite(Date.parse(a.published_at))) throw Error('Invalid article');
          const pick = itemsByUrl.get(a.url);
          articles.set(a.id, {
            id:a.id, title:a.title, url:a.url, author:a.user.name || a.user.username,
            profile:encodeURIComponent(a.user.username), date:a.published_at.slice(0,10),
            avatar:a.user.profile_image_90?.startsWith('https://media2.dev.to/') ? a.user.profile_image_90 : undefined,
            published:Date.parse(a.published_at), minutes:a.reading_time_minutes,
            excerpt:(pick&&lang==='zh-CN'?translate(`home.${pick.event==='story_featured'?'warExcerpt':pick.event==='story_docs'?'docsExcerpt':'testExcerpt'}`):pick?.excerpt) || String(a.description || '').trim(),
            image:pick?.image || (a.cover_image?.startsWith('https://media2.dev.to/') ? a.cover_image : ''),
            imageAlt:pick?.imageAlt,
            event:pick?.event || 'story_carousel', featured:pick?.featured
          });
        }
        if (batch.length < 100) break;
        if (articles.size === before) throw Error('Repeated page');
      }
      if (!articles.size) throw Error('Empty response');
      const current = slides[index];
      const next = [...articles.values()].sort((a,b) => b.published-a.published || b.id-a.id);
      const retained = next.findIndex(s => s.id === current?.id);
      const keep = retained >= 0 && (!firstFetch || interacted || hovering || archive.open || featuredHost.contains(document.activeElement));
      slides = next;
      window.dispatchEvent(new CustomEvent('cafe:posts',{detail:slides}));
      refreshGuests();
      showWriters(slides);
      if (keep) {
        index = retained;
        previews();
        get('position').textContent = String(index+1).padStart(2,'0')+' / '+slides.length;
      } else render(0);
      get('archive-open').textContent = t('browse',{count:slides.length});
      if (archive.open) search();
      firstFetch = false;
      setStorySource('dev');
    } catch {
      setStorySource(firstFetch ? 'snapshot' : 'last-good');
    } finally {
      clearTimeout(timeout); loading = false; refreshed = Date.now();
    }
  }
  refreshStories();
  setInterval(refreshStories, refreshMs + 20000);
  document.addEventListener('visibilitychange', refreshStories);
  window.addEventListener('online', () => { refreshed = 0; refreshStories(); });
  const shelf=document.querySelector('.bookshelf-scroll');
  const shelfControls=document.querySelector('.shelf-controls');
  function alignShelf(){
    shelfControls.hidden=shelf.scrollWidth<=shelf.clientWidth;
    shelfControls.firstElementChild.disabled=shelf.scrollLeft<1;
    shelfControls.lastElementChild.disabled=shelf.scrollLeft+shelf.clientWidth>=shelf.scrollWidth-1;
  }
  shelfControls.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>shelf.scrollBy({left:(i?1:-1)*shelf.clientWidth*.8,behavior:reduced.matches?'instant':'smooth'}));
  shelf.onscroll=alignShelf;window.addEventListener('resize',alignShelf);alignShelf();

  var motion = document.documentElement.classList.contains('has-motion');

  const menu = document.querySelector('.menu');
  const nav = document.querySelector('.site-nav');
  menu.hidden = false;
  function openMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.onclick = () => openMenu(!nav.classList.contains('open'));
  document.addEventListener('click', e => { if (!menu.contains(e.target)) openMenu(false); });
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && nav.classList.contains('open')) {openMenu(false);menu.focus();}
  });
  document.addEventListener('focusin', e => {if (!e.target.closest('.site-header')) openMenu(false);});
  const demo = document.querySelector('.demo');
  demo.hidden = false;
  const modes = demo.querySelectorAll('button');
  const sample = demo.querySelectorAll('p span');
  modes.forEach((btn,i) => btn.onclick = () => {
    modes.forEach(b => b.setAttribute('aria-pressed',String(b === btn)));
    sample[0].hidden = i === 2; sample[1].hidden = i === 0;
  });

  // Reading progress line + scroll-based nav highlight.
  var bar = document.querySelector('.reading-progress-bar');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var targets = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';

    var active = null;
    var probe = y + window.innerHeight * 0.32;
    targets.forEach(function (section) {
      if (section.offsetTop <= probe) active = section;
    });
    navLinks.forEach(function (link) {
      if (active && link.getAttribute('href') === '#' + active.id) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  if (!motion) return;

  var groups = [
    { selector: '#stories .section-heading, #stories .story-card-featured, #stories .story-grid .story-link', stagger: 100 },
    { selector: '#projects .project-visual, #projects .project-copy > *', stagger: 90 },
    { selector: '#bookshelf .wrap > h2, #bookshelf .wrap > p, #bookshelf .shelf-label, #bookshelf .book, #bookshelf .own-book', stagger: 90 },
    { selector: '.footer-support', stagger: 0 },
    { selector: '#community .section-heading, #community .chair-card, #community .community-note', stagger: 90 },
    { selector: '#about .about-inner', stagger: 90 }
  ];

  var items = [];
  groups.forEach(function (group) {
    var nodes = Array.prototype.slice.call(document.querySelectorAll(group.selector));
    nodes.forEach(function (node, index) {
      node.classList.add('revealable');
      if (node.classList.contains('book')) node.classList.add('reveal-book');
      node.style.transitionDelay = Math.min(index, 10) * group.stagger + 'ms';
      items.push(node);
    });
  });

  if (!items.length) return;

  function reveal(el) { el.classList.add('is-visible'); }

  if (typeof window.IntersectionObserver !== 'function') {
    items.forEach(reveal);
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      reveal(entry.target);
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  items.forEach(function (item) { observer.observe(item); });

  window.setTimeout(function () {
    items.forEach(function (item) {
      if (!item.classList.contains('is-visible')) reveal(item);
    });
  }, 4000);
})();
