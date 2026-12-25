'use strict';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);

// plays the steps [time in ms, step] of a small board over and over while it is on screen; the last step is null
function playLoop(box, T) {
  if (calm) return;
  let seen = false, t0 = 0, i = 0;
  function tick() {
    if (!seen || document.hidden) { setTimeout(tick, 400); return; }
    if (!t0) { t0 = performance.now(); i = 0; }
    const t = performance.now() - t0;
    while (i < T.length && T[i][0] <= t) { const f = T[i++][1]; if (f) f(); else { t0 = 0; break; } }
    setTimeout(tick, i < T.length && t0 ? Math.max(10, T[i][0] - t) : 0);
  }
  new IntersectionObserver(es => { seen = es[0].isIntersecting; }, { threshold: .3 }).observe(box);
  tick();
}

// ---------------- the ice: every stone can be flicked, and every hit passes the push on ----------------
{
  const ice = $('ice');
  const S = [...ice.querySelectorAll('.stone')].map(el => ({ el, hx: 0, hy: 0, x: 0, y: 0, vx: 0, vy: 0, r: 0 }));
  let W = 0, H = 0, held = null, raf = 0, last = 0, rest = 0, homing = false, opening = 0;
  const put = s => { s.el.style.transform = `translate(${(s.x - s.hx).toFixed(1)}px,${(s.y - s.hy).toFixed(1)}px)`; };
  function measure() {   // home = where the stylesheet puts the stone
    W = ice.clientWidth; H = ice.clientHeight;
    const o = ice.getBoundingClientRect();
    for (const s of S) {
      s.el.style.transform = 'none';
      const b = s.el.getBoundingClientRect();
      s.r = b.width / 2; s.x = s.hx = b.left - o.left + s.r; s.y = s.hy = b.top - o.top + s.r; s.vx = s.vy = 0; put(s);
    }
  }
  const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  function step(dt) {
    for (const s of S) {
      if (s === held) {
        const k = Math.min(1, dt * 30), nx = s.x + (s.tx - s.x) * k, ny = s.y + (s.ty - s.y) * k;
        s.vx = (nx - s.x) / dt; s.vy = (ny - s.y) / dt; s.x = nx; s.y = ny;
      } else {
        s.x += s.vx * dt; s.y += s.vy * dt;
        const f = Math.exp(-.85 * dt); s.vx *= f; s.vy *= f;
        if (Math.hypot(s.vx, s.vy) < 9) s.vx = s.vy = 0;
      }
      if (s.x < s.r) { s.x = s.r; s.vx = Math.abs(s.vx) * .8; } else if (s.x > W - s.r) { s.x = W - s.r; s.vx = -Math.abs(s.vx) * .8; }
      if (s.y < s.r) { s.y = s.r; s.vy = Math.abs(s.vy) * .8; } else if (s.y > H - s.r) { s.y = H - s.r; s.vy = -Math.abs(s.vy) * .8; }
    }
    for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) {
      const a = S[i], b = S[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, over = a.r + b.r - d;
      if (over <= 0) continue;
      const nx = dx / d, ny = dy / d, ma = a === held ? 0 : 1 / (a.r * a.r), mb = b === held ? 0 : 1 / (b.r * b.r), m = ma + mb;
      a.x -= nx * over * ma / m; a.y -= ny * over * ma / m; b.x += nx * over * mb / m; b.y += ny * over * mb / m;
      const v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      if (v < 0) { const p = -1.94 * v / m; a.vx -= p * ma * nx; a.vy -= p * ma * ny; b.vx += p * mb * nx; b.vy += p * mb * ny; }
    }
  }
  function frame(now) {
    raf = 0;
    const dt = Math.min(.04, Math.max(.001, (now - last) / 1000)); last = now;
    if (opening) {   // same timing as the opening of the games: K glides in and hits S, S hits the last K
      const t = now - opening, ease = (a, ms) => { const q = Math.min(1, Math.max(0, (t - a) / ms)); return 1 - (1 - q) ** 3; };
      const [a, b, c] = S.slice(-3), D = a.r * 2, mix = (p, q, k) => p + (q - p) * k;
      a.x = mix(-a.r, a.hx, ease(150, 480)); b.x = mix(a.hx + D, b.hx, ease(630, 220)); c.x = mix(b.hx + D, c.hx, ease(840, 240));
      S.forEach(put);
      if (t > 1100) { opening = 0; return; }
    } else if (homing) {
      const k = 1 - Math.exp(-5 * dt); let far = 0;
      for (const s of S) { s.x += (s.hx - s.x) * k; s.y += (s.hy - s.y) * k; far = Math.max(far, Math.abs(s.hx - s.x), Math.abs(s.hy - s.y)); }
      if (far < .4) { for (const s of S) { s.x = s.hx; s.y = s.hy; } homing = false; S.forEach(put); return; }
      S.forEach(put);
    } else {
      for (let i = 0; i < 4; i++) step(dt / 4);
      S.forEach(put);
      rest = held || S.some(s => s.vx || s.vy) ? 0 : rest + dt;
      if (rest > 1.4) { homing = true; rest = 0; }
    }
    raf = requestAnimationFrame(frame);
  }
  const push = (s, vx, vy) => { opening = 0; homing = false; rest = 0; s.vx = vx; s.vy = vy; run(); };
  for (const s of S) {
    let sx = 0, sy = 0, gx = 0, gy = 0, moved = false;
    const at = e => { const o = ice.getBoundingClientRect(); return [e.clientX - o.left, e.clientY - o.top]; };
    s.el.addEventListener('pointerdown', e => {
      if (e.button) return;
      const [x, y] = at(e);
      endDemo(); played = true;
      s.el.setPointerCapture(e.pointerId); held = s; moved = false; sx = x; sy = y; gx = s.x - x; gy = s.y - y; s.tx = s.x; s.ty = s.y;
      push(s, 0, 0);
    });
    s.el.addEventListener('pointermove', e => {
      if (held !== s) return;
      const [x, y] = at(e); if (Math.hypot(x - sx, y - sy) > 6) moved = true;
      if (moved) { s.tx = x + gx; s.ty = y + gy; }
    });
    const drop = () => {
      if (held !== s) return;
      held = null;
      if (moved) { const v = Math.hypot(s.vx, s.vy), k = Math.min(1, 2600 / (v || 1)); push(s, s.vx * k, s.vy * k); }
      else {   // a tap pushes the stone away from the finger
        const dx = -gx, dy = -gy, d = Math.hypot(dx, dy);
        d < s.r * .15 ? push(s, 1300, 0) : push(s, -dx / d * 1300, -dy / d * 1300);
      }
    };
    s.el.addEventListener('pointerup', drop); s.el.addEventListener('pointercancel', drop);
    s.el.addEventListener('keydown', e => {
      const v = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], Enter: [1, 0], ' ': [1, 0] }[e.key];
      if (v) { e.preventDefault(); endDemo(); played = true; push(s, v[0] * 1300, v[1] * 1300); }
    });
  }
  // a hand takes the yellow stone and throws it at the first K: it shows what to do, a few times, until the visitor plays
  const hand = $('hand'), wait = ms => { clearTimeout(timer); timer = setTimeout(() => demo(false), ms); };
  let played = false, shows = 0, timer = 0, demoing = 0;
  function endDemo() { if (demoing) { cancelAnimationFrame(demoing); demoing = 0; if (held === S[0]) held = null; } hand.className = 'hand'; }
  function demo(asked) {
    if (!asked && (played || shows > 3)) return;
    if (demoing || held) return;
    if (!asked && (raf || document.hidden || scrollY > H * .4)) return wait(1500);
    shows++;
    const s = S[0], t = S[2], t0 = performance.now(), go = 700, end = 1150;
    let ux = 0, uy = 0, x0 = 0, y0 = 0, pull = 0;
    const put2 = (x, y) => { hand.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; };
    const tick = now => {
      const q = now - t0;
      if (q < go) { put2(s.x, s.y); hand.className = q > go - 250 ? 'hand on press' : 'hand on'; }
      else if (q < end) {
        if (held !== s) {
          const dx = t.x - s.x, dy = t.y - s.y, d = Math.hypot(dx, dy) || 1;
          ux = dx / d; uy = dy / d; x0 = s.x; y0 = s.y; pull = Math.max(0, Math.min(150, (d - s.r - t.r) * .6));
          push(s, 0, 0); held = s;
        }
        const k = ((q - go) / (end - go)) ** 2;
        s.tx = x0 + ux * pull * k; s.ty = y0 + uy * pull * k; put2(s.tx, s.ty);
      } else { demoing = 0; held = null; hand.className = 'hand'; push(s, ux * 1900, uy * 1900); wait(3000); return; }
      demoing = requestAnimationFrame(tick);
    };
    demoing = requestAnimationFrame(tick);
  }
  $('try').addEventListener('click', () => demo(true));
  if (!calm) wait(2000);
  let w0 = 0;
  measure(); w0 = W;
  // phones change the height while scrolling; only a real change of layout puts the stones back
  new ResizeObserver(() => { if (ice.clientWidth !== w0 || Math.abs(ice.clientHeight - H) > 2) { endDemo(); opening = 0; homing = false; held = null; measure(); w0 = W; } }).observe(ice);
  if (!calm && scrollY < 50) { opening = performance.now(); run(); }
}

