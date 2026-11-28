import '@fontsource/instrument-serif/400.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/manrope/800.css';
import './styles.css';
import './addons.css';
import { LEADERS, STORIES, WA, WA_CUSTOM, SHOP, CAT_ROWS } from './content.js';
import { initAddons } from './addons.js';
// Set VIDEO_SRC = 'hero.mp4' to scrub your own video on scroll instead of the placeholder.
const VIDEO_SRC = '';
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
scrollTo(0, 0);
const $ = s => document.querySelector(s);
const cv = $('#bg'), ctx = cv.getContext('2d'), vid = $('#bgv');
const clamp = x => Math.min(1, Math.max(0, x)), ease = t => 1 - Math.pow(1 - t, 3);
let W, H; function size(){ W = cv.width = innerWidth; H = cv.height = innerHeight; }
addEventListener('resize', size); size();
if (VIDEO_SRC) { vid.src = VIDEO_SRC; vid.style.display = 'block'; cv.style.display = 'none'; }
const progress = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };

function draw(t){
  ctx.fillStyle = '#09090a'; ctx.fillRect(0, 0, W, H);
  const cx = W / 2, cy = H * (0.62 - t * 0.2), R = Math.max(W, H);
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.55); g.addColorStop(0, 'rgba(224,179,65,.16)'); g.addColorStop(1, 'rgba(9,9,10,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 46; i++) { const r = ((i / 46 + t * 0.5) % 1) * R * 0.9; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.strokeStyle = 'rgba(224,179,65,' + (1 - r / (R * 0.9)) * 0.28 + ')'; ctx.lineWidth = i % 5 ? 1 : 2.5; ctx.stroke(); }
}

// LEADERS and STORIES imported from ./content.js
const CHURCH = {
  ytChannelId: '',   // paste the YouTube channel ID (starts with UC) to show the live stream and videos on the site
  ytUrl: 'https://www.youtube.com/@yourchurch',
  tiktokUrl: 'https://www.tiktok.com/@yourchurch'
};
const SERMONS = [];
// WA imported from ./content.js
const ICONS = {
 ball:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8l3.5 2.5-1.3 4.1H9.8L8.5 10.5zM12 8V3M15.5 10.5L20 9M14.2 14.6l2.8 3.6M9.8 14.6L7 18.2M8.5 10.5L4 9', bball:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3v18M5.5 5.5c3 3 3 10 0 13M18.5 5.5c-3 3-3 10 0 13',
 shirt:'M8 3l-5 3 2 4 3-1v12h8V9l3 1 2-4-5-3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z', boot:'M4 4h6v7l9 3c2 .7 2 4 0 4H4zM4 15h16M7 8h3M7 11h3', shoe:'M3 15c0-2 1-3 3-3l4-1 3 3h5c2 0 3 1 3 3v2H3zM10 11L9 8M3 18h18',
 cap:'M5 14a7 7 0 0 1 14 0M3 14h18M15 14l5 3', bag:'M6 8h12l1 12H5zM9 8V6a3 3 0 0 1 6 0v2', dumbbell:'M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12', tag:'M3 12l9-9h9v9l-9 9zM16 8h.01', pen:'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',
 pin:'M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11zM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
 cross:'M12 3v18M6 9h12', notes:'M9 18V6l10-2v12M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM19 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
 pray:'M12 21V9M12 9c-2.5-3.5-6-3-6 .5V15c0 3 3 6 6 6M12 9c2.5-3.5 6-3 6 .5V15c0 3-3 6-6 6', basket:'M3 11h18l-2 9H5zM8 11a4 4 0 0 1 8 0M10 15v2M14 15v2',
 star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z', book:'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM12 7v6M9.5 9.5h5',
 heart:'M12 20.5s-8-4.9-8-11A4.5 4.5 0 0 1 12 6.8 4.5 4.5 0 0 1 20 9.5c0 6.1-8 11-8 11z', sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2',
 person:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4.5 3.5-7.5 8-7.5s8 3 8 7.5', people:'M8 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM16 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM2 21c0-3.5 2.7-6 6-6s6 2.5 6 6M10 21c0-3.5 2.7-6 6-6s6 2.5 6 6',
 live:'M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7.5 7.5a6 6 0 0 0 0 9M16.5 7.5a6 6 0 0 1 0 9M4.5 4.5a10 10 0 0 0 0 15M19.5 4.5a10 10 0 0 1 0 15', video:'M3 6h18v12H3zM10 9v6l5-3z',
 quote:'M7 7h4v4c0 3-1 5-4 6M15 7h4v4c0 3-1 5-4 6', speech:'M4 5h16v11H9l-5 4z', candle:'M12 2c2 2.5 2 4 0 6-2-2-2-3.5 0-6zM9 10h6v11H9z', tent:'M3 20L12 4l9 16zM12 20v-7'
};
// each card gets cover artwork that matches its subject (swap for real photos later)
const ICON_BY = {'Jerseys':'shirt','Boots':'boot','Balls':'ball','Shin guards':'shirt','Basketballs':'bball','Court shoes':'shoe','Kits':'shirt','Accessories':'bag',
 'Running shoes':'shoe','Gym wear':'dumbbell','Caps':'cap','Bags':'bag','Custom jersey':'shirt','Team kits':'people','Names and numbers':'pen','Meet the owner':'person','Find the shop':'pin','Opening hours':'clock',
 'Coach Brian Okello':'quote','Sharon Nambi':'quote','David Kyagulanyi':'quote','Weekend deals':'tag','Team discounts':'people','New arrivals':'star','School kits':'shirt','Mr. Joseph Ssemakula':'person','Custom jerseys':'shirt','Caps and more':'cap'};
