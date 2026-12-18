// The Third Cup — minimal, dependency-free enhancements.
// The site works fully without JavaScript; motion is opt-in via .has-motion.

(function () {
  'use strict';

  // Mark external links so they can be styled/behaved on consistently.
  var externalLinks = document.querySelectorAll('a[target="_blank"]');
  externalLinks.forEach(function (link) {
    link.setAttribute('rel', 'noopener noreferrer');
  });

  var motion = document.documentElement.classList.contains('has-motion');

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

  // Scroll reveal: mark elements, then reveal once when they enter view.
  var groups = [
    { selector: '#about .wrap.narrow > *', stagger: 90 },
    { selector: '#stories .wrap.narrow > *', stagger: 90 },
    { selector: '#projects .wrap > h2, #projects .wrap > p, #projects .card', stagger: 100 },
    { selector: '#community .wrap > h2, #community .wrap > p, #community .link-card', stagger: 100 },
    { selector: '#join .wrap.narrow > *', stagger: 90 },
    { selector: '#bookshelf .wrap > h2, #bookshelf .wrap > p, #bookshelf .shelf-label, #bookshelf .book, #bookshelf .own-book', stagger: 90 },
    { selector: '#support .support-inner a', stagger: 0 },
    { selector: '#contribute .wrap > h2, #contribute .wrap > p, #contribute .contribute-list, #contribute .story-seeds, #contribute .wrap > .btn', stagger: 90 }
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

  var reveal = function (el) {
    el.classList.add('is-visible');
  };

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

  // Safety net: never leave content hidden if observation misfires.
  window.setTimeout(function () {
    items.forEach(function (item) {
      if (!item.classList.contains('is-visible')) reveal(item);
    });
  }, 4000);
})();