// ---------------- the games: a tab slides its game into view, and a swipe moves the tabs along ----------------
{
  const box = $('slides'), tabs = [...$('tabs').children], slides = tabs.map(a => $(a.hash.slice(1)));
  let now = 0, w0 = box.clientWidth, raf = 0;
  const mark = i => {
    if (i === now || !tabs[i]) return;
    tabs[now].removeAttribute('aria-current'); tabs[now = i].setAttribute('aria-current', 'true');
    const t = $('tabs'), a = tabs[i]; t.scrollTo({ left: a.offsetLeft - t.offsetLeft - (t.clientWidth - a.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
    history.replaceState({ game: i }, '');   // coming back opens the same game. Never in the address: a phone keeps it, and the next visit would start halfway down the page
  };
  tabs.forEach((a, i) => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    box.scrollTo({ left: i * box.clientWidth, behavior: calm ? 'auto' : 'smooth' });
    // the slide has to be on screen too: on the first screen only the tabs are
    const r = box.getBoundingClientRect();
    if (r.bottom > innerHeight || r.top < 0) $('all').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  }));
  box.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (box.clientWidth === w0) mark(Math.round(box.scrollLeft / w0)); }); }, { passive: true });
  new ResizeObserver(() => { if (box.clientWidth !== w0) { w0 = box.clientWidth; box.scrollTo({ left: now * w0, behavior: 'instant' }); } }).observe(box);
  const back = history.state && history.state.game;
  if (tabs[back]) { box.scrollTo({ left: back * w0, behavior: 'instant' }); mark(back); }
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);   // an address saved with an old #name
  // links inside the page scroll without leaving their name in the address
  for (const a of document.querySelectorAll('.top a[href^="#"]')) a.addEventListener('click', e => { e.preventDefault(); $(a.hash.slice(1)).scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); });
}