const icon = t => '<svg class="ph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="' + (ICONS[ICON_BY[t]] || ICONS.cross) + '"/></svg>';
const MODS = [
 {t:'Football',href:'#/p/football',a:'See all football gear',c:[['Jerseys','Club and national shirts in every size.',0,'#/c/jerseys'],['Boots','Firm ground and turf, Nike and Adidas.',0,'#/c/boots'],['Balls','Match and training balls.',0,'#/c/balls'],['Shin guards','Guards, socks and keeper gloves.',0,'#/c/guards']]},
 {t:'Basketball',href:'#/p/basketball',a:'See all basketball gear',c:[['Basketballs','Indoor and outdoor, all sizes.',0,'#/c/bballs'],['Court shoes','Grip and ankle support.',0,'#/c/courtshoes'],['Kits','Jerseys and shorts, ready to play.',0,'#/c/bkits'],['Accessories','Headbands, sleeves and bags.',0,'#/c/bacc']]},
 {t:'Running and gym',href:'#/p/training',a:'See running and gym gear',c:[['Running shoes','Light, cushioned, built for distance.',0,'#/c/running'],['Gym wear','Tops, shorts and tracksuits.',0,'#/c/gymwear'],['Caps','Caps for the sun and for style.',0,'#/c/caps'],['Bags','Kit bags and backpacks.',0,'#/c/bags']]},
 {t:'Custom',href:'#/c/custjersey',a:'See custom designs',c:[['Custom jerseys','Pick a design, add name and number.',0,'#/c/custjersey'],['Team kits','Full sets for schools and clubs.',0,'#/c/custkit'],['Caps and more','Custom caps, hoodies and bags.',0,'#/c/custmore']]},
 {t:'The shop',href:'#/p/visit',a:'Visit the shop',c:[['Meet the owner','The person behind Victory Sports Hub.',0,'#/leader/0'],['Find the shop','Arua Park Plaza, Kampala.',0,'#/p/visit'],['Opening hours','Open every day.',0,'#/p/visit']]},
 {t:'Customers',k:'story',href:'#/p/customers',a:'More customer stories',c:STORIES.map(x => [x.n, x.q, 1])},
 {t:'Deals',href:'#/p/deals',a:'See all deals',c:[['Weekend deals','New offers every Friday.'],['Team discounts','Save when you order for a squad.'],['New arrivals','Fresh stock this week.'],['School kits','Bulk orders for schools.']]}
];
MODS.forEach(m => {
  const a = document.createElement('article'); a.className = 'mod';
  a.innerHTML = '<div class="strip">' + m.c.map((c, i) => {
    const h = c[3] || (m.k ? '#/' + m.k + '/' + i : m.href), ext = /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '';
    return '<a class="card" href="' + h + '"' + ext + ' style="--a:' + (145 + (i * 19) % 50) + 'deg">' + icon(c[0]) + (c[2] ? '<i class="av">' + c[0][0] + '</i>' : '') + '<b>' + c[0] + '</b><span>' + c[1] + '</span><i class="gl"></i></a>';
  }).join('') + '</div><div class="acts"><button class="btn nx" type="button" aria-label="More cards">&rsaquo;</button><a class="btn" href="' + m.href + '">' + m.a + '</a><button class="btn skip" type="button">Skip scroll</button></div>';
  $('#modstage').append(a);
});
function sizeMods(){
  const ov = [...document.querySelectorAll('.strip')].some(x => x.scrollWidth > x.clientWidth + 4);
  $('#mods').style.height = MODS.length * 100 + 'vh';
  document.querySelectorAll('.mod').forEach(m => { const x = m.querySelector('.strip'); m.querySelector('.nx').style.display = x.scrollWidth > x.clientWidth + 4 ? '' : 'none'; });
}
let lw = innerWidth; sizeMods(); addEventListener('resize', () => { if (innerWidth !== lw) { lw = innerWidth; sizeMods(); } }); if (document.fonts) document.fonts.ready.then(sizeMods);
addEventListener('load', sizeMods);

const GL = [[240,190,70],[255,214,120],[255,170,60],[224,150,60],[255,236,170],[200,160,70],[255,190,100],[235,200,90]]; // glow colour per module
const panels = [...document.querySelectorAll('.mod')], N = panels.length, cards = panels.map(p => [...p.querySelectorAll('.card')]),
  strips = panels.map(p => p.querySelector('.strip')), lastSp = panels.map(() => 0);
let introDone = false; setTimeout(() => { introDone = true; }, 2600);
const dotsEl = $('#dots'); MODS.forEach(() => dotsEl.append(document.createElement('i')));
const dots = [...dotsEl.children];
panels.forEach((p, i) => { const c = GL[i % GL.length].join(','); p.style.setProperty('--g1', 'rgba(' + c + ',.95)'); p.style.setProperty('--g2', 'rgba(' + c + ',.7)'); });
const glows = cards.map(row => row.map(c => c.querySelector('.gl')));
const nudged = panels.map(() => false);
function nudge(i){   // first arrival: the row bounces to the side and comes back in steps, so people see there is more
  const st = strips[i]; if (st.scrollWidth <= st.clientWidth + 8 || st.scrollLeft > 4) return;
  const steps = [[90, 380], [14, 300], [52, 260], [0, 320]]; let k = 0, from = 0, t0 = 0, bail = false;
  st._stop = () => { bail = true; };
  const tick = t => {
    if (bail) return; if (!t0) t0 = t;
    const to = steps[k][0], p = Math.min(1, (t - t0) / steps[k][1]), e = 1 - Math.pow(1 - p, 3);
    st.scrollLeft = from + (to - from) * e;
    if (p < 1) requestAnimationFrame(tick); else if (++k < steps.length) { from = to; t0 = 0; requestAnimationFrame(tick); }
  };
  setTimeout(() => requestAnimationFrame(tick), 350);
}
let heroEnd = 0, modsH = 0;
const measure = () => { const mm = $('#mods'); heroEnd = mm.offsetTop; modsH = mm.offsetHeight; };
measure(); addEventListener('load', measure); addEventListener('resize', () => setTimeout(measure, 60)); if (document.fonts) document.fonts.ready.then(measure);
let cur = 0;
(function render(){
  const vh = innerHeight, h = clamp(scrollY / Math.max(1, heroEnd - vh)), m = clamp((scrollY - heroEnd) / Math.max(1, modsH - vh));
  cur += (h * 0.55 + m * 0.45 - cur) * 0.12;
  draw(cur);
  const hn = $('#name');
  hn.style.opacity = 1 - clamp((h - 0.25) / 0.3); hn.style.visibility = h > 0.6 ? 'hidden' : 'visible';
  hn.style.transform = 'translateY(' + (-h * 40) + 'vh)';
  $('#mark').classList.toggle('on', h > 0.78); $('#hbar').classList.toggle('on', h > 0.78);
  document.documentElement.style.setProperty('--blur', (clamp(m * 14) * 26) + 'px');
  const a = clamp(m) * N, WW = 0.36, S = t => t * t * (3 - 2 * t), T = b => clamp((a - b + WW) / (2 * WW));
  panels.forEach((p, i) => {
    const et = i === 0 ? clamp(a / 0.5) : T(i), xt = i === N - 1 ? clamp((a - (N - 0.5)) / 0.5) : T(i + 1);
    const vis = et > 0.001 && xt < 0.999;
    p.style.visibility = vis ? 'visible' : 'hidden';
    if (!vis) return;
    const e = S(et), x = S(xt);
    if (et > 0.95 && !nudged[i]) { nudged[i] = true; nudge(i); }
    // one continuous film strip plus a slow drift, so every bit of scrolling always moves something
    const yy = (1 - e) * 85 - Math.sin(Math.PI * x) * 7 - x * 2 + (i + 0.5 - a) * 8;
    p.style.transform = 'translate3d(0,calc(-50% + ' + yy + 'vh),0) scale(' + (1 - 0.1 * x) + ')';
    p.style.opacity = x < 0.6 ? 1 - 0.7 * x : 1.45 * (1 - x);
    const bl = (1 - e) * 7 + x * 7; p.style.filter = bl > 0.05 ? 'blur(' + bl.toFixed(1) + 'px)' : 'none';
    p.classList.toggle('live', et > 0.9 && xt < 0.1);
    cards[i].forEach((c, j) => {
      const k = S(clamp(e * 1.5 - j * 0.18));
      c.style.opacity = 0.4 + 0.6 * k;
      c.style.transform = 'scale(' + (0.95 + 0.05 * k) + ')';
      glows[i][j].style.opacity = 1 - k;
    });
  });
  const di = Math.min(N - 1, Math.floor(clamp(m) * N));
  $('#dots').classList.toggle('on', m > 0.02 && m < 0.985);
  dots.forEach((d, j) => d.classList.toggle('a', j === di));
  $('#hint').classList.toggle('on', introDone && scrollY < innerHeight * 0.4);
  requestAnimationFrame(render);
})();

