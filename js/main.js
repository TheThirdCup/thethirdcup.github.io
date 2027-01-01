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
  const itemsById = new Map(stories.filter(s => s.id != null).map(s => [s.id, s]));
  const storyKey = s => s.id ?? s.url;
  function pickExcerpt(pick, fallback) {
    const key = pick?.excerptKey;
    const localized = lang === 'zh-CN' && key && translate(key);
    return (localized && localized !== key ? localized : pick?.excerpt) || fallback;
  }
  let slides = catalog.map(s => {
    const pick = itemsById.get(s.id) || itemsByUrl.get(s.url);
    return {...s,...pick,excerpt:pickExcerpt(pick,s.excerpt)};
  });
  const get = id => document.getElementById(id);
  const round = get('another-round');
  let edition, manual = false, showing = [];
  const cardFields = ['url','title','profile','author','avatar','image','imageAlt','excerpt','date','minutes','featured','event'];
  const sameCard = (a,b) => a && b && cardFields.every(key => a[key] === b[key]);
  function guestCards(posts) {
    return posts.length !== showing.length || posts.some((p,i) => !sameCard(p,showing[i]))
      ? posts.map(p => makeCard({...p,event:'guest_story'},false)) : null;
  }
  function displayGuests(posts, cards) {
    if (cards) secondaryHost.replaceChildren(...cards);
    showing = posts;
    get('guest-table').hidden = !posts.length;
    round.hidden = !edition.canRotate;
  }
  function prepareGuests(posts) {
    const now = Date.now();
    const keep = edition?.day === guestDay(now) && manual;
    const fresh = guestEdition(posts,now,keep ? showing : []);
    const cards = guestCards(fresh.showing);
    return () => {
      edition = fresh;
      manual = fresh.preserved;
      displayGuests(fresh.showing,cards);
    };
  }
  prepareGuests(slides)();
  round.onclick = () => {
    if (!edition.canRotate) return;
    manual = true;
    const posts = edition.next(slides[index]?.url);
    displayGuests(posts,guestCards(posts));
  };
  function checkDate() {
    if (document.hidden) return;
    if (guestDay(Date.now()) !== edition.day) prepareGuests(slides)();
    updateLight();
  }
  document.addEventListener('visibilitychange',checkDate);
  setInterval(checkDate,60000);
  const controls = get('reader-controls');
  const slideDuration = 5000;
  controls.style.setProperty('--slide-duration', slideDuration + 'ms');
  const playback = get('playback');
  const archive = get('archive');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, interacted = false, userQuiet = false, displayedStory;
  let stopped = false, hovering = false, inView = false, timer;
  const still = get('still');
  const hero = document.querySelector('.hero');
  function updateLight() {
    const hour = new Date().getHours();
    hero.dataset.hour = hour < 6 || hour >= 21 ? 'night' : hour < 11 ? 'morning' : hour < 17 ? 'day' : 'evening';
  }
  updateLight();
  const quiet = () => reduced.matches || userQuiet;
  function applyQuiet() {
    const value = quiet();
    document.body.classList.toggle('quiet',value);
    still.textContent = t(value?'resume':'pause');
    still.setAttribute('aria-pressed',String(value));
    still.disabled = reduced.matches;
    if (value) hero.style.setProperty('--drift','0px');
    schedule();
  }
  still.onclick = () => {
    if (reduced.matches) return;
    userQuiet = !userQuiet; applyQuiet();
  };
  document.querySelector('.atmosphere').hidden=false;
  hero.addEventListener('pointermove', e=>{
    if (e.pointerType!=='mouse' || quiet()) return;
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
    const paused = stopped || quiet();
    const running = !paused && !hovering && inView && !document.hidden && !document.querySelector('dialog[open]') && slides.length > 1;
    controls.classList.toggle('running', running);
    playback.textContent = paused ? '▶' : 'Ⅱ';
    playback.setAttribute('aria-label', t(paused?'play':'pauseRotation'));
    playback.setAttribute('aria-disabled',String(quiet()));
    playback.title = playback.getAttribute('aria-label');
    featuredHost.setAttribute('aria-live', paused ? 'polite' : 'off');
    if (running) timer = setTimeout(() => render(index + 1), slideDuration);
  }
  function prepareFeatured(story) {
    if (displayedStory && storyKey(story) === storyKey(displayedStory) && sameCard(story,displayedStory)) return () => {};
    const card = makeCard(story,true);
    return () => {
      const focused = document.activeElement;
      const old = featuredHost.firstElementChild;
      if (displayedStory && storyKey(story) === storyKey(displayedStory)) {
        // Keep the story and byline anchors themselves, including keyboard focus.
        for (const [i, link] of [...card.children].entries()) {
          const target = old.children[i];
          for (const attr of ['href','data-umami-event']) {
            if (link.hasAttribute(attr)) target.setAttribute(attr,link.getAttribute(attr));
            else target.removeAttribute(attr);
          }
          target.replaceChildren(...link.childNodes);
        }
      } else {
        const focusTarget = old?.contains(focused) ? card.children[focused.classList.contains('byline') ? 1 : 0] : null;
        featuredHost.replaceChildren(card);
        focusTarget?.focus({preventScroll:true});
      }
      displayedStory = story;
    };
  }
  function updateReader() {
    previews();
    get('position').textContent = String(index+1).padStart(2,'0') + ' / ' + slides.length;
    controls.hidden = false;
    controls.classList.remove('running');
    void controls.offsetWidth;
    schedule();
  }
  function render(n) {
    if (!slides.length) return;
    index = (n + slides.length) % slides.length;
    prepareFeatured(slides[index])();
    updateReader();
  }
  function move(step) { interacted = true; stopped = true; render(index + step); }
  get('previous').onclick = () => move(-1);
  get('next').onclick = () => move(1);
  playback.onclick = () => {
    if (quiet()) return;
    interacted = true;
    stopped = !stopped;
    schedule();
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
  reduced.addEventListener('change', applyQuiet);
  applyQuiet();
  new MutationObserver(schedule).observe(document.body,{attributes:true,subtree:true,attributeFilter:['open']});
  document.addEventListener('visibilitychange', schedule);
  render(index);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;schedule();},{threshold:.25}).observe(featuredHost);
  } else { inView=true; schedule(); }

  const filter=get('filter');
  function setText(node,text) {
    if (node.textContent !== text) node.textContent = text;
  }
  function syncStoryLinks(host, entries, fallback) {
    const old = [...host.children];
    const byKey = new Map(old.map(link => [link.dataset.storyId,link]));
    const active = document.activeElement;
    const activeIndex = old.indexOf(active);
    const scroll = host.scrollTop;
    entries.forEach(({key, url, title, meta},i) => {
      let link = byKey.get(key);
      if (!link) {
        link = document.createElement('a');
        link.target = '_blank'; link.rel = 'noopener noreferrer';
        link.dataset.storyId = key;
        link.append(document.createElement('span'),document.createElement('small'));
      }
      if (link.getAttribute('href') !== url) link.href = url;
      setText(link.firstElementChild,title);
      setText(link.lastElementChild,meta);
      if (host.children[i] !== link) host.insertBefore(link,host.children[i] || null);
      byKey.delete(key);
    });
    for (const link of byKey.values()) link.remove();
    host.scrollTop = scroll;
    if (activeIndex >= 0) {
      const target = active.parentNode === host ? active : host.children[Math.min(activeIndex,entries.length-1)] || fallback;
      if (document.activeElement !== target) target.focus({preventScroll:target === active});
    }
  }
  const storyLink = (s, prefix = '', suffix = '') => ({
    key:String(storyKey(s)), url:s.url, title:s.title,
    meta:prefix+fmtDate(s.date)+(s.minutes ? ' · '+minutes(s.minutes) : '')+suffix
  });
  function prepareSearch(posts){
    const q = filter.value.toLowerCase().trim();
    const found = posts.filter(s=>[s.title,s.author,s.profile].join(' ').toLowerCase().includes(q));
    const entries = found.map(s => storyLink(s,s.author+' · '));
    const matches = t('matches',{found:found.length,total:posts.length});
    return () => {
      setText(get('matches'),matches);
      syncStoryLinks(get('results'),entries,filter);
    };
  }
  const search = () => prepareSearch(slides)();
  get('archive-open').textContent=t('browse',{count:slides.length});
  get('archive-open').onclick=()=>{filter.value='';search();archive.showModal();schedule();};
  archive.onclose=schedule; filter.oninput=search;

  const writerCard=get('writer-card'), more=get('writer-more');
  const closeWriter = writerCard.querySelector('form button');
  let writerKey, writerExpanded;
  function prepareWriter(catalog) {
    const posts = catalog.filter(s => s.profile?.toLowerCase() === writerKey);
    if (!posts.length) {
      const priorIndex = [...get('writers').children].findIndex(li => li.dataset.profile === writerKey);
      return () => {
        writerCard.close();
        const writers = get('writers').children;
        (writers[Math.min(priorIndex,writers.length-1)]?.firstElementChild || get('archive-open')).focus();
      };
    }
    const {author,profile} = posts[0];
    const total = t(posts.length===1?'writerOne':'writerMany',{count:posts.length});
    const entries = posts.slice(0,writerExpanded ? posts.length : 3).map(s => storyLink(s,'',' ↗'));
    return () => {
      setText(get('writer-name'),author);
      setText(get('writer-total'),total);
      get('writer-link').href = 'https://dev.to/'+profile;
      syncStoryLinks(get('writer-posts'),entries,closeWriter);
      const hideMore = writerExpanded || posts.length <= 3;
      if (hideMore && document.activeElement === more) closeWriter.focus({preventScroll:true});
      more.hidden = hideMore;
    };
  }
  function openWriter(key) {
    if (!slides.some(s => s.profile?.toLowerCase() === key)) return;
    writerKey = key; writerExpanded = false;
    prepareWriter(slides)();
    writerCard.showModal();get('writer-posts').scrollTop=0;
  }
  more.onclick = () => {
    writerExpanded = true;
    prepareWriter(slides)();
    get('writer-posts').children[3]?.focus();
  };

  // Count distinct contributors, not members or comments. Newest byline wins.
  function prepareWriters(posts) {
    const writers = new Map();
    for (const post of posts) {
      if (!post.profile) continue;
      const key = post.profile.toLowerCase();
      if (!writers.has(key)) writers.set(key, post);
    }
    const byName = new Intl.Collator('en', {sensitivity:'base', numeric:true, ignorePunctuation:true});
    const sortName = writer => writer.author.normalize('NFKC').replace(/^[^\p{L}\p{N}]+/u,'') || writer.profile;
    const ordered = [...writers].sort(([a,x],[b,y]) =>
      byName.compare(sortName(x),sortName(y)) || byName.compare(a,b));
    const storyCount = t(posts.length===1?'storyOne':'storyMany',{count:posts.length});
    const voiceCount = t(writers.size===1?'voiceOne':'voiceMany',{count:writers.size});
    return () => showWriters(ordered,storyCount,voiceCount);
  }
  function showWriters(ordered,storyCount,voiceCount) {
    const list = get('writers');
    const links = new Map([...list.children].map(li => [li.dataset.profile, li]));
    let i = 0;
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
      link.href = 'https://dev.to/' + writer.profile;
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
      links.delete(key);
      i++;
    }
    for (const li of links.values()) li.remove();
    setText(get('story-count'),storyCount);
    setText(get('voice-count'),voiceCount);
    get('voices').hidden = !ordered.length;
  }
  prepareWriters(slides)();

  // The bundled catalogue paints immediately. Replace it only after a complete
  // public DEV response; no author credentials, no partial page overwrites.
  const refreshMs = 5 * 60 * 1000;
  const pageSize = 100, maxPages = 20;
  const pageDrift = Symbol('DEV page drift');
  let loading = false, refreshed = 0, firstFetch = true, partial = false;
  function setStorySource(source) {
    controls.dataset.source = source;
    const note = get('story-source');
    note.textContent = t(source);
    note.hidden = false;
  }
  setStorySource('loading');
  function normalizeArticle(a) {
    const user = a?.user;
    if (!Number.isSafeInteger(a?.id) || a.id <= 0 || typeof a.title !== 'string' || !a.title.trim() ||
        a.organization?.username !== 'thethirdcup' || typeof a.url !== 'string' ||
        !/^https:\/\/dev\.to\/thethirdcup\/[\w%-]+$/.test(a.url) ||
        typeof user?.username !== 'string' || !/^[\w-]+$/.test(user.username) ||
        (user.name != null && typeof user.name !== 'string') ||
        typeof a.published_at !== 'string' || !/^\d{4}-\d{2}-\d{2}T/.test(a.published_at) ||
        !Number.isFinite(Date.parse(a.published_at)) ||
        (a.reading_time_minutes != null && (!Number.isSafeInteger(a.reading_time_minutes) || a.reading_time_minutes < 0))) {
      throw Error('Invalid article');
    }
    const devImage = value => typeof value === 'string' && value.startsWith('https://media2.dev.to/') ? value : undefined;
    const pick = itemsById.get(a.id) || itemsByUrl.get(a.url);
    const cover = devImage(a.cover_image);
    return {
      id:a.id, title:a.title.trim(), url:a.url, author:user.name?.trim() || user.username,
      profile:user.username, date:a.published_at.slice(0,10), avatar:devImage(user.profile_image_90),
      published:Date.parse(a.published_at), minutes:a.reading_time_minutes,
      excerpt:pickExcerpt(pick,typeof a.description === 'string' ? a.description.trim() : ''),
      image:cover || pick?.image, imageAlt:cover ? undefined : pick?.imageAlt,
      event:pick?.event || 'story_carousel', featured:pick?.featured
    };
  }
  async function readDevStories(signal) {
    async function readPage(page) {
      signal.throwIfAborted();
      const response = await fetch(`https://dev.to/api/organizations/thethirdcup/articles?per_page=${pageSize}&page=${page}`, {
        credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', signal
      });
      if (!response.ok) throw Error('DEV unavailable');
      const batch = await response.json();
      signal.throwIfAborted();
      if (!Array.isArray(batch) || batch.length > pageSize) throw Error('Unexpected data');
      return batch.map(normalizeArticle);
    }
    const articles = new Map(), urls = new Set();
    let firstIds;
    for (let page = 1; page <= maxPages; page++) {
      const batch = await readPage(page);
      if (page === 1) firstIds = batch.map(a => a.id);
      for (const article of batch) {
        if (articles.has(article.id) || urls.has(article.url)) {
          if (page > 1) throw pageDrift;
          throw Error('Duplicate articles');
        }
        articles.set(article.id,article);
        urls.add(article.url);
      }
      if (batch.length < pageSize) {
        if (!articles.size) throw Error('Empty response');
        if (page > 1) {
          // DEV supplies offset pages, not a snapshot token. Reject visible drift
          // instead of advertising a collection that may have skipped an article.
          const head = await readPage(1);
          if (head.length !== firstIds.length || head.some((a,i) => a.id !== firstIds[i])) throw pageDrift;
        }
        return [...articles.values()].sort((a,b) => b.published-a.published || b.id-a.id);
      }
    }
    throw Error('Too many pages');
  }
  async function refreshStories() {
    if (loading || document.hidden || Date.now() - refreshed < refreshMs) return;
    loading = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      let next;
      try {
        next = await readDevStories(controller.signal);
      } catch (error) {
        if (error === pageDrift) {
          // Try once more within the same timeout in case the list has settled.
          try { next = await readDevStories(controller.signal); } catch { /* keep the current catalogue */ }
        }
      }
      if (!next) {
        setStorySource(partial ? 'story-partial' : firstFetch ? 'snapshot' : 'last-good');
        return;
      }
      const current = displayedStory || slides[index];
      const retained = current ? next.findIndex(s => storyKey(s) === storyKey(current) ||
        (current.id == null && s.url === current.url)) : -1;
      const keep = retained >= 0 && (!firstFetch || interacted || hovering || archive.open || featuredHost.contains(document.activeElement));
      const nextIndex = keep ? retained : 0;
      let updates;
      try {
        const featured = prepareFeatured(next[nextIndex]);
        const browse = t('browse',{count:next.length});
        updates = [prepareGuests(next), prepareWriters(next), featured, updateReader,
          () => setText(get('archive-open'),browse)];
        if (archive.open) updates.push(prepareSearch(next));
        if (writerCard.open) updates.push(prepareWriter(next));
      } catch {
        setStorySource(partial ? 'story-partial' : 'story-render-failed');
        return;
      }
      slides = next;
      index = nextIndex;
      partial = false;
      for (const update of updates) {
        try { update(); } catch (error) {
          partial = true;
          console.warn('Unable to update a story view.',error);
        }
      }
      firstFetch = false;
      setStorySource(partial ? 'story-partial' : 'dev');
      window.dispatchEvent(new CustomEvent('cafe:posts',{detail:slides}));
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
  shelfControls.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>shelf.scrollBy({left:(i?1:-1)*shelf.clientWidth*.8,behavior:quiet()?'instant':'smooth'}));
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