// ---------------- Seamglow: the vase comes apart along its own seams ----------------
{
  const box = $('vase'), btn = $('crack');
  // seam corners in thousandths of the picture; each shard also reaches past the outline of the vase
  const P = { A: [275, 183], B: [493, 345], C: [662, 202], D: [678, 165], E: [488, 401], F: [407, 470], G: [308, 445], H: [254, 362], I: [168, 712], J: [455, 650], K: [286, 808], L: [680, 528], M: [732, 618], N: [864, 686] };
  const SH = [   // [corners, where it falls: x %, y %, turn]
    [['K', 'J', 'M', 'N', [930, 686], [930, 900], [200, 900], [200, 808]], 0, 0, 0],
    [['A', 'B', 'C', 'D', [678, 140], [260, 140]], -3, -13, -14],
    [['A', 'B', 'E', 'F', 'G', 'H', [230, 362], [230, 183]], -15, -7, -24],
    [['H', 'G', 'I', [70, 712], [70, 362]], -5, 9, -18],
    [['G', 'F', 'J', 'K', [150, 808], 'I'], -13, 6, 12],
    [['E', 'L', 'M', 'J', 'F'], 3, 2, 9],
    [['B', 'C', 'L', 'E'], 9, -11, 20],
    [['D', 'C', 'L', 'M', 'N', [930, 686], [930, 165]], 8, -1, 15]];
  const out = SH.map(() => false);
  box.innerHTML = SH.map(([c]) => {
    const pts = c.map(p => typeof p === 'string' ? P[p] : p), n = pts.length;
    const mid = [0, 1].map(k => pts.reduce((s, p) => s + Math.min(900, Math.max(100, p[k])), 0) / n / 10);
    return `<button tabindex="-1" aria-hidden="true" style="clip-path:polygon(${pts.map(p => p[0] / 10 + '% ' + p[1] / 10 + '%')});transform-origin:${mid[0]}% ${mid[1]}%"><img src="img/vase.png" width="800" height="800" alt="" draggable="false"></button>`;
  }).join('');
  const el = [...box.children];
  const show = () => {
    el.forEach((e, i) => { const [, x, y, a] = SH[i]; e.style.transform = out[i] ? `translate(${x}%,${y}%) rotate(${a}deg)` : 'none'; });
    btn.textContent = out.some(Boolean) ? 'Mend it' : 'Break the vase';
  };
  const all = v => { for (let i = 1; i < out.length; i++) out[i] = v; show(); };
  // a gold star flashes where a shard lands
  const glint = document.createElement('div'); glint.className = 'glint'; glint.setAttribute('aria-hidden', 'true'); box.append(glint);
  const mids = SH.map(([c]) => { const pts = c.map(p => typeof p === 'string' ? P[p] : p); return [0, 1].map(k => pts.reduce((s, p) => s + Math.min(880, Math.max(120, p[k])), 0) / pts.length / 10); });
  const shine = i => {
    const g = document.createElement('i'); g.style.left = mids[i][0] + '%'; g.style.top = mids[i][1] + '%'; glint.append(g);
    g.animate([{ opacity: 0, transform: 'scale(.2) rotate(0)' }, { opacity: 1, transform: 'scale(1.15) rotate(45deg)', offset: .35 }, { opacity: 0, transform: 'scale(.4) rotate(90deg)' }], { duration: 700, easing: 'ease-out' }).onfinish = () => g.remove();
  };
  const mend = i => { out[i] = false; show(); if (!calm) setTimeout(() => shine(i), 420); };
  // on its own: break, then put the shards back one by one, then rest; stops for good once the visitor plays
  let auto = !calm, seen = false, timer = 0;
  const wait = (f, ms) => { clearTimeout(timer); timer = setTimeout(f, ms); };
  function play(stepNo = 0) {
    if (!auto) return;
    if (!seen || document.hidden) return wait(() => play(stepNo), 600);
    if (stepNo === 0) { all(true); return wait(() => play(1), 1400); }
    const left = out.map((o, i) => o ? i : -1).filter(i => i > 0);
    if (left.length) { mend(left[Math.random() * left.length | 0]); return wait(() => play(1), 620); }
    wait(() => play(0), 2600);
  }
  const stop = () => { auto = false; clearTimeout(timer); };
  el.forEach((e, i) => e.addEventListener('click', () => {
    stop();
    if (out[i]) mend(i); else if (!out.some(Boolean)) all(true);
  }));
  btn.addEventListener('click', () => {
    stop();
    if (out.some(Boolean)) out.forEach((o, i) => { if (o) mend(i); });
    else all(true);
  });
  new IntersectionObserver(es => { seen = es[0].isIntersecting; }, { threshold: .35 }).observe(box);
  if (auto) wait(() => play(0), 900);
}

