/* Présentation Agentica. Chaque point est un commit réel :
   2 caractères = jour depuis le 18 mai 2026 (base 36), 1 chiffre = auteur
   (0 Guilherme seul, 1 cosigné par Claude, 2 signé par Claude, 3 automate ; +4 = touche le générateur). */
(() => {
'use strict';
const RAW = '0000000200200900a10a10a10a00a00a10a10a10a10a10a10a10a10a10a10a10a10a10a10a10a10a10a10a00a10a00b10b10b10b10b10b10b10b10b10b10b10b10b10b10b10b10b10b10b10b10b10b10c10c10c10c10c10c10c10c10c10c10c10c10c10c10c10c10c10c10c10c10c10c00c00c00c00c00c00c00c00c00c00c00c00c10d10d10d10d10d10d10d10d10d10d10d10e10e10e10e10e10e10e10e10e10f10f10f10g10g10h10h10h10h10h10h10h10h10h10h10h10i10i10i10i10i10i10i10i10j10j10j10j10j10j10j10j10j10j10j10j10j10j10j10j10j10j10k10k10k10k10k10l10n20n20n20n20n20n20n20n20n20n20n20n20n00o20o20o20o20o20o20o20o20o20p10p10p10p10p00p10p10p10p10p10p10p10p10p10p10p10p10p10p10p10p10p10p10p10p10p10p10p00p00p10p10p10p10p00p20p20q10q10q10q10q10q10q10q10q10q10q10q10s10s10s10s10s10s10s10s10s10s10s10s10s10s10s10s10s10s10s10s10s10s10s10s00s10t20t20t20t20t20t20t20t20t20t20t20t20t20t20t20t20t20t20t20t20t20t20t20t00t10u10u10u10u10u10u10u10u10u10u10u10u10v10v10v10w10w10w10x00x10x10x00x00z10z10z10z10z10z10z10z00z10z01011011011011011001011011011011011011211211211211211211211211211211211211211311311301311311311311311611611611611611611611611611611611611611611611611611611611611601711711711711711711711711711711711711911911911911911911911911a11a11a11a11a11a11a11a11a11a11a11a11a11a11a11a11a11d11d11d11e01e11e11e11f11f11f11f11f11f11f11g11g11g11g11g11g11g11g11g11g11g11g11g11g11g11h11h11h11h11h11h11h11h11h11k11k11k11k11k11k11k11k11l11l11l11l11l11l11l11l11m11m11m11m11m11m01m11m11n11n11n11n11n11n11o11o11o11o11o11o31o11o11o11o11o11o11o11o11o11p11p11p11p11p11r11r11r11r11r11r11r11r11r11r11s01s01s01s01s01s01s11s11s11t01t11t01t01t11t11t11t01t01t01t11t11t11t11t11t01t01t01t01w01y01z02112112112112112212212212212q12u12v12v12y12y12y12z13113113213213213613613713713713713713713713813813813813813813813813813813813813813813813813813813813813913913913953953953953953953953953953953913913913913913913913913913a13a13b13e13e13e13f13f13f13g13g13g13i53i13i13i13i13i13j13j13j13k13k13k13k13k53l13l13l13l13l13l13l13l13l13l13l13l13l13l13l13l13l13l13l13m13m13m53m13m53o13o13p13p13p13p13p13p13q33q13q53q13q13q13q13t13t13t13t13t13y53y53y54014014414414414454a14b14b14b14b14b14b14d14d14e14e14g14l14l14l14l14l14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14o14p14p14p14p14p14p14p14p14p14p14p14p14r14r14r14r14t14x14y15215315315415415415415415515515515515615615615615615a15a15b55b55p15p15p15r15r15r15t15t15t15t15t15t15t15t15t15t15t55t15t15t15t15u15u15w15w15w15w15w15w15w15x15x15x15x15x1611611621621621621621621621621621621621621623621621621621623621621621621621621631631631631631631631631631631631631631631631631631633631631631631631631631631631631633631631631631631631631641641641641641641641641641641641641641641641641641641641641641643643651651651651653661661661661661661661661661661661661661661661661661661661661661661661661661661661661661661661661661661671671671671671673671671671671671671';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const DOTS = RAW.match(/.{3}/g).map(t => ({ day: parseInt(t.slice(0, 2), 36), who: +t[2] & 3, gen: !!(+t[2] & 4) }));
const N = DOTS.length, DAYS = 224;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const slides = $$('.slide');
let cur = -1, step = 0;

/* ── Préparation du contenu ─────────────────────────────── */
$$('h1,h2', $('#stage')).forEach(h => {
  let i = 0;
  h.innerHTML = h.innerHTML.split(/ +/).map(w => `<span class="w" style="--i:${i++}">${w}</span>`).join(' ');
});
slides.forEach(s => $$('.r', s).forEach((e, i) => e.style.setProperty('--i', i)));
$$('.leaf').forEach((e, i) => e.style.setProperty('--i', i));
$$('.gone s').forEach((e, i) => e.style.setProperty('--i', i));
$$('[data-axis]').forEach(a => [['maio', 0], ['junho', 14], ['jul.', 44], ['ago.', 75], ['set.', 106], ['out.', 136], ['nov.', 167], ['dez.', 197]]
  .forEach(([m, d]) => { const e = document.createElement('span'); e.textContent = m; e.style.left = d / DAYS * 100 + '%'; a.append(e); }));
const fill = (el, n) => { for (let k = 0; k < n; k++) { const i = document.createElement('i'); i.style.setProperty('--k', k); el.append(i); } };
fill($('[data-sheets]'), 120); fill($('[data-cells]'), 76);

Object.assign($('#tabs'), { tabs: [{ value: 'apercu', label: 'Prévia' }, { value: 'code', label: 'Código' }, { value: 'notes', label: 'Notas' }], selected: 'apercu' });
$$('[data-drawing]').forEach(e => { e.innerHTML = window.DRAWING || ''; });
const pick = $('#pick'), tbl = $('#tbl'), lang = $('#lang');
const HUES = { teal: 'teal-11', bleu: 'blue-11', framboise: 'crimson-11' };
pick.options = [{ value: 'teal', label: 'Verde' }, { value: 'bleu', label: 'Azul' }, { value: 'framboise', label: 'Framboesa' }]; pick.value = 'teal';
lang.options = [{ value: 'pt', label: 'Português' }, { value: 'en', label: 'English' }]; lang.value = 'pt';
tbl.columns = [{ label: 'Dia', align: 'start' }, { label: 'Peças', align: 'end' }];
tbl.rows = [['31 de maio', '3'], ['1º de junho', '3']];

/* ── Les points ─────────────────────────────────────────── */
const cv = $('#dots'), cx = cv.getContext('2d');
let W = 0, H = 0, dpr = 1, raf = 0, last = 0, idle = 0;
const P = DOTS.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, r: 0, c: [201, 235, 228, 0], T: null, Q: null, at: 0 }));
const tile = { x: 0, y: 0, s: 0, a: 0, ta: 0, at: 0 };
const mouse = { x: -1e4, y: -1e4, live: 0 };
const INK = {
  deep: { lit: [11, 216, 182, 1], dim: [201, 235, 228, .3], accent: [255, 146, 173, 1], plain: [201, 235, 228, .9] },
  paper: { lit: [0, 133, 115, 1], dim: [96, 100, 108, .28], accent: [203, 29, 99, 1], plain: [96, 100, 108, .8] }
};
const MARK = [["#FF8AA1","M160.624 115.771C161.174 115.459 161.826 115.385 162.432 115.565C163.037 115.746 163.544 116.165 163.835 116.728C170.756 130.124 177.932 143.424 184.538 156.982C186.793 161.72 187.681 166.848 185.836 171.311L185.643 171.755C183.616 176.168 179.937 178.646 175.71 179.584C171.75 180.462 167.325 180.013 163.01 179.005C154.337 176.98 144.063 172.192 134.29 166.869C124.922 161.767 115.792 156.169 106.878 150.306C106.189 149.853 105.762 149.089 105.786 148.255C105.809 147.438 106.256 146.691 106.965 146.288L160.624 115.771Z"],["#6B7280","M138.269 72.5524C138.819 72.24 139.471 72.1653 140.076 72.3454C140.681 72.5256 141.188 72.9454 141.479 73.508C146.406 83.0229 151.632 93.1241 156.681 102.89C157.259 104.006 156.853 105.382 155.764 106.002L28.0215 178.653C27.537 178.929 26.9698 179.02 26.4237 178.912C23.0335 178.238 19.5354 177.261 16.499 175.558C15.0327 174.735 13.7122 173.67 12.8521 172.209C10.1175 167.566 11.0764 162.267 13.1671 158.328C16.7663 151.547 20.1113 144.57 23.9277 137.911C24.1329 137.58 24.4178 137.304 24.7577 137.11L138.269 72.5524Z"],["#12A594","M117.103 26.6947C115.197 23.8762 111.986 22.4022 109.5 21.5954C103.425 19.6234 96.2834 19.4369 90.1249 21.1358C87.2882 21.9185 83.7875 23.4372 81.7087 26.541C81.2721 27.1676 80.9407 27.8678 80.6031 28.5519C79.2794 31.2338 77.9794 34.2318 76.3261 36.7235C63.1107 62.0222 50.1418 87.3726 37.0675 112.637C36.5924 113.556 36.7747 114.678 37.5158 115.397C38.2571 116.116 39.381 116.259 40.2775 115.749L133.396 62.7905C134.486 62.1702 134.892 60.7937 134.313 59.6771C125.821 43.2911 119.242 30.6202 117.785 27.8679C117.684 27.6523 117.564 27.4385 117.441 27.2341L117.103 26.6947Z"]];
let markPts = null;
function markPoints() {
  if (markPts) return markPts;
  const probe = document.createElement('canvas').getContext('2d');   // sans mise à l'échelle
  const paths = MARK.map(([c, d]) => [[1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)).concat(1), new Path2D(d)]);
  for (let g = 7; g > 2; g -= .02) {
    const pts = [];
    for (let row = 0, y = 12; y < 186; y += g * .87, row++) for (let x = 8 + (row % 2) * g / 2; x < 192; x += g)
      for (const [c, p] of paths) if (probe.isPointInPath(p, x, y)) { pts.push([x / 198, y / 198, c]); break; }
    if (pts.length > N) break;
    markPts = { pts, g: g / 198 };
  }
  const m = markPts.pts, base = m.length;   // les points en trop se superposent : aucun trou dans le dessin
  for (let k = 0; m.length < N; k++) m.push(m[Math.floor(k * base / (N - base))]);
  return markPts;
}
const rectOf = el => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };

