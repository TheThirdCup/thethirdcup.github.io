(() => {
  'use strict';
  const counter = document.getElementById('coffee');
  if (!counter || counter.querySelector('.cup-menu')) return;

  const ledger = 'https://dev.to/xulingfeng/24-cups-36-seats-the-bartenders-ledger-40aj';
  // The Guest Book defines the names and drinks. Keywords only guide editorial pairings.
  const menu = [
    ['Latte', 'Alex', 2, "Alex was the first one through the door. He likes lattes, sits at the stool by the bar, doesn't talk much.", /\b(ai|llms?|agents?|models?|hallucinations?)\b/i],
    ['Espresso', 'P', 0, "Drinks half, sits half an hour, leaves. Sometimes there's a note left on the table.", /\b(observ\w*|testing|checks?|errors?|logs?|evidence|questions?|notice\w*)\b/i],
    ['Long Black', 'Lena', 5, "She also played a few games of chess with me. She won every time. I lost badly, every time.", /\b(chess|strategy|thinking|decisions?|leadership|less is more|trade-offs?)\b/i],
    ['Americano', 'Derek', 1, 'He ordered a single-origin pour-over once, then settled into americanos. He always glances at that corner table.', /\b(business|companies|company|manag\w*|roles?|teams?|meetings?|projects?)\b/i],
    ['Pour-over', 'Mark', 3, "I put a pour-over in front of him. He didn't touch it, just slid a bill under the cup and left.", /\b(develop\w*|engineering|bugs?|code|skills?|deploy\w*|debug\w*|automation)\b/i],
    ['Flat White', 'Leo', 4, 'Leo was the last one I got to know. He likes flat whites.', /\b(clients?|people|community|customers?|listen\w*|stories|conversation\w*|collaborat\w*)\b/i]
  ];

  // Draw the tableware in a common perspective, with a different glaze for each cup.
  const saucer = `<path fill="#d2ae81" d="M12 82Q17 99 70 100Q121 99 130 82Z"/>
    <ellipse cx="71" cy="82" rx="59" ry="13" fill="#fff5db"/>
    <ellipse cx="71" cy="82" rx="53" ry="10" fill="none" stroke="#b78244" stroke-width="1"/>
    <ellipse cx="71" cy="83" rx="36" ry="7" fill="#b98862" stroke="none"/>`;
  const art = [
    `${saucer}<path fill="#ffe8c2" fill-rule="evenodd" d="M91 54C121 41 123 75 92 74ZM95 59C114 51 112 69 95 68Z"/>
      <path fill="url(#cup-glaze-0)" d="M40 49Q42 82 52 84Q66 89 84 84Q95 80 97 49Z"/>
      <path fill="none" stroke="#a95928" d="M42 60Q69 70 95 60M50 80Q68 86 87 80"/>
      <ellipse cx="68.5" cy="49" rx="28.5" ry="8" fill="#fff8df"/>
      <ellipse cx="68.5" cy="50" rx="24" ry="5.5" fill="#c67e35"/>
      <path fill="#4e281c" stroke="none" d="M46 50Q58 42 88 50Q79 57 46 50"/>
      <path fill="#975031" d="M15 80C17 70 34 69 31 78S14 88 15 80ZM16 82Q19 77 25 78L30 74"/>`,
    `${saucer}<path fill="#c2d3ce" fill-rule="evenodd" d="M98 40C138 26 132 72 96 70ZM101 47C124 37 121 61 100 63Z"/>
      <path fill="url(#cup-glaze-1)" d="M30 33L38 77Q42 90 92 84Q99 83 100 75L106 33Z"/>
      <path stroke="#426d70" d="M33 47Q70 61 103 47M34 51Q70 65 102 51M39 77Q69 87 99 77"/>
      <ellipse cx="68" cy="33" rx="38" ry="11" fill="#fff9e9"/>
      <ellipse cx="68" cy="34" rx="33" ry="8" fill="#532912"/>
      <path stroke="#dc9f5f" d="M40 34Q59 24 86 30M88 37l5-1"/>`,
    `${saucer}<path fill="#ce7049" fill-rule="evenodd" d="M103 45C139 32 137 71 100 71ZM106 51C129 43 127 63 104 65Z"/>
      <path fill="url(#cup-glaze-2)" d="M22 39Q25 75 51 82L52 85Q68 89 84 85L85 82Q111 73 112 39Z"/>
      <path fill="none" stroke="#f9c892" d="M26 54Q66 73 108 54M41 75Q67 84 94 75"/>
      <ellipse cx="67" cy="39" rx="45" ry="14" fill="#fff5e2"/>
      <ellipse cx="67" cy="40" rx="40" ry="11" fill="#bc7137"/>
      <path fill="#fff3d8" stroke="none" d="M67 49C55 45 29 41 43 36Q49 44 62 44Q40 31 56 34Q59 42 67 43Q75 42 78 34Q94 31 72 44Q85 44 91 36C105 41 79 45 67 49M67 41C52 34 62 29 67 34C72 29 82 34 67 41"/>`,
    `<path d="M86 48C135 38 119 85 91 77" stroke="#713b24" stroke-width="7"/>
      <path d="M86 48C135 38 119 85 91 77" stroke="#d8975c" stroke-width="3"/>
      <path fill="#f9e8cb" d="M33 46L54 51 35 82Q30 94 68 96Q107 95 102 83L84 51 99 46Z"/>
      <path fill="url(#cup-glaze-3)" d="M47 69Q68 75 91 69L99 84Q101 92 68 93Q34 91 39 83Z"/>
      <ellipse cx="69" cy="69" rx="22" ry="4" fill="#81401c"/>
      <path fill="#ae6233" d="M47 47H90V55Q68 62 47 55Z"/>
      <path fill="#f5e1b7" d="M27 20L51 47Q68 53 85 47L109 20Z"/>
      <path d="M41 24L56 44M54 26L63 46M68 27V47M82 26L74 46M96 23L81 44" stroke="#bf8960"/>
      <ellipse cx="68" cy="20" rx="41" ry="8" fill="#fff2d3"/><ellipse cx="68" cy="21" rx="34" ry="5" fill="#61341e"/>
      <path d="M52 66L43 83" stroke="#fff5dd" stroke-width="3"/>`,
    `${saucer}<path fill="#578071" fill-rule="evenodd" d="M34 44C-2 35 4 73 40 72ZM31 51C9 45 15 64 36 65Z"/>
      <path fill="url(#cup-glaze-4)" d="M31 40Q34 76 58 82V85Q75 90 93 85V82Q117 74 119 40Z"/>
      <path fill="none" stroke="#f4d397" d="M34 54Q74 70 116 54M57 81Q75 85 94 81"/>
      <ellipse cx="75" cy="40" rx="44" ry="12" fill="#f9dcaa"/>
      <ellipse cx="75" cy="40" rx="39" ry="9.5" fill="#c37a3e"/>
      <path fill="#fff6df" stroke="none" d="M75 48C60 43 48 40 55 36Q60 32 75 38Q90 32 95 36C102 40 90 43 75 48"/>`,
    `<path fill="#475261" fill-rule="evenodd" d="M100 35C140 20 136 69 100 67ZM103 43C128 31 123 61 103 59Z"/>
      <path fill="url(#cup-glaze-5)" d="M30 30L35 83Q38 96 95 91Q103 90 104 82L108 30Z"/>
      <path fill="#cf9d56" d="M35 77Q72 88 104 77L103 83Q72 95 35 83Z"/>
      <ellipse cx="69" cy="30" rx="39" ry="10" fill="#ffe8be"/>
      <ellipse cx="69" cy="31" rx="34" ry="7" fill="#371e15"/>
      <path fill="none" stroke="#d58b48" d="M39 32Q55 24 93 29M90 34L95 33"/>
      <path stroke="#f2cc88" fill="none" d="M57 62L69 48L81 62ZM64 62L74 53L84 62Z"/>
      <circle cx="80" cy="49" r="3" fill="#f2cc88" stroke="none"/>`
  ];
  const glazes = [['fff8e0','d1a471'], ['e7f0ea','79a7a8'], ['ee9b6b','9f4128'],
    ['a94e20','361e19'], ['759684','274f46'], ['515f6a','222c39']];
  function drawing(i) {
    const [light, dark] = glazes[i];
    const y = [39,20,23,0,25,18][i];
    return `<svg aria-hidden="true" viewBox="0 0 144 108" fill="none" stroke="#563723" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">
      <defs><linearGradient id="cup-glaze-${i}"><stop stop-color="#${dark}"/><stop offset=".24" stop-color="#${light}"/><stop offset="1" stop-color="#${dark}"/></linearGradient></defs>
      <ellipse cx="75" cy="94" rx="51" ry="6" fill="#946034" opacity=".17" stroke="none"/>
      ${y ? `<g transform="translate(70 ${y})"><path class="cup-steam" stroke="#926445" d="M-10 0c6-6-7-7-1-14M0 -2c7-6-6-8 1-15M10 0c5-5-6-6 0-11"/></g>` : ''}
      ${art[i]}</svg>`;
  }

  counter.setAttribute('aria-labelledby', 'cup-heading');
  counter.innerHTML = `<h2 id="cup-heading">Six Regulars. Six Cups.</h2>
    <p>Different temperaments, different coffees.</p>
    <div class="cup-menu">${menu.map(([drink, name, artIndex]) => `
      <button type="button" class="cup-choice" aria-haspopup="dialog">${drawing(artIndex)}
        <strong>${drink}</strong><span>${name}</span></button>`).join('')}</div>
    <div class="cup-foot">Pick a cup for a story. <a href="${ledger}" target="_blank" rel="noopener noreferrer">Meet the regulars ↗</a></div>
    <aside class="after-hours" hidden><time>4:01 AM</time> Still open? <em>Sit. I’ll boil the water. ☕</em></aside>
    <dialog class="cup-ticket" aria-labelledby="cup-order">
      <button type="button" class="cup-close" aria-label="Close receipt" autofocus>×</button>
      <div class="cup-brand">The Third Cup</div>
      <h3 id="cup-order"></h3>
      <p class="usual"></p><blockquote class="ledger-line"></blockquote>
      <a class="ledger-credit" href="${ledger}" target="_blank" rel="noopener noreferrer">The Bartender’s Ledger ↗</a>
      <div class="cup-result" aria-live="polite" aria-atomic="true">
        <p class="cup-theme"></p><h4></h4><p class="cup-meta"></p><p class="cup-excerpt"></p>
      </div>
      <div class="cup-actions"><a target="_blank" rel="noopener noreferrer">Read story ↗</a>
        <button type="button">Another cup</button></div>
    </dialog>`;
  const note = counter.querySelector('.after-hours');
  function checkClock() {
    const now = new Date();
    note.hidden = now.getHours() !== 4 || now.getMinutes() !== 1;
    setTimeout(checkClock, 60000 - now.getSeconds()*1000 - now.getMilliseconds());
  }
  checkClock();
  const ticket = counter.querySelector('dialog');
  const read = ticket.querySelector('.cup-actions a');
  const again = ticket.querySelector('.cup-actions button');
  const served = new Set();
  let posts = [], current, choice;

  function serve() {
    const [drink, name, , detail, keywords] = choice;
    ticket.querySelector('h3').textContent = `1 × ${drink}`;
    ticket.querySelector('.usual').textContent = `${name}’s usual.`;
    ticket.querySelector('.ledger-line').textContent = detail;
    const alternatives = posts.filter(post => post.url !== current);
    const pool = alternatives.length ? alternatives : posts;
    let fresh = pool.filter(post => !served.has(post.url));
    if (!fresh.length) {
      served.clear();
      fresh = pool;
    }
    const matches = fresh.filter(post => keywords.test(`${post.title} ${post.excerpt || ''}`));
    const picks = matches.length ? matches : fresh;
    const post = picks[Math.floor(Math.random() * picks.length)];
    current = post?.url;
    if (post) {
      served.add(current);
      read.href = current;
    } else read.removeAttribute('href');
    read.hidden = !post;
    again.hidden = posts.length < 2;
    ticket.querySelector('.cup-theme').textContent = !post ? '' : matches.length ? 'A story for you' : 'A surprise pick';
    ticket.querySelector('h4').textContent = post?.title || 'No stories on the counter just yet.';
    ticket.querySelector('.cup-meta').textContent = [post?.author || post?.profile,
      Number(post?.minutes) > 0 && `${post.minutes} min read`].filter(Boolean).join(' · ');
    ticket.querySelector('.cup-excerpt').textContent = post?.excerpt || '';
    ticket.scrollTop = 0;
  }

  function update(data) {
    if (!Array.isArray(data)) return;
    const unique = new Map();
    for (const post of data) {
      if (post?.title && /^https?:\/\//i.test(post.url)) unique.set(post.url, post);
    }
    posts = [...unique.values()];
    if (ticket.open && !unique.has(current)) serve();
    again.hidden = posts.length < 2;
  }
  update(window.CAFE_POSTS);
  window.addEventListener('cafe:posts', event => update(event.detail));
  counter.querySelectorAll('.cup-choice').forEach((button, i) => {
    button.addEventListener('click', () => {
      choice = menu[i];
      serve();
      ticket.showModal();
    });
  });
  again.addEventListener('click', serve);
  ticket.querySelector('.cup-close').addEventListener('click', () => ticket.close());
  ticket.addEventListener('click', event => {
    if (event.target !== ticket) return;
    const r = ticket.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) ticket.close();
  });
})();
