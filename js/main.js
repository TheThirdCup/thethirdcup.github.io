// The Third Cup — minimal, dependency-free enhancements.
// Kept intentionally small; the site works without JavaScript.

(function () {
  'use strict';

  // Mark external links so they can be styled/behaved on consistently.
  var externalLinks = document.querySelectorAll('a[target="_blank"]');
  externalLinks.forEach(function (link) {
    link.setAttribute('rel', 'noopener noreferrer');
  });

  // Highlight the nav item matching the section currently in view.
  if (!('IntersectionObserver' in window)) return;

  var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var sections = links
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if (!sections.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (link) {
        var active = link.getAttribute('href') === '#' + entry.target.id;
        if (active) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(function (section) { observer.observe(section); });
})();