const closeAll = () => { ['wa', 'ai', 'menu', 'cart'].forEach(k => $('#' + k).classList.remove('open')); closeModal(); };
document.querySelectorAll('[data-pop]').forEach(b => b.addEventListener('click', e => {
  e.preventDefault(); e.stopPropagation();
  const el = $('#' + b.dataset.pop), was = el.classList.contains('open');
  closeAll(); if (!was) el.classList.add('open');
}));
document.querySelectorAll('.x').forEach(x => x.addEventListener('click', closeAll));
document.querySelectorAll('.menu a:not([data-pop])').forEach(a => a.addEventListener('click', closeAll));
document.addEventListener('click', e => { if (!e.target.closest('.pop,.dock,.menu,.mdl')) closeAll(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
$('#menubtn').addEventListener('click', e => { e.stopPropagation(); const wasOpen = $('#menu').classList.contains('open'); closeAll(); if (!wasOpen) $('#menu').classList.add('open'); });

// scroll reveal for everything after the modules
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .15});
document.querySelectorAll('#more h2,#more p,.beliefs>*,.rows>a,.visit,footer').forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el); });

// dedicated pages (leaders, stories, sermon audio, watch, prayer), driven by the URL hash
function watch(t){
  document.querySelectorAll('.tabs .btn').forEach(b => b.classList.toggle('solid', b.dataset.t === t));
  const id = CHURCH.ytChannelId;
  const src = t === 'live' ? 'https://www.youtube.com/embed/live_stream?channel=' + id : 'https://www.youtube.com/embed/videoseries?list=' + id.replace(/^UC/, 'UU');
  $('#frame').innerHTML = id ? '<iframe src="' + src + '" title="Church YouTube" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'
    : '<div class="poster"><b>' + (t === 'live' ? 'The live stream plays here' : 'Church videos play here') + '</b><span>Add the church YouTube channel ID in the CHURCH settings to show it on this page.</span></div>';
}
function prayerForm(){
  const f = $('#pf'), m = $('#pmsg');
  f.addEventListener('submit', e => {
    e.preventDefault(); m.textContent = 'Sending...';
    fetch('/', {method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'}, body: new URLSearchParams(new FormData(f)).toString()})
      .then(r => { if (!r.ok) throw 0; f.reset(); m.textContent = 'Thank you. Your request has been sent to the priests.'; })
      .catch(() => { m.textContent = 'This form starts working once the site is live on Netlify. For now, message the church on WhatsApp.'; });
  });
}
function confetti(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'); c.width = innerWidth; c.height = innerHeight;
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:60;pointer-events:none';
  document.body.append(c);
  const x = c.getContext('2d'), cols = ['#e8590c', '#ffd23f', '#d6254a', '#1971c2', '#2b8a3e', '#ffffff', '#0a0a0a'], ps = [];
  for (let i = 0; i < 200; i++) {
    const left = i % 2, a = (Math.random() * 35 + 40) * Math.PI / 180, sp = 14 + Math.random() * 14;
    ps.push({x: left ? 0 : c.width, y: c.height, vx: (left ? 1 : -1) * Math.cos(a) * sp, vy: -Math.sin(a) * sp, w: 6 + Math.random() * 8, h: 4 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .4, col: cols[i % cols.length]});
  }
  (function tick(){
    x.clearRect(0, 0, c.width, c.height);
    ps.forEach(p => { p.vy += 0.42; p.vx *= 0.99; p.vy *= 0.995; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.col; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
    if (ps.some(p => p.y < c.height + 40)) requestAnimationFrame(tick); else c.remove();
  })();
}
function giveForm(){
  const f = $('#gf'), amt = f.elements.amount;
  f.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => { amt.value = b.dataset.a; f.querySelectorAll('[data-a]').forEach(x => x.classList.toggle('solid', x === b)); }));
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!(+amt.value > 0)) { $('#gmsg').textContent = 'Choose or enter an amount.'; return; }
    $('#pg').innerHTML = '<h1>Thank you</h1><p class="lead">Your gift helps us serve our community. God bless you.</p><a class="btn" href="#">Back to home</a>';
    confetti();
  });
}
const waAsk = n => WA + '?text=' + encodeURIComponent('Hi Victory Sports Hub, I am interested in ' + n);
const PAGES = {
 football: {t:'Football', lead:'Everything for the pitch, from first boots to match-day kit. Tap any item to ask about it on WhatsApp.', items:[
  {h:'Jerseys', meta:'Club, national and plain training shirts', p:'Adult and kids sizes. Ask for the club or country you want.', href:'#/c/jerseys'},
  {h:'Boots', meta:'Firm ground and turf', p:'Nike, Adidas and more. We help you pick by the surface you play on.', href:'#/c/boots'},
  {h:'Balls', meta:'Match and training', p:'Size 3, 4 and 5, from budget training balls to match balls.', href:'#/c/balls'},
  {h:'Shin guards and socks', meta:'Protection and comfort', p:'Guards, long socks and goalkeeper gloves.', href:'#/c/guards'}]},
 basketball: {t:'Basketball', lead:'Gear for the court, indoor or outdoor.', items:[
  {h:'Basketballs', meta:'Indoor and outdoor', p:'Sizes 5, 6 and 7 with good grip.', href:'#/c/bballs'},
  {h:'Court shoes', meta:'Grip and ankle support', p:'Cushioned shoes that hold up on hard courts.', href:'#/c/courtshoes'},
  {h:'Kits', meta:'Jerseys and shorts', p:'Ready-made sets, or have your own printed in Custom.', href:'#/c/bkits'},
  {h:'Accessories', meta:'Headbands, sleeves, bags', p:'Small things that make a big difference in a long game.', href:'#/c/bacc'}]},
 training: {t:'Running and gym', lead:'Train hard and stay comfortable.', items:[
  {h:'Running shoes', meta:'Road and track', p:'Light, cushioned pairs. Bring your usual socks and we fit them on the spot.', href:'#/c/running'},
  {h:'Gym wear', meta:'Tops, shorts, tracksuits', p:'Breathable sets that move with you.', href:'#/c/gymwear'},
  {h:'Caps', meta:'Sun and style', p:'Caps in plain and team colours.', href:'#/c/caps'},
  {h:'Bags and bottles', meta:'Kit bags, backpacks, water bottles', p:'Carry your gear to training and back.', href:'#/c/bags'}]},
 customers: {t:'Customer stories', lead:'Real moments from the players and teams we have kitted out.', items:STORIES.map((x, i) => ({h:x.n, meta:x.d, p:x.q, href:'#/story/' + i}))},
 deals: {t:'Deals', lead:'Offers change often. Message us to hear what is on this week.', items:[
  {h:'Weekend deals', meta:'Friday to Sunday', p:'Fresh offers on boots, balls and jerseys every weekend.', href:waAsk('the weekend deals')},
  {h:'Team discounts', meta:'Squads of 10 or more', p:'Order kits for a whole team and save.', href:waAsk('a team discount')},
  {h:'New arrivals', meta:'This week', p:'New boots and shoes land regularly. Ask what just came in.', href:waAsk('new arrivals')},
  {h:'School kits', meta:'Bulk orders', p:'Matching kits for school teams, with names and numbers.', href:waAsk('school kits')}]},
 visit: {t:'Visit the shop', lead:'Come in, try things on and get honest advice.', items:[
  {h:'Where', p:'Victory Sports Hub UG, Arua Park Plaza, Kampala.'},
  {h:'Opening hours', p:'Daily, 9:00 AM to 7:00 PM.'},
  {h:'Orders', p:'Tap the WhatsApp button any time. We reply as soon as we can.'}],
  extra:'<div class="map"><iframe src="https://www.google.com/maps?q=Arua+Park+Plaza+Kampala&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map to Victory Sports Hub"></iframe></div><a class="btn" href="https://www.google.com/maps/search/?api=1&query=Arua+Park+Plaza+Kampala" target="_blank" rel="noopener">Open in Google Maps</a> '}
};
const PAGE_IC = {football:'ball', basketball:'bball', training:'shoe', customers:'quote', deals:'tag', visit:'pin'};
Object.keys(PAGES).forEach(k => { PAGES[k].ic = PAGE_IC[k]; });
const staggerPg = () => $('#pg').querySelectorAll(':scope > :not(.items), .items > *, .pgrid > *').forEach((n, i) => { n.style.animationDelay = Math.min(i, 10) * 70 + 'ms'; });
const pageHtml = P => '<div class="ban"><svg viewBox="0 0 24 24"><path d="' + ICONS[P.ic] + '"/></svg></div><h1>' + P.t + '</h1><p class="lead">' + P.lead + '</p><div class="items">' + P.items.map(x => (x.href ? '<a class="item" href="' + x.href + '"' + (/^http/.test(x.href) ? ' target="_blank" rel="noopener"' : '') + '>' : '<div>') + '<b>' + x.h + '</b>' + (x.meta ? '<span>' + x.meta + '</span>' : '') + '<p>' + x.p + '</p>' + (x.href ? '</a>' : '</div>')).join('') + '</div>' + (P.extra || '') + '<a class="btn solid" href="#">Back to home</a>';
// ---------- shop: categories, product view, cart
const UGX = n => 'UGX ' + Math.round(n).toLocaleString('en-US');
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lum = h => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000; };
const SZ = {cloth:['S','M','L','XL','XXL'], small:['S','M','L'], shoe:['38','39','40','41','42','43','44','45'], ball:['3','4','5'], bball:['5','6','7'], one:[]};
const COL = [['Black','#111111'],['Gold','#e0b341'],['White','#f4f4f0'],['Red','#d6254a'],['Blue','#1971c2'],['Green','#2b8a3e']];
const SHIRTS = ['jerseys','bkits','custjersey','custkit'];
const CATS = {};
const addCat = (key, t, lead, ic, kind, custom, rows) => { CATS[key] = {t, lead, ic, kind, custom, items: rows.map(r => ({n: r[0], p: r[1]}))}; };
CAT_ROWS.forEach(r => addCat(...r));
const svgOf = (ic, col) => '<svg viewBox="0 0 24 24" fill="none" stroke="' + (col || 'currentColor') + '" stroke-width=".7" stroke-linecap="round" stroke-linejoin="round"><path d="' + ICONS[ic] + '"/></svg>';
const shirtSvg = (m, t, nm, nu) => { const tc = lum(m) > 150 ? '#111' : '#fff'; return '<svg viewBox="0 0 200 220"><path d="M70 14L30 34 8 76l32 16 12-18v132h96V74l12 18 32-16-22-42-40-20c-8 16-52 16-60 0z" fill="' + m + '" stroke="rgba(0,0,0,.3)"/><path d="M30 34L8 76l32 16 12-18V38z" fill="' + t + '"/><path d="M170 34l22 42-32 16-12-18V38z" fill="' + t + '"/><path d="M70 14c8 16 52 16 60 0" fill="none" stroke="' + t + '" stroke-width="7" stroke-linecap="round"/><text x="100" y="78" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="15" letter-spacing="2" fill="' + tc + '">' + esc(nm.toUpperCase()) + '</text><text x="100" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="70" fill="' + tc + '">' + esc(nu) + '</text></svg>'; };
let artN = 0;
const PAL = [['#d6254a','#ffffff'],['#1971c2','#ffffff'],['#f4f4f0','#111111'],['#2b8a3e','#f4f4f0'],['#e0b341','#111111'],['#111111','#e0b341']];
// stand-in artwork: every product gets its own colours and pattern, three views each. Real photos go in item.imgs = [front, back, detail]
function art(key, i, v){
  const C = CATS[key], im = (C.items[i].imgs || [])[v];
  if (im) return '<img src="' + im + '" alt="' + esc(C.items[i].n) + '" loading="lazy">';
  const p = PAL[(i + v * 2) % PAL.length], m = p[0], t = p[1];
  if (SHIRTS.includes(key)) {
    const id = 'cp' + (artN++), pat = i % 3, body = 'M70 14L30 34 8 76l32 16 12-18v132h96V74l12 18 32-16-22-42-40-20c-8 16-52 16-60 0z', tc = lum(m) > 150 ? '#111' : '#fff';
    let ov = '';
    if (pat === 0) for (let x = 40; x < 170; x += 28) ov += '<rect x="' + x + '" y="0" width="14" height="220" fill="' + t + '" fill-opacity=".35"/>';
    if (pat === 1) for (let y = 40; y < 210; y += 36) ov += '<rect x="0" y="' + y + '" width="200" height="16" fill="' + t + '" fill-opacity=".4"/>';
    if (pat === 2) ov = '<rect x="100" y="0" width="100" height="220" fill="' + t + '" fill-opacity=".3"/>';
    return '<svg viewBox="0 0 200 220"><defs><clipPath id="' + id + '"><path d="' + body + '"/></clipPath></defs><path d="' + body + '" fill="' + m + '"/><g clip-path="url(#' + id + ')">' + ov + '</g><path d="M30 34L8 76l32 16 12-18V38z" fill="' + t + '" fill-opacity=".85"/><path d="M170 34l22 42-32 16-12-18V38z" fill="' + t + '" fill-opacity=".85"/><path d="M70 14c8 16 52 16 60 0" fill="none" stroke="' + t + '" stroke-width="7" stroke-linecap="round"/>' + (v === 2 ? '<text x="100" y="130" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="64" fill="' + tc + '">' + ((i * 7) % 20 + 1) + '</text>' : '<circle cx="128" cy="62" r="9" fill="' + t + '" fill-opacity=".9"/>') + '</svg>';
  }
  return '<svg viewBox="0 0 24 24"><path d="' + ICONS[C.ic] + '" fill="' + m + '" fill-opacity=".92" stroke="' + t + '" stroke-width=".5" stroke-linejoin="round" stroke-linecap="round"/></svg>';
}
const catHtml = key => { const C = CATS[key]; return '<div class="ban big">' + svgOf(C.ic) + '<h2>' + C.t + '</h2></div><p class="lead">' + C.lead + '</p><div class="pgrid">' + C.items.map((x, i) => '<button class="pt" data-c="' + key + '" data-i="' + i + '" style="--a:' + (140 + (i * 17) % 60) + 'deg"><span class="pimg">' + art(key, i, 0) + '</span><b>' + x.n + '</b><span class="pp">' + (C.custom ? '<em>from</em> ' : '') + UGX(x.p) + '</span></button>').join('') + '</div>'; };
const unit = (p, q, custom) => custom ? Math.round(p * (q >= 50 ? 0.8 : q >= 20 ? 0.85 : q >= 10 ? 0.9 : 1) / 100) * 100 : p;
let MS = null;
function showItem(key, i){
  const C = CATS[key], x = C.items[i], sz = SZ[C.kind], shirt = SHIRTS.includes(key), noCol = C.kind === 'ball' || C.kind === 'bball';
  MS = {key, i, C, n: x.n, p: x.p, size: sz[0] || '', col: COL[1], trim: COL[0], name: '', num: '', view: 0};
  const old = $('#mbox'), mb = old.cloneNode(false); old.replaceWith(mb);
  const sw = id => '<div class="chips" id="' + id + '">' + COL.map((c, j) => '<span class="sw' + (j === (id === 'mcol' ? 1 : 0) ? ' sel' : '') + '" data-n="' + c[0] + '" data-h="' + c[1] + '" style="background:' + c[1] + '" title="' + c[0] + '"></span>').join('') + '</div>';
  mb.innerHTML = '<div class="mhead"><h2 id="mname">' + x.n + '</h2><button class="x" type="button" aria-label="Close product details" autofocus>&times;</button></div><div class="mcontent"><div class="mleft"><div class="mimg" id="mimg"></div>' + (C.custom ? '' : '<div class="mth">' + [0, 1, 2].map(v => '<button type="button" class="th' + (v ? '' : ' sel') + '" data-view="' + v + '" aria-label="View ' + (v + 1) + '">' + art(key, i, v) + '</button>').join('') + '</div>') + '</div><div class="mbody"><p class="mprice" id="mp"></p><p class="dimp">' + C.lead + '</p>' +
    (sz.length ? '<small>Size</small><div class="chips" id="msz">' + sz.map((s, j) => '<button type="button"' + (j ? '' : ' class="sel"') + ' data-v="' + s + '">' + s + '</button>').join('') + '</div>' : '') +
    (noCol ? '' : '<small>Colour</small>' + sw('mcol')) + (C.custom && shirt ? '<small>Trim colour</small>' + sw('mtrim') : '') +
    (C.custom ? '<small>Name and number (optional)</small><div class="c3"><input id="mnm" maxlength="12" placeholder="Name"><input id="mnu" maxlength="2" inputmode="numeric" placeholder="No."></div><div class="tiers" id="mt"></div>' : '') +
    '<small>Quantity</small><div class="cq big"><button type="button" data-d="-1" aria-label="Decrease quantity">&minus;</button><input id="mq" value="1" inputmode="numeric" aria-label="Quantity"><button type="button" data-d="1" aria-label="Increase quantity">+</button></div><button class="btn solid" id="madd" type="button">Add to cart</button></div></div>';
  const q = () => Math.max(1, Math.min(500, parseInt($('#mq').value) || 1));
  const upd = () => {
    const n = q(), u = unit(MS.p, n, C.custom);
    $('#mimg').innerHTML = C.custom ? (shirt ? shirtSvg(MS.col[1], MS.trim[1], MS.name, MS.num) : '<div class="mph">' + svgOf(C.ic, MS.col[1]) + '</div>') : art(key, i, MS.view);
    $('#mp').textContent = UGX(u) + (C.custom ? ' each' : '') + ' | total ' + UGX(u * n);
    if (C.custom) $('#mt').innerHTML = [[1, 9, 1], [10, 19, 0.9], [20, 49, 0.85], [50, 0, 0.8]].map(r => '<div class="' + (n >= r[0] && (!r[1] || n <= r[1]) ? 'on' : '') + '"><span>' + (r[1] ? r[0] + ' to ' + r[1] : r[0] + ' or more') + '</span><span>' + UGX(Math.round(MS.p * r[2] / 100) * 100) + ' each</span></div>').join('');
  };
  mb.addEventListener('click', e => {
    const b = e.target.closest('button, .sw'); if (!b) return;
    if (b.classList.contains('x')) return closeModal();
    if (b.dataset.view !== undefined) { MS.view = +b.dataset.view; mb.querySelectorAll('.th').forEach(z => z.classList.toggle('sel', z === b)); }
    if (b.dataset.v !== undefined) { MS.size = b.dataset.v; mb.querySelectorAll('#msz button').forEach(z => z.classList.toggle('sel', z === b)); }
    if (b.classList.contains('sw')) { const par = b.parentNode.id, c = [b.dataset.n, b.dataset.h]; if (par === 'mcol') MS.col = c; else MS.trim = c; b.parentNode.querySelectorAll('.sw').forEach(z => z.classList.toggle('sel', z === b)); }
    if (b.dataset.d) $('#mq').value = Math.max(1, Math.min(500, q() + +b.dataset.d));
    if (b.id === 'madd') {
      const n = q(), o = [MS.size && 'Size ' + MS.size, !noCol && MS.col[0], C.custom && shirt && 'trim ' + MS.trim[0], MS.name && '"' + MS.name + '"', MS.num && '#' + MS.num].filter(Boolean).join(', ');
      CART.push({n: MS.n, o: o || 'Standard', q: n, u: unit(MS.p, n, C.custom)}); renderCart(); hangFly($('#mimg')); closeModal(); return;
    }
    upd();
  });
  mb.addEventListener('input', e => { if (e.target.id === 'mnm') MS.name = e.target.value; if (e.target.id === 'mnu') MS.num = e.target.value.replace(/\D/g, ''); upd(); });
  upd(); if (!$('#mdl').open) $('#mdl').showModal();
}
function closeModal(){ if ($('#mdl').open) $('#mdl').close(); }
$('#mdl').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });
const CART = (() => { try { return JSON.parse(localStorage.getItem('vshcart') || '[]'); } catch (e) { return []; } })();
function renderCart(){
  const n = CART.reduce((a, c) => a + c.q, 0), tot = CART.reduce((a, c) => a + c.q * c.u, 0);
  ['cartn', 'cartn2'].forEach(id => { $('#' + id).textContent = n; $('#' + id).classList.toggle('on', n > 0); });
  $('#cartlist').innerHTML = CART.length ? CART.map((c, i) => '<div class="ci"><div><b>' + esc(c.n) + '</b><small>' + esc(c.o) + '</small></div><div class="cq"><button data-i="' + i + '" data-d="-1">&minus;</button><span>' + c.q + '</span><button data-i="' + i + '" data-d="1">+</button></div><span class="cp">' + UGX(c.q * c.u) + '</span><button class="cx" data-i="' + i + '" data-d="0" aria-label="Remove">&times;</button></div>').join('') : '<p class="role">Your cart is empty.</p>';
  $('#ctotal').textContent = UGX(tot);
  $('#corder').href = WA + '?text=' + encodeURIComponent('Hi Victory Sports Hub, I would like to order:\n' + CART.map(c => '- ' + c.q + ' x ' + c.n + ' (' + c.o + ') ' + UGX(c.q * c.u)).join('\n') + '\nTotal: ' + UGX(tot));
  try { localStorage.setItem('vshcart', JSON.stringify(CART)); } catch (e) {}
}
$('#cartlist').addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i, d = +b.dataset.d; if (d === 0 || CART[i].q + d < 1) CART.splice(i, 1); else CART[i].q += d; renderCart(); });
renderCart();
// the product is hung on a hanger, swings, is lifted off the hook and flies into the cart
function hangFly(src){
  const tgt = $('#page').classList.contains('open') ? $('#cartb2') : $('#cartbtn'), r = src.getBoundingClientRect(), c = tgt.getBoundingClientRect();
  const g = document.createElement('div'); g.className = 'fly';
  g.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;transform-origin:50% -34px';
  g.innerHTML = '<svg class="hook" viewBox="0 0 60 44"><path d="M30 2a6 6 0 1 1 6 6c-3 0-6 2-6 6v6M30 20L4 38h52z" fill="none" stroke="#e0b341" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="fbody mimg">' + src.innerHTML + '</div>';
  document.body.append(g);
  const dx = c.left + c.width / 2 - (r.left + r.width / 2), dy = c.top + c.height / 2 - (r.top + r.height / 2);
  g.animate([{transform: 'rotate(0)'}, {transform: 'rotate(-9deg)'}, {transform: 'rotate(7deg)'}, {transform: 'rotate(-4deg)'}, {transform: 'rotate(0)'}], {duration: 750, easing: 'ease-in-out'}).onfinish = () => {
    g.style.transformOrigin = '50% 50%';
    g.animate([{transform: 'translate(0,0) scale(1) rotate(0)', opacity: 1}, {transform: 'translate(0,-34px) scale(1) rotate(0)', opacity: 1, offset: 0.2}, {transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.1) rotate(24deg)', opacity: 0.9}], {duration: 850, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards'}).onfinish = () => { g.remove(); tgt.animate([{transform: 'scale(1)'}, {transform: 'scale(1.3)'}, {transform: 'scale(1)'}], {duration: 450}); };
  };
}
let savedY = 0, navDepth = 0;
function openPg(html, nav){
  const pg = $('#page'); $('#pg').className = 'pg wide'; $('#pg').innerHTML = html; staggerPg();
  pg.classList.add('open'); pg.scrollTop = 0; document.body.style.overflow = 'hidden';
  if (nav) navDepth++;
}
function customForm(){
  const f = $('#cf'), v = n => f.elements[n].value, set = (id, k, val) => $('#' + id).setAttribute(k, val);
  const upd = () => {
    set('jb', 'fill', v('main')); set('jl', 'fill', v('trim')); set('jr', 'fill', v('trim')); set('jc', 'stroke', v('trim'));
    set('jn', 'fill', v('txt')); set('jnum', 'fill', v('txt'));
    $('#jn').textContent = v('name').toUpperCase(); $('#jnum').textContent = v('num');
    const msg = 'Hi Victory Sports Hub, I would like to order a custom ' + v('item').toLowerCase() + '.\nShirt colour: ' + v('main') + ', trim: ' + v('trim') + ', text: ' + v('txt') + '\nName: ' + v('name') + ', number: ' + v('num') + '\nSize: ' + v('size') + ', quantity: ' + v('qty') + (v('notes') ? '\nNotes: ' + v('notes') : '');
    $('#cwa').href = WA + '?text=' + encodeURIComponent(msg);
  };
  f.addEventListener('input', upd); upd();
}
function route(nav){
  const wasOpen = $('#page').classList.contains('open'); if (!wasOpen) savedY = scrollY;
  const cm = location.hash.match(/^#\/c\/([a-z]+)$/);
  if (cm && CATS[cm[1]]) { closeAll(); openPg(catHtml(cm[1]), nav); const tiles = [...$('#pg').querySelectorAll('.pt')];
    const io2 = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { const t = en.target; t.classList.add('in'); io2.unobserve(t); setTimeout(() => { t.classList.remove('rv', 'in'); t.style.transitionDelay = ''; }, 1000); } }), {root: $('#page'), threshold: 0.12});
    tiles.forEach((b, k) => { b.addEventListener('click', e => { e.stopPropagation(); showItem(b.dataset.c, +b.dataset.i); }); b.classList.add('rv'); b.style.transitionDelay = (k % 2) * 90 + 'ms'; io2.observe(b); });
    return; }
  const pm = location.hash.match(/^#\/p\/([a-z-]+)$/), P = pm && PAGES[pm[1]];
  if (P) { closeAll(); openPg(pageHtml(P), nav); return; }
  const h = location.hash.match(/^#\/(leader|story|audio|live|videos|prayer|give|custom)(?:\/(\d+))?$/), pg = $('#page'), el = $('#pg');
  closeAll();
  const k = h && h[1], i = (h && +h[2]) || 0;
  const d = k === 'leader' ? LEADERS[i] : k === 'story' ? STORIES[i] : k === 'audio' ? SERMONS[i] : true;
  if (!h || !d) { pg.classList.remove('open'); document.body.style.overflow = ''; navDepth = 0; if (wasOpen) scrollTo(0, savedY); return; }
  let html = '';
  if (k === 'leader' || k === 'story') {
    const ini = d.n.replace(/^(Rev\.|Mr\.|Mrs\.)\s*/, '')[0];
    html = '<div class="ava">' + ini + '</div><h1>' + d.n + '</h1><p class="role">' + (d.r || d.d) + '</p><p class="lead">' + (k === 'leader' ? d.l : '&ldquo;' + d.q + '&rdquo;') + '</p>' + d.b.map(t => '<p>' + t + '</p>').join('') +
      (k === 'leader' ? '<a class="btn solid" href="' + WA + '" target="_blank" rel="noopener">Message on WhatsApp</a>' : '<a class="btn" href="#/p/customers">More stories</a>');
  } else if (k === 'audio') {
    html = '<p class="role">Sermon audio</p><h1>' + d.n + '</h1><p class="role">' + d.sp + ', ' + d.m + '</p><p class="lead">' + d.s + '</p><audio controls preload="none"' + (d.src ? ' src="' + d.src + '"' : '') + '></audio><h3>More sermons</h3><div class="list">' +
      SERMONS.map((x, j) => j === i ? '' : '<a href="#/audio/' + j + '"><b>' + x.n + '</b><span>' + x.sp + '</span></a>').join('') + '</div>';
  } else if (k === 'prayer') {
    html = '<h1>Prayer requests</h1><p class="lead">Share what you would like us to pray for. A priest will read every request.</p><form id="pf"><input type="hidden" name="form-name" value="prayer"><label>Your name (optional)<input name="name" autocomplete="name"></label><label>Your request<textarea name="request" rows="5" required></textarea></label><label class="chk"><input type="checkbox" name="private"> Keep this private to the priests</label><button class="btn solid" type="submit">Send request</button><p class="role" id="pmsg" style="margin-top:14px"></p></form>';
  } else if (k === 'custom') {
    html = '<h1>Custom kits</h1><p class="lead">Design your jersey and send it to us on WhatsApp. We confirm the price and the time before we start.</p><div class="cust"><div class="cprev"><svg id="jsv" viewBox="0 0 200 220"><path id="jb" d="M70 14L30 34 8 76l32 16 12-18v132h96V74l12 18 32-16-22-42-40-20c-8 16-52 16-60 0z" stroke="rgba(0,0,0,.25)" stroke-width="1"/><path id="jl" d="M30 34L8 76l32 16 12-18V38z"/><path id="jr" d="M170 34l22 42-32 16-12-18V38z"/><path id="jc" d="M70 14c8 16 52 16 60 0" fill="none" stroke-width="7" stroke-linecap="round"/><text id="jn" x="100" y="78" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="15" letter-spacing="2"></text><text id="jnum" x="100" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="70"></text></svg></div><form id="cf"><label>Item<select name="item"><option>Jersey</option><option>Jersey and shorts</option><option>Full team kit</option></select></label><div class="c3"><label>Shirt<input type="color" name="main" value="#d6254a"></label><label>Trim<input type="color" name="trim" value="#ffffff"></label><label>Text<input type="color" name="txt" value="#ffffff"></label></div><label>Name on the back<input name="name" maxlength="12" value="KATO"></label><div class="c3"><label>Number<input name="num" maxlength="2" inputmode="numeric" value="10"></label><label>Size<select name="size"><option>S</option><option>M</option><option selected>L</option><option>XL</option><option>XXL</option></select></label><label>Quantity<input name="qty" type="number" min="1" max="200" value="1"></label></div><label>Notes<textarea name="notes" rows="2" placeholder="Logo, sponsor, anything else"></textarea></label><a class="btn solid order" id="cwa" target="_blank" rel="noopener">Order on WhatsApp</a><p class="role" style="margin-top:12px">Orders go through WhatsApp for now. This opens a message with your design details.</p></form></div>';
  } else if (k === 'give') {
    html = '<h1>Give</h1><p class="lead">Your gifts support worship, outreach, and the building of our church home.</p><form id="gf"><div class="amts"><button type="button" class="btn" data-a="10000">10,000</button><button type="button" class="btn" data-a="20000">20,000</button><button type="button" class="btn" data-a="50000">50,000</button><button type="button" class="btn" data-a="100000">100,000</button></div><label>Amount in UGX<input name="amount" inputmode="numeric" placeholder="Or type another amount"></label><label>Give by<select name="method"><option>Mobile money</option><option>Card</option><option>Bank transfer</option></select></label><button class="btn solid donate" type="submit">Give</button><p class="role" id="gmsg" style="margin-top:14px"></p></form>';
  } else {
    html = '<h1>Watch</h1><div class="tabs"><button class="btn" data-t="live">Live now</button><button class="btn" data-t="videos">Church videos</button></div><div class="frame" id="frame"></div><a class="btn" href="' + CHURCH.ytUrl + '" target="_blank" rel="noopener">Open our YouTube channel</a> <a class="btn" href="' + CHURCH.tiktokUrl + '" target="_blank" rel="noopener">Open our TikTok</a>';
  }
  el.className = 'pg' + (k === 'live' || k === 'videos' || k === 'custom' ? ' wide' : '');
  el.innerHTML = html; staggerPg();
  if (k === 'live' || k === 'videos') { watch(k); el.querySelectorAll('.tabs .btn').forEach(b => b.addEventListener('click', () => watch(b.dataset.t))); }
  if (k === 'prayer') prayerForm();
  if (k === 'give') giveForm();
  if (k === 'custom') customForm();
  pg.classList.add('open'); pg.scrollTop = 0; document.body.style.overflow = 'hidden'; if (nav) navDepth++;
}
// ---------- search across every product and category
const SIDX = Object.entries(CATS).flatMap(([key, C]) => C.items.map((x, i) => ({key, i, n: x.n, p: x.p, cat: C.t, custom: C.custom, s: (x.n + ' ' + C.t + ' ' + C.lead).toLowerCase()})));
function runSearch(){
  const raw = $('#sq').value.trim(), q = raw.toLowerCase(), out = $('#sres');
  if (!q) {
    out.innerHTML = '<p class="shint">Popular</p><div class="schips">' + Object.entries(CATS).map(([k, C]) => '<a href="#/c/' + k + '">' + esc(C.t) + '</a>').join('') + '</div>';
    return;
  }
  const words = q.split(/\s+/), hits = SIDX.filter(x => words.every(w => x.s.includes(w)))
    .sort((a, b) => (b.n.toLowerCase().includes(q) ? 1 : 0) - (a.n.toLowerCase().includes(q) ? 1 : 0)).slice(0, 40);
  const cats = Object.entries(CATS).filter(([, C]) => words.every(w => C.t.toLowerCase().includes(w)));
  out.innerHTML = (cats.length ? '<div class="schips">' + cats.map(([k, C]) => '<a href="#/c/' + k + '">' + esc(C.t) + ' &rsaquo;</a>').join('') + '</div>' : '') +
    (hits.length ? '<p class="shint">' + hits.length + (hits.length === 1 ? ' product' : ' products') + '</p><div class="slist">' + hits.map(x => '<button type="button" class="sitem" data-c="' + x.key + '" data-i="' + x.i + '"><span class="pimg">' + art(x.key, x.i, 0) + '</span><span class="stxt"><b>' + esc(x.n) + '</b><small>' + esc(x.cat) + '</small></span><span class="sp">' + (x.custom ? 'from ' : '') + UGX(x.p) + '</span></button>').join('') + '</div>'
      : (cats.length ? '' : '<p class="shint">Nothing found for &ldquo;' + esc(raw) + '&rdquo;. Try another word, or ask us on WhatsApp.</p><a class="btn solid order" href="' + waAsk(raw) + '" target="_blank" rel="noopener">Ask on WhatsApp</a>'));
}
function openSearch(){ closeAll(); $('#srch').classList.add('open'); document.body.style.overflow = 'hidden'; runSearch(); setTimeout(() => $('#sq').focus(), 60); }
function closeSearch(){ $('#srch').classList.remove('open'); if (!$('#page').classList.contains('open')) document.body.style.overflow = ''; }
['#srchbtn', '#srchb2'].forEach(s => $(s).addEventListener('click', e => { e.stopPropagation(); openSearch(); }));
document.querySelectorAll('[data-search]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); openSearch(); }));
$('#sq').addEventListener('input', runSearch);
$('#sclose').addEventListener('click', closeSearch);
$('#srch').addEventListener('click', e => {
  if (e.target === e.currentTarget) return closeSearch();
  if (e.target.closest('.schips a')) { closeSearch(); return; }
  const b = e.target.closest('.sitem'); if (!b) return;
  const key = b.dataset.c, i = +b.dataset.i, h = '#/c/' + key;
  closeSearch();
  if (location.hash !== h) location.hash = h;
  setTimeout(() => showItem(key, i), 80);
});
addEventListener('keydown', e => { if (e.key === 'Escape' && $('#srch').classList.contains('open')) closeSearch(); });

$('#back').addEventListener('click', () => { if (navDepth > 0) history.back(); else location.hash = ''; });
addEventListener('hashchange', () => route(true)); route();

// the dove flies in from the right corner once a minute
function flyDove(){
  if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const d = $('#dove'), W = innerWidth, H = innerHeight, n = 14, kf = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, ee = t * t * (3 - 2 * t);
    kf.push({transform: 'translate(' + (W + 80 - t * (W + 340)) + 'px,' + (H * (0.82 - 0.66 * ee) + Math.sin(t * 9) * 16) + 'px) rotate(' + (14 * (1 - t) + Math.cos(t * 9) * 3) + 'deg)',
      opacity: t < 0.08 ? t / 0.08 : t > 0.94 ? (1 - t) / 0.06 : 1});
  }
  d.style.display = 'block';
  d.animate(kf, {duration: 10000, easing: 'linear'}).onfinish = () => { d.style.display = 'none'; };
}


// rotating word in the hero tagline
(function(){
  const box = $('#rot'); if (!box) return;
  const words = [['football', '#e8590c'], ['basketball', '#1971c2'], ['running', '#2b8a3e'], ['training', '#d6254a'], ['victory', '#b87700']];
  let i = 0, cur = box.firstElementChild;
  const start = () => {
    box.style.width = cur.offsetWidth + 'px';
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setInterval(() => {
      if (document.hidden) return;
      i = (i + 1) % words.length;
      const nx = document.createElement('span'); nx.className = 'w'; nx.textContent = words[i][0]; nx.style.color = words[i][1]; box.append(nx);
      const old = cur, o = {duration: 700, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards'};
      box.style.width = nx.offsetWidth + 'px';
      nx.animate([{transform: 'translateY(100%)', opacity: 0, filter: 'blur(8px)'}, {transform: 'none', opacity: 1, filter: 'blur(0)'}], o);
      old.animate([{transform: 'none', opacity: 1, filter: 'blur(0)'}, {transform: 'translateY(-100%)', opacity: 0, filter: 'blur(8px)'}], o).onfinish = () => old.remove();
      cur = nx;
    }, 2600);
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(start);
})();

$('#hint').addEventListener('click', () => heroGo(1));
$('#modstage').addEventListener('click', e => {
  const nx = e.target.closest('.nx');
  if (nx) { const x = nx.closest('.mod').querySelector('.strip'); x.scrollTo({left: x.scrollLeft + x.clientWidth >= x.scrollWidth - 4 ? 0 : x.scrollLeft + x.clientWidth * 0.8, behavior: 'smooth'}); return; }
  if (!e.target.closest('.skip')) return;
  const v = $('#veilx'); v.classList.add('on');
  setTimeout(() => { $('#more').scrollIntoView(); setTimeout(() => v.classList.remove('on'), 160); }, 430);
});

// scroll assist. Home screen: a touch or wheel move glides the page (down to the first module, up to the top).
// Modules: when the visitor stops in an in-between state, glide softly to the nearest settled module in the direction they were heading.
let gl = 0, gliding = false, glideDir = 0, lastY = scrollY, lastT = 0, gestDir = 0, scrollDir = 0, touching = false, idle = 0, ty0 = 0, decided = false;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches, pageOpen = () => $('#page').classList.contains('open');
const dur = d => Math.min(1500, 650 + Math.abs(d) / innerHeight * 650);
function glide(to, ms){
  cancelAnimationFrame(gl); gliding = true; const from = scrollY; let t0 = 0;
  const step = t => {
    if (!gliding) return; if (!t0) t0 = t;
    const k = Math.min(1, (t - t0) / ms);
    scrollTo(0, from + (to - from) * (0.5 - Math.cos(Math.PI * k) / 2));
    if (k < 1) gl = requestAnimationFrame(step); else gliding = false;
  };
  gl = requestAnimationFrame(step);
}
const stopGlide = () => { gliding = false; cancelAnimationFrame(gl); };
function heroGo(dir){
  if (reduced() || pageOpen()) return;
  const to = dir > 0 ? heroEnd + 0.57 / N * (modsH - innerHeight) : 0;
  if (Math.abs(to - scrollY) > 6) { glideDir = dir; glide(to, dur(to - scrollY)); }
}
const inHero = () => scrollY < heroEnd - 2 && !pageOpen();
['keydown', 'mousedown'].forEach(ev => addEventListener(ev, stopGlide, {passive: true}));
addEventListener('touchstart', e => { touching = true; decided = false; gestDir = 0; ty0 = e.touches[0].clientY; stopGlide(); }, {passive: true});
addEventListener('touchmove', e => {
  const dy = e.touches[0].clientY - ty0;
  if (Math.abs(dy) > 6) gestDir = dy < 0 ? 1 : -1;
  if (scrollY >= heroEnd - 2 || pageOpen() || (scrollY <= 2 && dy > 0) || (Math.abs(dy) < 10 && !gliding)) return;
  if (e.cancelable) e.preventDefault();
  if (!decided) { decided = true; heroGo(gestDir); }
}, {passive: false});
addEventListener('touchend', () => { touching = false; wait(); }, {passive: true});
addEventListener('touchcancel', () => { touching = false; }, {passive: true});
addEventListener('wheel', e => {
  gestDir = e.deltaY > 0 ? 1 : -1;
  if (inHero() && !(scrollY <= 2 && e.deltaY < 0)) { e.preventDefault(); if (!gliding || glideDir !== gestDir) heroGo(gestDir); }
  else stopGlide();
}, {passive: false});
function wait(){ clearTimeout(idle); idle = setTimeout(go, 100); }
function go(){
  if (touching || gliding || reduced() || pageOpen()) return;
  if (gestDir && scrollDir && gestDir !== scrollDir) return;            // ambiguous: never glide against the visitor
  if (!gestDir && performance.now() - lastT > 400) return;               // a plain tap is not a scroll
  const dir = scrollDir || gestDir, top = heroEnd, L = modsH - innerHeight, y = scrollY, moreTop = $('#more').offsetTop;
  if (!dir || y < top || y >= moreTop - 2) return;                       // once the content page is in place nothing moves by itself
  const at = a => top + a / N * L, a = (y - top) / L * N;
  let to = null;
  if (a < 0.5) to = dir > 0 ? at(0.57) : 0;
  else if (a > N - 0.5) to = dir > 0 ? moreTop : at(N - 0.57);
  else { const b = Math.round(a); if (b >= 1 && b <= N - 1 && Math.abs(a - b) < 0.36) to = dir > 0 ? at(b + 0.5) : at(b - 0.5); }
  if (to !== null && Math.abs(to - y) > 6) glide(to, dur(to - y));
}
addEventListener('scroll', () => {
  const y = scrollY;
  if (!gliding) { const d = y - lastY; if (Math.abs(d) >= 2) { scrollDir = d > 0 ? 1 : -1; lastT = performance.now(); } }
  lastY = y;
  if (!gliding && !touching) wait();
}, {passive: true});

// card rows follow the finger exactly and stop where it stops (no momentum, snap or bounce)
document.querySelectorAll('.strip').forEach(st => {
  let x0 = 0, y0 = 0, sl0 = 0, mode = 0;
  st.addEventListener('touchstart', e => { if (st._stop) st._stop(); x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; sl0 = st.scrollLeft; mode = 0; }, {passive: true});
  st.addEventListener('touchmove', e => {
    const dx = e.touches[0].clientX - x0, dy = e.touches[0].clientY - y0;
    if (!mode && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) mode = Math.abs(dx) > Math.abs(dy) ? 1 : 2;
    if (mode === 1) st.scrollLeft = sl0 - dx;
  }, {passive: true});
});

// Demo AI agent. Replace answer() with a call to the real agent later.
const KB = [[/hour|open|time|when/, 'We are open daily, 9:00 AM to 7:00 PM.'],
  [/where|address|location|find|map/, 'Victory Sports Hub UG is at Arua Park Plaza, Kampala. The map is in the Visit the shop section.'],
  [/custom|jersey|kit|print|name|number/, 'Yes, we make custom jerseys and team kits. Open Custom, design one, and send it to us on WhatsApp.'],
  [/order|buy|price|cost|pay|delivery/, 'Orders go through WhatsApp for now. Tap the WhatsApp button, tell us the item and size, and we will confirm the price.']];
const answer = q => { q = q.toLowerCase(); for (const [re, a] of KB) if (re.test(q)) return a; return 'I do not have that yet. Please tap WhatsApp to ask the church office.'; };
const say = (t, me) => { const d = document.createElement('div'); d.className = 'm' + (me ? ' me' : ''); d.textContent = t; $('#msgs').append(d); $('#msgs').scrollTop = 1e6; };
const ask = () => { const v = $('#q').value.trim(); if (!v) return; say(v, true); $('#q').value = ''; setTimeout(() => say(answer(v)), 400); };
$('#send').addEventListener('click', ask);
$('#q').addEventListener('keydown', e => { if (e.key === 'Enter') ask(); });

initAddons({ CATS, LEADERS, STORIES, WA, WA_CUSTOM, SHOP });
