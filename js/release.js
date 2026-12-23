// Keep the static /latest links usable even when the public GitHub API is unavailable.
(() => {
  const {lang,t}=globalThis.TTC_I18N;
  const repo = 'TheThirdCup/local-translator';
  const releases = `https://github.com/${repo}/releases`;
  const version = document.getElementById('release-version');
  const date = document.getElementById('release-date');
  const notes = document.getElementById('release-notes');
  const download = document.getElementById('release-download');
  const interval = 15 * 60 * 1000;
  let checked = 0;

  async function update() {
    if (document.hidden || Date.now() - checked < interval) return;
    checked = Date.now();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
        credentials: 'omit', referrerPolicy: 'no-referrer', signal: controller.signal
      });
      if (!response.ok) throw Error('No release data');
      const r = await response.json();
      const tag = r.tag_name;
      const published = new Date(r.published_at);
      if (r.draft !== false || r.prerelease !== false || !/^v?\d+\.\d+\.\d+$/.test(tag) ||
          !r.published_at || !Number.isFinite(published.getTime()) || r.html_url !== `${releases}/tag/${tag}`) {
        throw Error('Not a stable release');
      }
      const number = tag.replace(/^v/, '');
      const zip = `Local-Translator-${number}.zip`;
      const url = `${releases}/download/${tag}/${zip}`;
      const ready = r.assets?.some(a => a.name === zip && a.state === 'uploaded' &&
        a.size > 0 && a.browser_download_url === url);
      version.textContent = `v${number}`;
      date.dateTime = r.published_at;
      date.textContent = t('ui.released',{date:published.toLocaleDateString(lang, {
        month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
      })});
      version.hidden = date.hidden = false;
      notes.href = r.html_url;
      notes.textContent = t('ui.whatsNew');
      download.href = ready ? url : r.html_url;
      download.textContent = ready ? t('ui.zip') : t('ui.extension');
    } catch {
      version.hidden = date.hidden = true;
      notes.href = download.href = `${releases}/latest`;
      notes.textContent = t('ui.latest');
      download.textContent = t('ui.extension');
    } finally {
      clearTimeout(timeout);
    }
  }
  update();
  setInterval(update, interval);
  document.addEventListener('visibilitychange', update);
})();
