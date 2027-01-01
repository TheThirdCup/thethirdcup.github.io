// Keep the static release links usable when the public GitHub API is unavailable.
(() => {
  const {lang,t}=globalThis.TTC_I18N;
  const interval = 15 * 60 * 1000;
  const confirmedVersions = new Map();
  let checked = 0;

  async function updateProject({repo, prefix, beta}) {
    const releases = `https://github.com/${repo}/releases`;
    const version = document.getElementById(`${prefix}release-version`);
    const date = document.getElementById(`${prefix}release-date`);
    const notes = document.getElementById(`${prefix}release-notes`);
    const download = document.getElementById(`${prefix}release-download`);
    if (!version || !date || !notes || !download) return;
    const fallback = beta ? releases : `${releases}/latest`;
    const fallbackNotes = t(beta ? 'home.betaReleases' : 'ui.latest');
    const fallbackDownload = t(beta ? 'home.betaReleases' : 'ui.extension');
    const tagPattern = beta ? /^v?\d+\.\d+\.\d+-beta\.\d+$/ : /^v?\d+\.\d+\.\d+$/;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const endpoint = beta ? 'releases?per_page=30' : 'releases/latest';
      const response = await fetch(`https://api.github.com/repos/${repo}/${endpoint}`, {
        cache: 'no-cache', credentials: 'omit', referrerPolicy: 'no-referrer', signal: controller.signal
      });
      if (!response.ok) throw Error('No release data');
      const data = await response.json();
      const releasesToCheck = beta ? (Array.isArray(data) ? data : []) : [data];
      const [r] = releasesToCheck.filter(r => r?.draft === false && r.prerelease === beta &&
        typeof r.tag_name === 'string' && tagPattern.test(r.tag_name) &&
        typeof r.published_at === 'string' && Number.isFinite(Date.parse(r.published_at)) &&
        r.html_url === `${releases}/tag/${r.tag_name}`)
        .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at));
      if (!r) throw Error('No matching release');
      const tag = r.tag_name;
      const number = tag.replace(/^v/, '');
      const zip = `Local-Translator-${number}.zip`;
      const url = `${releases}/download/${tag}/${zip}`;
      const ready = !beta && Array.isArray(r.assets) && r.assets.some(a => a?.name === zip && a.state === 'uploaded' &&
        Number.isSafeInteger(a.size) && a.size > 0 && a.browser_download_url === url);
      version.textContent = `v${number}`;
      date.dateTime = r.published_at;
      date.textContent = t('ui.released',{date:new Date(r.published_at).toLocaleDateString(lang, {
        month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
      })});
      confirmedVersions.set(repo, version.textContent);
      version.hidden = date.hidden = false;
      notes.href = r.html_url;
      notes.textContent = t('ui.whatsNew');
      download.href = ready ? url : r.html_url;
      download.textContent = beta ? t('home.relayCurrentRelease') : ready ? t('ui.zip') : fallbackDownload;
    } catch {
      const confirmed = confirmedVersions.get(repo);
      version.hidden = date.hidden = !confirmed;
      if (confirmed) version.textContent = `${confirmed} · ${t('ui.releaseStale')}`;
      notes.href = download.href = fallback;
      notes.textContent = fallbackNotes;
      download.textContent = fallbackDownload;
    } finally {
      clearTimeout(timeout);
    }
  }

  async function update() {
    if (document.hidden || Date.now() - checked < interval) return;
    checked = Date.now();
    await Promise.all([
      updateProject({repo: 'TheThirdCup/local-translator', prefix: '', beta: false}),
      updateProject({repo: 'TheThirdCup/cup-relay', prefix: 'relay-', beta: true}),
    ]);
  }
  update();
  setInterval(update, interval);
  document.addEventListener('visibilitychange', update);
})();
