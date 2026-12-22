(() => {
  if (location.hostname !== 'thethirdcup.github.io') return;
  const script = document.createElement('script');
  script.src = 'https://cloud.umami.is/script.js';
  script.dataset.websiteId = '5ee65ec0-00da-4eff-bb31-c3b1ecf6635d';
  script.dataset.excludeSearch = 'true';
  script.dataset.excludeHash = 'true';
  document.head.append(script);
})();