// ---------------- Glacipop: one flick, a chain of three hits, and a line of three pops ----------------
{
  const box = $('rink');
  // stones: colour class, glyph, start cell. Blue waits off the board on the left.
  const G = { red: 'M10 4a6 6 0 1 0 .01 0z', yel: 'M10 1 19 18H1z', blu: 'M3 3h14v14H3z', gre: 'M10 0 17 10 10 20 3 10z', pur: 'M7 1h6v6h6v6h-6v6H7v-6H1V7h6z' };
  const START = { b: ['blu', -1, 1], r: ['red', 2, 1], y: ['yel', 4, 1], y0: ['yel', 5, 0], y2: ['yel', 5, 2], g: ['gre', 0, 3], p: ['pur', 2, 3], r2: ['red', 3, 0], b2: ['blu', 4, 3] };
  const st = {};
  for (const k in START) {
    const [c] = START[k], e = document.createElement('span');
    e.className = 'stone ' + c; e.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${G[c]}"/></svg>`;
    box.append(e); st[k] = e;
  }
  const at = (e, x, y, ms = 0, ease = 'linear') => { e.style.transition = `transform ${ms}ms ${ease},opacity .3s`; e.style.transform = `translate(${(x * 1.25 + .125) * 100}%,${(y * 1.25 + .125) * 100}%)`; };
  const fx = (cls, x, y, html, kf, ms) => {
    const e = document.createElement('div'); e.className = 'fx ' + cls; e.innerHTML = html || '';
    e.style.left = (x + .5) / 6 * 100 + '%'; e.style.top = (y + .5) / 4 * 100 + '%'; box.append(e);
    e.animate(kf, { duration: ms, easing: 'ease-out', fill: 'forwards' }).onfinish = () => e.remove();
  };
  const ring = (x, y) => fx('ring', x, y, '', [{ transform: 'scale(.45)', opacity: 1 }, { transform: 'scale(1.5)', opacity: 0 }], 420);
  function reset(show) {
    for (const k in st) { const [, x, y] = START[k]; at(st[k], x, y); st[k].style.opacity = show ? 1 : 0; }
  }
  // [time in ms, step]
  const T = [
    [0, () => reset(true)],
    [500, () => fx('aim', -.15, 1, '<svg viewBox="0 0 20 20"><path d="M4 2l10 8-10 8z"/></svg>', [{ opacity: 0, transform: 'translateX(-40%)' }, { opacity: 1, transform: 'translateX(0)', offset: .4 }, { opacity: 1, transform: 'translateX(30%)', offset: .7 }, { opacity: 0, transform: 'translateX(60%)' }], 800)],
    [1300, () => at(st.b, 1, 1, 330)],
    [1630, () => { ring(2, 1); at(st.r, 3, 1, 230); }],
    [1860, () => { ring(4, 1); at(st.y, 5, 1, 240, 'cubic-bezier(.2,.7,.4,1)'); }],
    [2280, () => {
      for (const k of ['y0', 'y', 'y2']) { const e = st[k]; e.style.transition = 'transform .32s ease-out,opacity .32s'; e.style.transform += ' scale(1.35)'; e.style.opacity = 0; }
      fx('pts', 5, 1, '+60', [{ opacity: 0, transform: 'translateY(30%) scale(.6)' }, { opacity: 1, transform: 'translateY(-20%) scale(1.1)', offset: .3 }, { opacity: 0, transform: 'translateY(-120%) scale(1)' }], 1300);
    }],
    [4300, () => reset(false)],
    [4800, null]];
  reset(true);
  playLoop(box, T);
}

