import {daysInMonth, zodiacFor} from './zodiac.mjs';
import {makeCard} from './card.mjs?v=lazy-png-1';
import {drawWishes, wishThemes} from './wishes.mjs?v=wishes-2';

const $ = id => document.getElementById(id);
const form = $('finder');
const dialog = $('result');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const fields = ['year', 'month', 'day'].map($);
const t = (key, params) => TTC_I18N.t(`zodiac.ui.${key}`, params);
let presentation = null, errorMessage = null, statusKey = null;
function setStatus(key) { statusKey = key; $('status').textContent = key ? t(key) : ''; }
function renderLocale() {
  if (errorMessage) $('error').textContent = t(...errorMessage);
  if (statusKey) setStatus(statusKey);
  if (!presentation) return;
  const {animal, year, month, newYear, previousYear, special} = presentation;
  const name = TTC_I18N.t(`zodiac.animal.${animal.key}`);
  $('result-kicker').textContent = special ? t('special') : TTC_I18N.t('zodiac.result.kicker');
  $('animal-han').textContent = animal.han;
  $('animal-han').hidden = name === animal.han;
  $('animal-name').textContent = name;
  $('animal-birth-year').textContent = t('birth', {animal:name});
  $('animal-description').textContent = TTC_I18N.t(`zodiac.description.${animal.key}`);
  const boundary = $('boundary-note');
  boundary.hidden = month > 2;
  if (!boundary.hidden) {
    const date = new Intl.DateTimeFormat(TTC_I18N.lang, {month:'long',day:'numeric',timeZone:'UTC'})
      .format(new Date(Date.UTC(year, Math.floor(newYear / 100) - 1, newYear % 100)));
    boundary.textContent = t(previousYear ? 'before' : 'after', {year,date});
  }
  $('card-caption').textContent = special ? t('specialCaption') : t('caption', {animal:name});
  $('card').setAttribute('aria-label', t('canvasLabel', {animal:name,wish:wishText}));
}
window.addEventListener('ttc:locale', renderLocale);
let latest = 0;
let current = null;
let wishText = '';
const lastDraw = new Map();

form.hidden = false;
const calendar = $('calendar');
const calendarOption = $('calendar-option');
calendarOption.hidden = calendar.type !== 'date';
function syncCalendar() {
  const [year, month, day] = fields.map(field => field.value.trim());
  calendar.value = /^\d{4}$/.test(year) && /^\d{1,2}$/.test(month) && /^\d{1,2}$/.test(day) && zodiacFor(+year, +month, +day)
    ? `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}` : '';
}
fields.forEach(field => field.addEventListener('input', syncCalendar));
calendarOption.addEventListener('toggle', () => { if (calendarOption.open) syncCalendar(); });
calendar.addEventListener('change', () => {
  if (!calendar.value || !calendar.validity.valid) return;
  const values = calendar.value.split('-');
  fields.forEach((field, i) => { field.value = values[i]; });
  clearError();
});

$('close-result').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  if (dialog.open) return;
  latest++;
  current = null;
  presentation = null;
  $('celebration').replaceChildren();
});

function celebrate(special) {
  if (reduceMotion.matches) return;
  const layer = $('celebration');
  for (let i = 0; i < (special ? 28 : 18); i++) {
    const spark = document.createElement('span');
    const group = i % 2;
    const angle = i * 2.4;
    const radius = 55 + (i * 29) % (special ? 170 : 120);
    spark.style.cssText = `--x:${group ? 78 : 24}%;--y:${group ? 40 : 25}%;--dx:${Math.cos(angle) * radius}px;--dy:${Math.sin(angle) * radius}px;--delay:${group * 150 + (i % 5) * 22}ms`;
    spark.addEventListener('animationend', () => spark.remove(), {once:true});
    layer.append(spark);
  }
}

function clearError() {
  errorMessage = null;
  $('error').hidden = true;
  for (const input of fields) {
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  }
}
function error(key, input, params) {
  errorMessage = [key, params];
  $('error').textContent = t(key, params);
  $('error').hidden = false;
  input.setAttribute('aria-invalid', 'true');
  input.setAttribute('aria-describedby', 'error');
  input.focus();
}
// Send event names only. No form inputs, result or postcard contents.
function track(name) {
  try {
    globalThis.umami?.track(name)?.catch?.(() => {});
  } catch {
    // A blocked or unavailable analytics script must not interrupt the activity.
  }
}

