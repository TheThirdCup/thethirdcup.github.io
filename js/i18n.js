(() => {
  'use strict';
  const readBundle = doc => JSON.parse(doc.getElementById('ttc-messages').textContent);
  let locale = readBundle(document);
  const t = (key, params = {}) => (locale.messages[key] ?? key).replace(/\{([A-Za-z][\w]*)\}/g,
    (match, name) => Object.hasOwn(params, name) ? String(params[name]) : match);
  const html = (key, params) => t(key,params).replace(/[&<>"']/g, x => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
  globalThis.TTC_I18N = Object.freeze({get lang(){return locale.lang;}, t, html});
  let request = 0;
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('.ttc-language a[hreflang]');
    if (!link) return;
    const target = new URL(link.href);
    if (target.origin !== location.origin) return;
    target.hash = location.hash;
    if (!document.querySelector('#finder')) {
      link.href = target.href;
      return;
    }
    if (target.pathname === location.pathname) return;
    event.preventDefault();
    const current = ++request;
    switchZodiac(target,link.hreflang,link.closest('.ttc-language'),current).catch(() => {
      if (current !== request) return;
      // A broken or unavailable translation must not discard the visitor's input.
      for (const note of document.querySelectorAll('[data-i18n-switch-status]')) note.textContent = t('common.switchFailed');
      link.href = target.href;
    });
  });

  const pages = new Map();
  async function switchZodiac(target, language, activeControl, current) {
    let translated = pages.get(target.pathname);
    if (!translated) {
      const response = await fetch(target.pathname, {credentials:'same-origin', signal:AbortSignal.timeout(5000)});
      if (!response.ok) throw Error('Translation unavailable');
      translated = new DOMParser().parseFromString(await response.text(), 'text/html');
    }
    if (current !== request) return;
    const next = readBundle(translated);
    const translatedControl = translated.querySelector('.ttc-language');
    if (!translated.querySelector('#finder') || !translatedControl || next.lang !== language || !next.messages) throw Error('Wrong translation page');
    const changes = [...document.querySelectorAll('[data-i18n],[data-i18n-attr]')].map(node => {
      const attrs = (node.dataset.i18nAttr ?? '').split(';').filter(Boolean).map(pair => pair.split(':'));
      return {node, text:node.dataset.i18n, attrs};
    });
    for (const {text, attrs} of changes) {
      if (text && typeof next.messages[text] !== 'string') throw Error('Missing translation');
      for (const [name,key] of attrs) {
        if (!['aria-label','alt','placeholder','title'].includes(name) || typeof next.messages[key] !== 'string') throw Error('Invalid translated attribute');
      }
    }
    pages.set(target.pathname,translated);
    locale = next;
    document.documentElement.lang = next.lang;
    document.title = translated.title;
    for (const {node,text,attrs} of changes) {
      if (text) node.textContent = t(text);
      for (const [name,key] of attrs) node.setAttribute(name,t(key));
    }
    for (const selector of ['meta[name="description"]','link[rel="canonical"]']) {
      const node = document.querySelector(selector), replacement = translated.querySelector(selector);
      if (node && replacement) node.replaceWith(replacement.cloneNode(true));
    }
    for (const link of document.querySelectorAll('a[data-ttc-route]')) {
      const other=[...translated.querySelectorAll('a[data-ttc-route]')].find(a=>
        a.dataset.ttcRoute===link.dataset.ttcRoute&&a.hash===link.hash);
      if(other)link.setAttribute('href',other.getAttribute('href'));
    }
    for (const control of document.querySelectorAll('.ttc-language')) {
      control.querySelector('[data-ttc-current]').textContent = translatedControl.querySelector('[data-ttc-current]').textContent;
      for (const link of control.querySelectorAll('a[hreflang]')) {
        if (link.hreflang === next.lang) link.setAttribute('aria-current','page');
        else link.removeAttribute('aria-current');
      }
      control.open = false;
    }
    for (const note of document.querySelectorAll('[data-i18n-switch-status]')) note.textContent = '';
    activeControl.querySelector('summary').focus({preventScroll:true});
    history.replaceState(history.state, '', target.pathname + target.hash);
    window.dispatchEvent(new Event('ttc:locale'));
  }
})();