// ---------------- Doublide: one throw that merges 2, 4, 8 and ends as 16 ----------------
{
  const box = $('merge');
  const PAL = { 2: ['#d4f1ff', '#86bfe2', '#18375a'], 4: ['#8ee6f7', '#45a9c9', '#0b3446'], 8: ['#4fd6c6', '#26988c', '#05302b'], 16: ['#62dc8c', '#2f9f58', '#05331a'], 32: ['#bde65c', '#7fa92a', '#263a05'], 64: ['#ffd94f', '#c39a17', '#3b2a00'] };
  const pos = (x, y) => `translate(${((x + .07) / .86 * 100).toFixed(2)}%,${((y + .07) / .86 * 100).toFixed(2)}%)`;
  for (let y = 0; y < 3; y++) for (let x = 0; x < 5; x++) { const c = document.createElement('i'); c.className = 'cell'; c.style.transform = pos(x, y); box.append(c); }
  const START = { a: [2, 0, 1], b: [2, 2, 1], c: [4, 3, 1], d: [8, 4, 1], e: [16, 1, 0], f: [4, 3, 0], g: [64, 0, 2], h: [32, 2, 2], i: [2, 4, 2] };
  const st = {};
  const paint = (e, n) => { const [f, s, t] = PAL[n]; e.textContent = n; e.style.setProperty('--f', f); e.style.setProperty('--e', s); e.style.setProperty('--n', t); };
  for (const k in START) { const e = document.createElement('b'); e.className = 'tile'; box.append(e); st[k] = e; }
  box.append(st.a);   // the thrown tile stays on top
  const go = (e, x, y, ms) => { e.style.transition = `transform ${ms}ms linear,opacity .3s`; e.style.transform = pos(x, y); };
  const fx = (cls, x, y, text, kf, ms) => {
    const e = document.createElement('div'); e.className = 'fx ' + cls; e.textContent = text;
    e.style.left = (x + .5) / 5 * 100 + '%'; e.style.top = (y + .5) / 3 * 100 + '%'; box.append(e);
    e.animate(kf, { duration: ms, easing: 'ease-out', fill: 'forwards' }).onfinish = () => e.remove();
  };
  function reset(show) {
    for (const k in st) { const [n, x, y] = START[k]; paint(st[k], n); go(st[k], x, y, 0); st[k].style.opacity = show ? 1 : 0; }
  }
  const merge = (gone, x, n) => {
    st[gone].style.transition = 'none'; st[gone].style.opacity = 0; paint(st.a, n);
    st.a.animate([{ scale: 1.18 }, { scale: 1 }], { duration: 200, easing: 'ease-out' });
    fx('ring', x, 1, '', [{ transform: 'scale(.7)', opacity: 1 }, { transform: 'scale(1.5)', opacity: 0 }], 420);
  };
  const T = [
    [0, () => reset(true)],
    [900, () => st.a.animate([{ scale: 1 }, { scale: 1.1 }, { scale: 1 }], { duration: 380 })],
    [1300, () => go(st.a, 2, 1, 360)],
    [1660, () => { merge('b', 2, 4); go(st.a, 3, 1, 260); }],
    [1920, () => { merge('c', 3, 8); go(st.a, 4, 1, 260); }],
    [2180, () => { merge('d', 4, 16); fx('pts', 2, 1, 'CHAIN x3!', [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1.15)', offset: .2 }, { opacity: 1, transform: 'scale(1)', offset: .75 }, { opacity: 0, transform: 'translateY(-40%)' }], 1700); }],
    [4600, () => reset(false)],
    [5100, null]];
  reset(true);
  playLoop(box, T);
}

// ---------------- Bumpguin: blue bumps green home, then slides home; drawn with the game's own art.js ----------------
{
  const cv = $('floe'), g = cv.getContext('2d'), W = 6, H = 4;
  const lerp = (a, b, k) => a + (b - a) * k, part = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  // times in ms
  const GO = 1300, HIT = 1620, HOME = 2150, GO2 = 3100, HOME2 = 3420, END = 5600, LOOP = 6100;
  let px = 0;
  const at = (x, y, f) => { g.save(); g.translate((x + .5) * 100, (y + .5) * 100); f(); g.restore(); };
  const pen = (x, y, o, rot = 0, up = 0, sq = 0) => at(x, y, () => {
    g.fillStyle = 'rgba(40,80,130,.2)'; ell(g, 0, 36, 28 - up * .3, 8); g.fill();
    g.translate(0, 36 - up); g.rotate(rot); g.scale(.98 * (1 + sq), .98 * (1 - sq)); g.translate(0, -38); peng(g, o);
  });
  const heart = (x, y, t, c) => { for (let i = 0; i < 4; i++) { const k = part(t, i * 130, i * 130 + 1000); if (k > 0 && k < 1) at(x, y, () => { g.globalAlpha = 1 - k; g.translate([-34, 30, -14, 40][i], -26 - k * 46); g.fillStyle = COL[c].c; markPath(g, 1, 8); g.fill(); }); } };
  function draw(t, now) {
    g.setTransform(px / (W * 100), 0, 0, px / (W * 100), 0, 0);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { g.fillStyle = (x + y) % 2 ? '#e1f3fd' : '#cfeafa'; g.fillRect(x * 100, y * 100, 100.5, 100.5); }
    g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 4; g.lineCap = 'round';
    for (const [x, y] of [[1, 2], [4, 2], [4, 0]]) at(x, y, () => { g.beginPath(); g.moveTo(-8, 20); g.lineTo(20, -8); g.moveTo(10, 22); g.lineTo(24, 8); g.stroke(); });
    g.lineCap = 'butt';
    const blink = p => (now / 1000 + p) % 3.4 < .13 ? 'blink' : 'open';
    at(5, 1, () => drawNest(g, 3)); at(2, 3, () => drawNest(g, 0)); at(4, 3, () => drawNest(g, 2));
    at(1, 0, () => drawRock(g, 0)); at(5, 3, () => drawSeal(g, now, 1e4, 1)); at(0, 3, () => drawBlock(g));
    // yellow is home from the start
    pen(4, 2.93, { c: 2, eye: blink(1.1) }); at(4, 3, () => drawNest(g, 2, true));
    // green waits, is bumped and slides into its nest
    const gx = lerp(3, 5, part(t, HIT, HOME)), gh = t >= HOME, gs = t > HIT && !gh, hop = (a) => Math.sin(part(t, a, a + 320) * Math.PI) * 26;
    pen(gx, gh ? .93 : 1, { c: 3, eye: gs ? 'wide' : gh ? 'happy' : blink(0), lx: gs ? 1 : t > GO ? -1 : 0, flap: gs ? .8 : 0 }, gs ? .16 : 0, gh ? hop(HOME) : 0);
    if (gh) { at(5, 1, () => drawNest(g, 3, true)); heart(5, 1, t - HOME - 150, 3); }
    // blue slides in, stops at the bump, then slides down into its own nest
    const bx = lerp(0, 2, part(t, GO, HIT)), by = lerp(1, 3, part(t, GO2, HOME2)), bh = t >= HOME2, b1 = t > GO && t < HIT, b2 = t > GO2 && !bh, sq = t < GO ? Math.sin(part(t, GO - 380, GO) * Math.PI) * .12 : Math.sin(part(t, HIT, HIT + 260) * Math.PI) * .1;
    pen(bx, bh ? 2.93 : by, { c: 0, eye: bh ? 'happy' : b2 ? 'wide' : t > HIT && t < HIT + 500 ? 'happy' : blink(2), lx: t < HIT ? 1 : 0, ly: t > GO2 - 500 ? 1 : 0, flap: b1 || b2 ? .8 : 0 }, b1 ? .16 : 0, bh ? hop(HOME2) : 0, sq);
    if (bh) { at(2, 3, () => drawNest(g, 0, true)); heart(2, 3, t - HOME2 - 150, 0); }
    const k = part(t, HIT, HIT + 420); if (k > 0 && k < 1) at(2.5, 1, () => { g.globalAlpha = 1 - k; g.strokeStyle = '#fff'; g.lineWidth = 7; ell(g, 0, 0, 22 + 46 * k, 22 + 46 * k); g.stroke(); });
    // the finished level fades into the first picture of the next round
    const f = t > END ? part(t, END, LOOP) : 1 - part(t, 0, 300); if (f > 0) { g.globalAlpha = f; g.fillStyle = '#d8effb'; g.fillRect(0, 0, 600, 400); g.globalAlpha = 1; }
  }
  let seen = false, raf = 0, t0 = 0;
  const frame = now => { raf = 0; if (!seen) return; if (!t0 || now - t0 >= LOOP) t0 = now; draw(now - t0, now); raf = requestAnimationFrame(frame); };
  const size = () => { const w = Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1)); if (w && w !== px) { px = cv.width = w; cv.height = Math.round(w * H / W); draw(calm ? 900 : 300, 900); } };
  size(); new ResizeObserver(size).observe(cv);
  if (!calm) new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen) { t0 = 0; if (!raf) raf = requestAnimationFrame(frame); } }, { threshold: .3 }).observe(cv);
}
