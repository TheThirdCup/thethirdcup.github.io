// The Third Cup — minimal, dependency-free enhancements.
// The site works fully without JavaScript; motion is opt-in via .has-motion.

(function () {
  'use strict';

  var externalLinks = document.querySelectorAll('a[target="_blank"]');
  externalLinks.forEach(function (link) {
    link.setAttribute('rel', 'noopener noreferrer');
  });

  // Render stories from the data file. Cards are optional enhancement — if
  // this script or the data file is missing, the DEV link is still available.
  var stories = window.TTC_STORIES || [];
  var featuredHost = document.getElementById('stories-featured');
  var secondaryHost = document.getElementById('stories-secondary');

  function fmtDate(iso) {
    var parts = String(iso).split('-');
    if (parts.length !== 3) return iso;
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[parseInt(parts[1], 10) - 1] + ' ' + parseInt(parts[2], 10) + ', ' + parts[0];
  }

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
    img.src = story.image;
    img.alt = story.imageAlt || story.title;
    img.width = 1200;
    img.height = 630;
    img.loading = 'lazy';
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
    meta.textContent = story.author + ' · ' + fmtDate(story.date);
    body.appendChild(title);
    body.appendChild(excerpt);
    body.appendChild(meta);

    card.appendChild(cover);
    card.appendChild(body);
    return card;
  }

  stories.forEach(function (story) {
    var host = story.featured ? featuredHost : secondaryHost;
    if (host) host.appendChild(makeCard(story, !!story.featured));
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