form.addEventListener('input', clearError);
form.addEventListener('submit', async event => {
  event.preventDefault();
  track('zodiac_find_submit');
  clearError();
  const [yearText, monthText, dayText] = fields.map(field => field.value.trim());
  const [year, month, day] = [yearText, monthText, dayText].map(Number);
  if (!/^\d{4}$/.test(yearText) || year < 1901 || year > 2027) return error('year', fields[0]);
  if (!/^\d{1,2}$/.test(monthText) || month < 1 || month > 12) return error('month', fields[1]);
  const result = zodiacFor(year, month, day);
  if (!/^\d{1,2}$/.test(dayText) || !result) return error('day', fields[2], {max:daysInMonth(year, month)});
  const {newYear, previousYear} = result;
  const animal = drawWishes(result.animal, lastDraw.get(result.animal.key));
  const nickname = $('nickname').value.replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]/gu, '').trim().replace(/\s+/gu, ' ');
  const serial = ++latest;
  current = null;
  const special = animal.key === 'goat';
  const preview = $('card');
  preview.getContext('2d')?.clearRect(0, 0, preview.width, preview.height);
  $('download').disabled = $('copy-image').disabled = true;
  $('manual-wish').hidden = true;
  setStatus(null);
  $('celebration').replaceChildren();
  $('reveal-loading').hidden = false;
  $('reveal-content').hidden = $('reveal-actions').hidden = true;
  $('postcard').hidden = true;
  dialog.classList.toggle('special-reveal', special);
  presentation = {animal, year, month, newYear, previousYear, special};
  $('wishes').replaceChildren(...animal.wishes.map((wish, i) => {
    const row = document.createElement('div');
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = `${wishThemes[i][0]} · `;
    const label = document.createElement('span');
    label.lang = 'zh-Hans';
    label.textContent = wishThemes[i][1];
    dt.append(label);
    dd.textContent = wish;
    const zh = document.createElement('dd');
    zh.lang = 'zh-Hans';
    zh.textContent = animal.wishesCn[i];
    row.append(dt, dd, zh);
    return row;
  }));
  const mainWish = `${nickname ? `To ${nickname}:\n` : ''}${animal.wish}\n${animal.cn}`;
  wishText = [mainWish, ...animal.wishes.map((wish, i) => `${wishThemes[i].join(' · ')}\n${wish}\n${animal.wishesCn[i]}`)].join('\n\n');
  $('card-wish-en').textContent = animal.wish;
  $('card-wish-cn').textContent = animal.cn;
  renderLocale();
  if (!dialog.open) dialog.showModal();
  $('reveal-scroll').scrollTop = 0;
  try {
    const [{canvas, getPng}] = await Promise.all([
      makeCard(animal, nickname),
      reduceMotion.matches ? undefined : new Promise(resolve => setTimeout(resolve, 440)),
    ]);
    if (serial !== latest || !dialog.open) return;
    preview.width = canvas.width;
    preview.height = canvas.height;
    preview.getContext('2d').drawImage(canvas, 0, 0);
    current = {getPng, key: animal.key};
    $('postcard').hidden = false;
    $('download').disabled = $('copy-image').disabled = false;
    setStatus('ready');
  } catch (exception) {
    if (serial === latest && dialog.open) setStatus('failed');
    console.error(exception);
  } finally {
    if (serial === latest && dialog.open) {
      const status = statusKey;
      $('status').textContent = '';
      $('reveal-loading').hidden = true;
      $('reveal-content').hidden = $('reveal-actions').hidden = false;
      lastDraw.set(animal.key, animal);
      if (current) {
        track('zodiac_card_generated');
        celebrate(special);
      }
      requestAnimationFrame(() => { if (serial === latest && dialog.open && !$('status').textContent) setStatus(status); });
    }
  }
});

$('download').addEventListener('click', async () => {
  const card = current;
  if (!card) return;
  track('zodiac_download_click');
  const button = $('download');
  button.disabled = true;
  setStatus('prepare');
  try {
    const blob = await card.getPng();
    if (current !== card || !dialog.open) return;
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = `third-cup-${card.key}-2027.png`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
    setStatus('downloaded');
  } catch {
    if (current === card && dialog.open) setStatus('downloadFailed');
  } finally {
    if (current === card && dialog.open) button.disabled = false;
  }
});

$('copy-image').addEventListener('click', async () => {
  const card = current;
  if (!card) return;
  const serial = latest;
  const button = $('copy-image');
  button.disabled = true;
  try {
    if (!navigator.clipboard?.write || !globalThis.ClipboardItem) throw new Error('Image clipboard unavailable');
    // Call write in the click handler; awaiting the PNG first can lose user activation.
    const png = card.getPng();
    png.catch(() => {});
    await navigator.clipboard.write([new ClipboardItem({'image/png': png})]);
    track('zodiac_copy_image_success');
    if (serial === latest) setStatus('copied');
  } catch {
    if (serial === latest) setStatus('copyUnavailable');
  } finally {
    if (current === card && dialog.open) button.disabled = false;
  }
});

$('copy-wish').addEventListener('click', async () => {
  const serial = latest;
  const manual = $('manual-wish');
  try {
    await navigator.clipboard.writeText(wishText);
    track('zodiac_copy_wish_success');
    if (serial !== latest) return;
    manual.hidden = true;
    setStatus('wishCopied');
  } catch {
    if (serial !== latest) return;
    manual.hidden = false;
    manual.value = wishText;
    manual.focus();
    manual.select();
    setStatus('manual');
  }
});
