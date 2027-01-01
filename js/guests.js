// A shared daily edition, without visitor tracking or a server-side database.
const guestDay = now => Math.floor((now + 8 * 3600000) / 86400000);
function guestEdition(posts, now = Date.now(), retained = []) {
  const day = guestDay(now);
  const cutoff = (day - 3) * 86400000 - 8 * 3600000;
  const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  const authors = new Map();
  for (const post of posts) {
    const key = post.profile?.toLowerCase();
    if (!key || key === 'xulingfeng' || !post.url) continue;
    if (!authors.has(key)) authors.set(key, new Map());
    authors.get(key).set(post.url, post);
  }
  const all = [...authors.keys()].sort(compare);
  const eligible = p => (p.published ?? Date.parse(p.date)) < cutoff;
  const list = key => [...authors.get(key).values()].sort((a,b) => compare(a.url,b.url));
  const veteran = all.filter(k => list(k).some(eligible));
  const lineup = veteran.slice();
  if (lineup.length < 2) lineup.push(...all.filter(k => !veteran.includes(k)));
  // Two seats per day; stable author order makes each turn independent of post volume.
  const offset = (2 * day) % (lineup.length || 1);
  const order = lineup.slice(offset).concat(lineup.slice(0,offset));
  const daily = order.slice(0,2).map((key,i) => {
    const older = list(key).filter(eligible);
    const choices = older.length ? older : list(key);
    return choices[Math.floor((2 * day + i) / lineup.length) % choices.length];
  });
  // Manual rounds also include new writers. Exhaust older posts per author first.
  const ring = order.concat(all.filter(k => !order.includes(k)));
  const available = new Map([...authors.values()].flatMap(a => [...a.values()]).map(p => [p.id ?? p.url, p]));
  const kept = retained.map(p => available.get(p.id ?? p.url));
  const preserved = kept.length > 0 && kept.length === daily.length && kept.every(Boolean) &&
    new Set(kept.map(p => p.profile.toLowerCase())).size === kept.length;
  const showing = preserved ? kept : daily;
  const queues = new Map(ring.map(key => {
    const queue = list(key).sort((a,b) => Number(eligible(b))-Number(eligible(a)));
    const pos = queue.findIndex(p => showing.includes(p));
    return [key, queue.slice(pos+1).concat(queue.slice(0,pos+1))];
  }));
  let cursor = daily.length;
  let current = showing;
  function next(banner) {
    const excluded = new Set(current.map(p => p.url));
    const picks = [];
    for (const avoidBanner of [true,false]) {
      for (let i=0; i<ring.length && picks.length<2; i++) {
        const key = ring[cursor++ % ring.length];
        if (picks.some(p=>p.profile.toLowerCase()===key)) continue;
        const queue = queues.get(key);
        const pos = queue.findIndex(p=>!excluded.has(p.url) && (!avoidBanner || p.url!==banner));
        if (pos<0) continue;
        const [post] = queue.splice(pos,1);
        queue.push(post); picks.push(post);
      }
    }
    if (picks.length===daily.length) current=picks;
    return current;
  }
  return {day, showing, preserved, next, canRotate: showing.length>0 &&
    [...authors.values()].filter(a=>[...a.values()].some(p=>!showing.includes(p))).length >= showing.length};
}