const TOP = Math.max(...DOTS.reduce((a, d) => (a[Math.min(31, Math.floor(d.day / 7))]++, a), Array(32).fill(0)));   // semaine la plus haute
function columns(R, max, colorOf, scale = .84) {
  const cw = R.w / 32, count = Array(32).fill(0), top = TOP;
  let best = [0, 1];
  for (let k = 1; k < 9; k++) { const s = Math.min(cw * scale / k, R.h / Math.ceil(top / k), max); if (s > best[0]) best = [s, k]; }
  const [s, k] = best;
  return DOTS.map((d, i) => { const w = Math.min(31, Math.floor(d.day / 7)), n = count[w]++;
    return { x: R.x + w * cw + (n % k + .5) * s, y: R.y + R.h - (Math.floor(n / k) + .5) * s, r: s * .4, c: colorOf(d, i) }; });
}
function targets(sec, st) {
  const ink = INK[sec.dataset.scene], form = sec.dataset.form;
  tile.ta = 0;
  if (form === 'logo' || form === 'final') {
    const R = rectOf($('.field', sec)), m = markPoints(), s = Math.min(R.w, R.h);
    Object.assign(tile, { x: R.x, y: R.y, s, ta: 1 });
    return m.pts.map(([x, y, c]) => ({ x: R.x + x * s, y: R.y + y * s, r: m.g * s * .47, c }));
  }
  if (form === 'weeks') return columns(rectOf($('.field', sec)), 14, d => !st ? ink.plain : d.day <= 28 ? ink.lit : ink.dim);
  if (form === 'split') {
    const slots = {}; $$('[data-disc]', sec).forEach(e => { const r = rectOf(e); slots[e.dataset.disc] = { x: r.x + r.w / 2, y: r.y + r.h / 2, m: Math.min(r.w, r.h) / 2 }; });
    const c = Math.min(...[0, 1].map(k => slots[k].m / Math.sqrt(DOTS.filter(d => d.who === k).length))) * .93, seen = [0, 0, 0, 0];
    const col = [ink.accent, ink.lit, [18, 165, 148, 1], ink.plain];
    return DOTS.map(d => { const i = seen[d.who]++, r = c * Math.sqrt(i + .5), a = i * 2.399963, o = slots[d.who];
      return { x: o.x + r * Math.cos(a), y: o.y + r * Math.sin(a), r: c * .72, c: col[d.who] }; });
  }
  const R = rectOf($('#strip')), lit = (sec.id === 'couleur' ? TRIES[st].d + ',' + TRIES[st].d : sec.id === 'gardefous' ? ['51,51', '129,129', '118,129'][st] : sec.dataset.lit || '').split(';').map(p => p.split(',').map(Number));
  const T = columns(R, 6, d => lit.some(([a, b]) => d.day >= a && d.day <= b) ? ink.lit : ink.dim, .9);
  if (form === 'leave') {
    const B = rectOf($('[data-box]', sec)); let k = 0;
    DOTS.forEach((d, i) => { if (!d.gen) return; T[i].c = ink.accent;
      if (st) { T[i] = { x: B.x + 24 + (k % 11) * 20, y: B.y + 16 + Math.floor(k / 11) * 16, r: 5, c: ink.accent }; k++; } else T[i].r *= 1.5; });
  }
  return T;
}
function form(spread = 650) {
  const T = targets(slides[cur], step), now = performance.now(), snap = calm.matches || !spread;
  tile.at = now + (snap ? 0 : 1300);
  document.documentElement.classList.toggle('nostrip', !!slides[cur].dataset.form && slides[cur].dataset.form !== 'leave');
  P.forEach((p, i) => {
    if (snap) { p.T = T[i]; p.Q = null; p.x = T[i].x; p.y = T[i].y; p.vx = p.vy = 0; p.r = T[i].r; p.c = T[i].c.slice(); }
    else { p.Q = T[i]; p.at = now + i / N * spread; }
  });
  if (snap) tile.a = tile.ta;
  wake();
}
function wake() { idle = 0; if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
function tick(now) {
  const dt = Math.min(.033, Math.max(.001, (now - last) / 1000)); last = now;
  let busy = false;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
  const goal = now >= tile.at ? tile.ta : tile.ta ? tile.a : 0;
  tile.a += (goal - tile.a) * Math.min(1, dt * 6);
  if (Math.abs(tile.ta - tile.a) > .004) busy = true; else tile.a = tile.ta;
  if (tile.a > .004) { const s = tile.s * (.92 + .08 * tile.a), o = (tile.s - s) / 2; cx.globalAlpha = tile.a; cx.fillStyle = '#fff'; cx.beginPath(); cx.roundRect(tile.x + o, tile.y + o, s, s, s * .1); cx.fill(); cx.globalAlpha = 1; }
  const near = mouse.live && now - mouse.live < 900 && !calm.matches;
  if (near) busy = true;
  for (const p of P) {
    if (p.Q) { if (now >= p.at) { p.T = p.Q; p.Q = null; const dx = p.T.x - p.x, dy = p.T.y - p.y; p.vx += -dy * 1.6; p.vy += dx * 1.6; } else busy = true; }
    const t = p.T; if (!t) continue;
    if (!calm.matches) {
      let ax = (t.x - p.x) * 46 - p.vx * 11.5, ay = (t.y - p.y) * 46 - p.vy * 11.5;
      if (near) { const dx = p.x - mouse.x, dy = p.y - mouse.y, q = dx * dx + dy * dy; if (q < 6400 && q > 1) { const f = (1 - Math.sqrt(q) / 80) * 5200 / Math.sqrt(q); ax += dx * f; ay += dy * f; } }
      p.vx += ax * dt; p.vy += ay * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      const e = Math.min(1, dt * 5); p.r += (t.r - p.r) * e; for (let j = 0; j < 4; j++) p.c[j] += (t.c[j] - p.c[j]) * e;
      if (Math.abs(p.vx) + Math.abs(p.vy) + Math.abs(t.x - p.x) + Math.abs(t.y - p.y) > .25 || Math.abs(t.c[0] - p.c[0]) > 1 || Math.abs(t.r - p.r) > .05) busy = true;
    }
    cx.fillStyle = `rgba(${p.c[0] | 0},${p.c[1] | 0},${p.c[2] | 0},${p.c[3].toFixed(3)})`;
    cx.beginPath(); cx.arc(p.x, p.y, Math.max(0, p.r), 0, 6.2832); cx.fill();
  }
  // quelques images de plus une fois tout posé : un dessin unique peut être perdu par le navigateur
  idle = busy ? 0 : idle + 1;
  raf = idle < 30 ? requestAnimationFrame(tick) : 0;
}
function size() { W = innerWidth; H = innerHeight; dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; }

/* ── Effets communs ─────────────────────────────────────── */
const fr = (n, d = 0) => n.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
const timers = new Map();
function count(name, to, dec = 0, ms = 900) {
  const el = $(`[data-count="${name}"]`), from = parseFloat(el.dataset.v ?? to); cancelAnimationFrame(timers.get(name));
  el.dataset.v = to;
  if (calm.matches || from === to) { el.textContent = fr(to, dec); return; }
  const t0 = performance.now();
  (function run(t) { const k = Math.min(1, Math.max(0, (t - t0) / ms)), e = 1 - (1 - k) ** 3; el.textContent = fr(from + (to - from) * e, dec); if (k < 1) timers.set(name, requestAnimationFrame(run)); })(t0);
}
function spread(el, color, from, ms) {   // une couleur s'étale en cercle
  el.style.background = color;
  if (calm.matches) { el.style.clipPath = 'none'; return Promise.resolve(); }
  el.style.clipPath = 'none';
  return el.animate([{ clipPath: `circle(0 at ${from})` }, { clipPath: `circle(150% at ${from})` }], { duration: ms, easing: 'cubic-bezier(.5,0,.2,1)' }).finished.catch(() => {});
}
const wipe = $('#wipe'); let wipeId = 0;
function scene(name, dir) {
  if (document.body.dataset.scene === name) return;
  const id = ++wipeId, deep = name === 'deep';
  spread(wipe, deep ? 'var(--deep)' : 'var(--page)', dir < 0 ? '100% 0%' : '0% 0%', 750).then(() => { if (id !== wipeId) return; document.body.style.background = ''; wipe.style.clipPath = ''; });
  document.body.style.background = deep ? 'var(--page)' : 'var(--deep)';
  document.body.dataset.scene = name;
  if (calm.matches) document.body.style.background = '';
}

/* ── Diapos particulières ───────────────────────────────── */
const SHOTS = [['2026-05-28', '28 de maio', 'o primeiro site, em azul e em francês'], ['2026-05-31', '31 de maio', 'o nome Agentica e suas cores'], ['2026-06-12', '12 de junho', 'primeira reformulação'], ['2026-06-20', '20 de junho', 'segunda reformulação'], ['2026-06-30', '30 de junho', 'terceira reformulação, com um modo escuro'], ['2026-12-27', '27 de dezembro', 'o novo site, construído em torno das decisões']];
const cover = $('[data-cover]'); let shotTimer = 0;
SHOTS.forEach(([f, d, t], i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<img src="img/${f}.jpg" alt="Página inicial do site em ${d}: ${t}." width="1000" height="625" draggable="false">`; b.onclick = () => { clearInterval(shotTimer); shot(i); }; cover.append(b); });
function shot(a) {
  [...cover.children].forEach((b, i) => { const d = i - a; b.style.setProperty('--d', d); b.style.setProperty('--m', Math.abs(d)); b.style.setProperty('--g', Math.sign(d)); b.style.setProperty('--sh', (a - (SHOTS.length - 1) / 2) * 18); });
  $('[data-caption]').innerHTML = `<b>${SHOTS[a][1]}</b>, ${SHOTS[a][2]}`;
}
const TRIES = [
  { d: 10, c: '#0d74ce', v: 4.77, w: '28 de maio, um azul', m: 'Texto branco sobre este azul', s: 'A primeira cor do projeto. Ela passa do mínimo.' },
  { d: 12, c: '#12a594', v: 3.07, w: '30 de maio, o verde-azulado da marca', m: 'Texto branco sobre este tom', s: 'O documento afirmava 4,6. A medição diz 3,07.' },
  { d: 18, c: '#008573', v: 4.45, w: '5 de junho, um tom mais escuro', m: 'Texto neste tom, escrito na página', s: 'Sobre branco puro, chega a 4,56. Mas minha página não é de um branco\u00a0puro.' },
  { d: 19, c: '#007a68', v: 5.14, w: '6 de junho, escurecido à mão', m: 'Texto neste tom, escrito na página', s: 'Passa. Mas este tom não existe em nenhuma paleta.' },
  { d: 219, c: '#008573', v: 11.75, w: '23 de dezembro, duas cores', m: 'A cor que escreve, na página', s: 'Uma cor da paleta para pintar, outra, mais escura, para\u00a0escrever.', pair: true }
];
const paint = $('[data-paint]'), coat = $('.coat', paint);
function tint(v) {
  document.documentElement.style.setProperty('--agtc-semantic-color-action-primary', `var(--agtc-primitive-color-${HUES[v]})`);
  $$('[data-chips] i').forEach((e, i) => e.classList.toggle('sel', i === Object.keys(HUES).indexOf(v)));
  if (pick.value !== v) pick.value = v;
  $$('.flow i').forEach((e, i) => { e.classList.remove('go'); void e.offsetWidth; setTimeout(() => e.classList.add('go'), i * 260); });
}
pick.addEventListener('change', e => tint(e.detail.value));
const DEC = [[18, 'em um só dia, 28\u00a0de\u00a0maio'], [62, 'em 15\u00a0de\u00a0junho'], [120, 'hoje']];
const hooks = {
  decisions(s) { count('decisions', DEC[s][0]); $('[data-swap=decisions]').textContent = DEC[s][1];
    $$('[data-sheets] i').forEach((e, i) => { e.style.setProperty('--k', i < 18 ? i : i < 62 ? i - 18 : i - 62); e.classList.toggle('lit', i < DEC[s][0]); }); },
  tokens(s) { tint(Object.keys(HUES)[s]); },
  accessibilite(s) { $('[data-cells]').classList.toggle('done', !!s); count('defauts', s ? 0 : 76, 0, 1100); $('[data-swap=defauts]').innerHTML = s ? "problemas de acessibilidade, no&nbsp;mesmo&nbsp;dia" : "problemas de acessibilidade, em 6&nbsp;de&nbsp;junho"; },
  site(s, fresh) { clearInterval(shotTimer); if (!fresh || calm.matches) return shot(SHOTS.length - 1); let a = 0; shot(0); shotTimer = setInterval(() => { shot(++a); if (a === SHOTS.length - 1) clearInterval(shotTimer); }, 760); },
  couleur(s, fresh) {
    const t = TRIES[s], before = getComputedStyle(coat).backgroundColor, ok = t.v >= 4.5;
    paint.style.background = fresh ? t.c : before; spread(coat, t.c, '50% 100%', 750); $('[data-write]').style.color = t.pair ? '#0d3d38' : t.c;
    $('[data-when]').textContent = t.w; $('[data-measure]').textContent = t.m; $('[data-say]').textContent = t.s; count('ratio', t.v, 2);
    const g = $('.gauge i'); g.style.transform = `scaleX(${Math.min(1, t.v / 12)})`; g.classList.toggle('ko', !ok);
  }
};
const f = $('#f');
function recv() {
  const d = new FormData(f);
  $('[data-recv]').innerHTML = '';
  [['prenom', 'Nome'], ['nouvelles', 'Novidades'], ['rappels', 'Lembretes']].forEach(([n, l]) => { const v = d.get(n), row = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = l; b.textContent = v || 'nada por enquanto'; if (!v) b.className = 'no'; row.append(a, b); $('[data-recv]').append(row); });
}
['input', 'agtc-input', 'agtc-change'].forEach(e => f.addEventListener(e, () => setTimeout(recv)));
f.addEventListener('submit', e => { e.preventDefault(); recv(); });

/* ── Navigation ─────────────────────────────────────────── */
const steps = i => +(slides[i].dataset.steps || 0);
function show(i, s, quick) {
  const fresh = i !== cur, dir = i < cur ? -1 : 1, sec = slides[i];
  if (fresh && cur >= 0) { if (slides[cur].id === 'tokens') tint('teal'); clearInterval(shotTimer); }
  cur = i; step = s;
  if (fresh) { slides.forEach((x, k) => { x.classList.toggle('on', k === i); x.inert = k !== i; }); sec.scrollTop = 0; scene(sec.dataset.scene, dir); }
  sec.dataset.now = s;
  $$('[data-s]', sec).forEach(e => e.classList.toggle('vis', +e.dataset.s <= s));
  hooks[sec.id]?.(s, fresh);
  form(quick ? 0 : fresh ? 650 : 250);
  $('#count').textContent = `${i + 1} de ${slides.length}`;
  $('#notetext').textContent = $(':scope>aside', sec).textContent;
  const start = i === 0 && s === 0, end = i === slides.length - 1 && s === steps(i), bf1 = $('#bfirst'), bx = $('#bnext');
  if (start && document.activeElement === bf1) bx.focus();
  bf1.disabled = $('#bprev').disabled = start; bx.disabled = end;
  bf1.classList.toggle('main', end); bx.classList.toggle('main', !end);
  if (fresh && !quick) try { history.replaceState(null, '', '#' + sec.id); } catch { /* cadre fermé */ }
}
const next = () => step < steps(cur) ? show(cur, step + 1) : cur < slides.length - 1 && show(cur + 1, 0);
const prev = () => step > 0 ? show(cur, step - 1) : cur > 0 && show(cur - 1, steps(cur - 1));
const first = () => show(0, 0);
$('#bnext').onclick = next; $('#bprev').onclick = prev; $('#bfirst').onclick = first;
const notes = $('#notes'), bn = $('#bnotes');
const toggleNotes = () => { notes.hidden = !notes.hidden; bn.setAttribute('aria-expanded', !notes.hidden); };
bn.onclick = toggleNotes;
const bf = $('#bfull'); if (!document.fullscreenEnabled) bf.hidden = true;
const full = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => { bf.hidden = true; });
bf.onclick = full;
addEventListener('keydown', e => {
  if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
  const path = e.composedPath().filter(n => n.tagName).map(n => n.tagName), own = path.some(t => /^(INPUT|TEXTAREA|SELECT|AGTC-)/.test(t)), press = own || path.some(t => /^(BUTTON|A)$/.test(t));
  const k = e.key;
  if (k === 'Escape' && !notes.hidden) return toggleNotes();
  if (own && !/^Page/.test(k)) return;
  if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !press)) { e.preventDefault(); next(); }
  else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); prev(); }
  else if (k === 'Home') { e.preventDefault(); first(); }
  else if (k === 'i' || k === 'I') first();
  else if (k === 'End') { e.preventDefault(); show(slides.length - 1, 0); }
  else if (k === 'n' || k === 'N') toggleNotes();
  else if ((k === 'f' || k === 'F') && !bf.hidden) full();
});
let down = null;
const stage = $('#stage');
stage.addEventListener('pointerdown', e => { down = e.pointerType === 'mouse' || e.composedPath().some(n => /^AGTC-/.test(n.tagName || '')) ? null : [e.clientX, e.clientY]; });
stage.addEventListener('pointerup', e => { if (!down) return; const dx = e.clientX - down[0], dy = e.clientY - down[1]; down = null; if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) dx < 0 ? next() : prev(); });
stage.addEventListener('pointercancel', () => { down = null; });
addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; mouse.x = e.clientX; mouse.y = e.clientY; mouse.live = performance.now(); if (!calm.matches) wake(); });
addEventListener('hashchange', () => { const i = slides.findIndex(s => '#' + s.id === location.hash); if (i >= 0 && i !== cur) show(i, 0); });
$('agtc-link[href="#composants"]').addEventListener('click', e => e.preventDefault());
cv.addEventListener('contextrestored', () => form(0));
let rz = 0; addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { size(); form(0); }); });
slides.forEach(s => s.addEventListener('scroll', () => { if (s === slides[cur] && s.dataset.form) form(0); }, { passive: true }));

/* ── Départ ─────────────────────────────────────────────── */
size(); recv(); tint('teal');
P.forEach(p => { p.x = Math.random() * W; p.y = Math.random() * H; p.r = 2; });
const start = Math.max(0, slides.findIndex(s => '#' + s.id === location.hash));
document.body.dataset.scene = slides[start].dataset.scene;
let begun = false;
const begin = () => { if (begun) return; begun = true; show(start, 0); };
document.fonts.ready.then(begin); setTimeout(begin, 1200);
window.deck = { next, prev, show, get at() { return [cur, step]; }, slides, steps, get still() { return !raf; } };
})();
