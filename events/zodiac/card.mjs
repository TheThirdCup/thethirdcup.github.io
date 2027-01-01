import {wishThemes} from './wishes.mjs?v=wishes-2';

export function cardArt(key) {
  return new URL(`./tiles/${key}.png`, import.meta.url).href;
}

const ink = '#6e2923';
const gold = '#a96e37';
const serif = 'Georgia, "Noto Serif CJK SC", "Songti SC", "Noto Sans CJK SC", serif';
const sans = 'system-ui, "Noto Sans CJK SC", "PingFang SC", sans-serif';
const decodedImages = new Map();

async function loadImage(src) {
  if (decodedImages.has(src)) return decodedImages.get(src);
  const image = new Image();
  image.src = src;
  let timer;
  try {
    await Promise.race([image.decode(), new Promise((_, reject) => {
      timer = setTimeout(() => {
        reject(new Error('Image decode timed out'));
        image.removeAttribute('src');
      }, 5000);
    })]);
    decodedImages.set(src, image);
    return image;
  } finally {
    clearTimeout(timer);
  }
}

function center(ctx, value, y, size, limit, family = serif, color = ink) {
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 ${size}px ${family}`;
  const width = ctx.measureText(value).width;
  if (width > limit) ctx.font = `600 ${Math.floor(size * limit / width)}px ${family}`;
  ctx.fillText(value, 540, y, limit);
}

function wrap(ctx, value, width) {
  const lines = [''];
  for (const word of value.split(' ')) {
    const last = lines.length - 1;
    const next = [lines[last], word].filter(Boolean).join(' ');
    if (lines[last] && ctx.measureText(next).width > width) lines.push(word);
    else lines[last] = next;
  }
  return lines;
}

export async function makeCard(animal, nickname) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  const special = animal.key === 'goat';
  const [art, logo] = await Promise.all([
    loadImage(cardArt(animal.key)),
    loadImage(new URL('../../assets/logo.jpg', import.meta.url).href),
  ]);

  const paper = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  paper.addColorStop(0, special ? '#fff1cc' : '#fff4dc');
  paper.addColorStop(.48, '#f9ebcd');
  paper.addColorStop(1, special ? '#e7c382' : '#efdbb5');
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#8b4f1614';
  for (let i = 0; i < 6400; i++) {
    const x = (i * 727 + Math.floor(i * i / 33)) % 1080;
    const y = (i * 997 + Math.floor(i * i / 17)) % canvas.height;
    ctx.fillRect(x, y, 1 + i % 4, 1);
  }
  ctx.strokeStyle = ink;
  ctx.lineWidth = 3;
  ctx.strokeRect(35, 35, 1010, canvas.height - 70);
  ctx.strokeStyle = gold;
  ctx.lineWidth = special ? 8 : 2;
  ctx.strokeRect(48, 48, 984, canvas.height - 96);
  if (special) {ctx.lineWidth = 2; ctx.strokeRect(62, 62, 956, canvas.height - 124);}
  for (const [x, y] of [[65,65],[1015,65],[65,canvas.height-65],[1015,canvas.height-65]]) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4);
    ctx.fillStyle = special ? gold : ink;
    ctx.fillRect(-11, -11, 22, 22); ctx.restore();
  }
  const brandX = 540, brandY = 112, radius = 44;
  ctx.save();
  ctx.beginPath();
  ctx.arc(brandX, brandY, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(logo, brandX - radius, brandY - radius, radius * 2, radius * 2);
  ctx.restore();
  ctx.beginPath();
  ctx.arc(brandX, brandY, radius + 3, 0, Math.PI * 2);
  ctx.strokeStyle = gold;
  ctx.lineWidth = 2;
  ctx.stroke();
  center(ctx, 'T H E  T H I R D  C U P', 183, 23, 870, sans);
  center(ctx, special ? 'ZODIAC YEAR · SPECIAL EDITION' : 'LUNAR NEW YEAR · 2027', 211, 19, 870, sans);
  // Fit the complete tile, including its original calligraphy plaque.
  const scale = Math.min(870 / art.naturalWidth, 550 / art.naturalHeight);
  const width = art.naturalWidth * scale, height = art.naturalHeight * scale;
  const left = (canvas.width - width) / 2, top = 251;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(art, left, top, width, height);
  ctx.strokeStyle = gold;
  ctx.lineWidth = special ? 4 : 2;
  ctx.strokeRect(left - 5, top - 5, width + 10, height + 10);
  const text = '#45251e';
  const paragraph = (value, y, size) => {
    ctx.font = `600 ${size}px ${sans}`;
    const lines = wrap(ctx, value, 900);
    lines.forEach((line, i) => center(ctx, line, y + i * 48, size, 900, sans, text));
    return y + (lines.length - 1) * 48;
  };
  center(ctx, animal.name, 890, 76, 890);
  center(ctx, special ? (nickname ? `It’s your zodiac year, ${nickname}!` : 'It’s your zodiac year!') : (nickname ? `To ${nickname}` : 'A wish for you'), 951, 42, 900);
  const mainEnd = paragraph(animal.wish, 1016, 42);
  center(ctx, animal.cn, mainEnd + 56, 44, 900, sans, text);
  ctx.fillStyle = gold;
  ctx.fillRect(114, 1166, 852, 2);
  center(ctx, 'Three Wishes for 2027 · 新年三愿', 1230, 41, 900, sans, text);
  wishThemes.forEach(([en, zh], i) => {
    const y = 1314 + i * 174;
    center(ctx, `${en} · ${zh}`, y, 33, 900, sans);
    const end = paragraph(animal.wishes[i], y + 46, 39);
    center(ctx, animal.wishesCn[i], end + 45, 40, 900, sans, text);
  });
  center(ctx, 'YEAR OF THE GOAT · 丁未羊年 · 2027', 1848, 29, 880, sans);
  let png;
  return {canvas, getPng() {
    return png ??= new Promise((resolve, reject) => {
      canvas.toBlob(value => value ? resolve(value) : reject(new Error('PNG unavailable')), 'image/png');
    }).catch(error => {
      png = undefined;
      throw error;
    });
  }};
}
