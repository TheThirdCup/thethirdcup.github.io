(() => {
  'use strict';
  const {lang,t,html}=globalThis.TTC_I18N;
  const label=key=>html(`library.${key}`);

  function setupShelf() {
    const shelf = document.querySelector('#bookshelf .book-shelf');
    if (!shelf || !window.HTMLDialogElement || document.querySelector('#tc-reading-card')) return;

    const related = new Map([
      ['Tao_Te_Ching', ['The Third Cup: Less Is More', 'https://dev.to/thethirdcup/the-third-cup-less-is-more-2005']],
      ['The_Art_of_War', ['AI, Ego & The Art of War · Preview', 'https://dev.to/thethirdcup/something-new-is-brewing-ai-ego-the-art-of-war-992']],
      ['Thirty-Six_Stratagems', ['The Thirty-Six Stratagems · Series', 'https://dev.to/xulingfeng/series/41202']]
    ]);
    const card = document.createElement('dialog');
    card.id = 'tc-reading-card';
    card.setAttribute('aria-labelledby', 'tc-book-title');
    card.innerHTML = `
      <div class="tc-slip">
        <form method="dialog"><span class="tc-number"></span>
          <button aria-label="${label('return')}" autofocus>×</button>
        </form>
        <span class="tc-chinese" lang="zh"></span>
        <h2 id="tc-book-title"></h2>
         <a class="tc-wiki" target="_blank" rel="noopener noreferrer">${label('wiki')}</a>
         <div class="tc-pair"><span>${label('from')}</span>
          <a target="_blank" rel="noopener noreferrer"></a>
        </div>
      </div>`;
    document.body.append(card);
    const pair = card.querySelector('.tc-pair');
    const link = pair.querySelector('a');
    const shelfLabel = document.querySelector('#bookshelf p.shelf-label');
    if (shelfLabel) shelfLabel.textContent = t('library.hint');

    let selected;
    shelf.querySelectorAll('a.book').forEach((book, index) => {
      book.setAttribute('aria-haspopup', 'dialog');
      book.setAttribute('aria-controls', card.id);
      book.addEventListener('click', event => {
        // Keep modified clicks and the no-script links pointing to Wikipedia.
        if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        selected = book;
        book.classList.add('tc-pulled');
        card.style.setProperty('--cloth', getComputedStyle(book).getPropertyValue('--cloth') || '#75432c');
        card.querySelector('.tc-number').textContent = t('library.number',{number:String(index + 1).padStart(2, '0')});
        card.querySelector('.tc-chinese').textContent = lang==='zh-CN'?'':book.querySelector('.book-zh').textContent;
        card.querySelector('h2').textContent = book.querySelector(lang==='zh-CN'?'.book-zh':'.book-en').textContent;
        card.querySelector('.tc-wiki').href = book.href;
        const story = related.get(book.pathname.split('/').pop());
        pair.hidden = !story;
        if (story) {
          link.textContent = `${story[0]} ↗`;
          link.href = story[1];
        } else {
          link.removeAttribute('href');
          link.textContent = '';
        }
        card.showModal();
      });
    });
    card.addEventListener('click', event => {
      if (event.target === card) card.close();
    });
    card.addEventListener('close', () => {
      selected.classList.remove('tc-pulled');
      selected.focus({ preventScroll: true });
    });
  }

  function setupNotebook() {
    const machine = document.querySelector('.origins figure');
    const source = machine?.querySelector('a[href]');
    if (!source || machine.classList.contains('tc-notebook')) return;

    // Verbatim excerpts from Half-Protocol v3.4.8, Record 36, [Self-audit].
    const entries = [t('library.entry0'),t('library.entry1')];
    machine.classList.add('tc-notebook');
    machine.innerHTML = `
      <figcaption>Half-Protocol <span>v3.4.8</span></figcaption>
      <div class="tc-screen">
        <button type="button" class="tc-wake" aria-controls="tc-console">
          <span aria-hidden="true">⏻</span> ${label('wake')}
        </button>
        <div id="tc-console" hidden>
          <div class="tc-status">${label('audit')} <span></span></div>
           <div class="tc-transcript"><blockquote tabindex="0" aria-label="${label('transcript')}"></blockquote></div>
          <div class="sr-only" role="status" aria-atomic="true"></div>
          <div class="tc-keys">
             <button type="button" class="tc-next"><span aria-hidden="true">→</span> <span>${label('nextShort')}</span></button>
             <button type="button" class="tc-close" aria-label="${label('close')}"><span aria-hidden="true">×</span> ${label('closeShort')}</button>
          </div>
        </div>
      </div>
      <div class="tc-deck" aria-hidden="true"></div>`;
    source.textContent = t('library.sourceShort');
    source.setAttribute('aria-label',t('library.source'));
    machine.querySelector('.tc-keys').prepend(source);
    const wake = machine.querySelector('.tc-wake');
    const panel = machine.querySelector('#tc-console');
    const next = panel.querySelector('.tc-next');
    const output = panel.querySelector('blockquote');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let page = 0;
    let timer;
    function updateOverflow() {
      output.parentElement.classList.toggle('tc-more',output.scrollHeight-output.clientHeight-output.scrollTop>2);
    }
    output.addEventListener('scroll',updateOverflow,{passive:true});
    if(typeof ResizeObserver==='function')new ResizeObserver(updateOverflow).observe(output);

    function show(index) {
      clearTimeout(timer);
      page = index;
      output.scrollTop = 0;
      const text = entries[page];
      const count = `0${page + 1} / 02`;
      panel.querySelector('.tc-status span').textContent = count;
      panel.querySelector('[role="status"]').textContent = `${count}. ${text}`;
      next.setAttribute('aria-label',t(page?'library.first':'library.next'));
      next.firstElementChild.textContent = page ? '↶' : '→';
      next.lastElementChild.textContent = t(page?'library.firstShort':'library.nextShort');
      // Keep the final line breaks in the layout so the keys never move while typing.
      const typed = document.createTextNode('');
      const remaining = document.createElement('span');
      remaining.className = 'tc-remaining';
      output.replaceChildren(typed, remaining);
      let position = 0;
      function type() {
        position = reduced.matches || document.body.classList.contains('quiet') ? text.length : position + 1;
        typed.data = text.slice(0, position);
        remaining.dataset.rest = text.slice(position);
        if (position < text.length) timer = setTimeout(type, 24);
      }
      type();
      updateOverflow();
    }

    function closeLid() {
      clearTimeout(timer);
      panel.hidden = true;
      wake.hidden = false;
      machine.classList.remove('tc-awake');
      wake.focus({ preventScroll: true });
    }

    wake.addEventListener('click', () => {
      wake.hidden = true;
      panel.hidden = false;
      machine.classList.add('tc-awake');
      show(0);
      next.focus({ preventScroll: true });
    });
    next.addEventListener('click', () => show(1 - page));
    panel.querySelector('.tc-close').addEventListener('click', closeLid);
    panel.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeLid();
    });
  }

  function init() {
    setupShelf();
    setupNotebook();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
