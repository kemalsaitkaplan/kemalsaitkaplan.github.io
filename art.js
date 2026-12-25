// Bumpguin drawings: the penguins and everything that lies on the ice. All drawn here, there are no picture files.
// Every function draws around 0,0 in a box of 100 x 100 on the canvas context g. The icon and the store pictures use this file too.

const FONT = 'ui-rounded,system-ui,-apple-system,Segoe UI,Roboto,Arial';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// ---------------- drawing: the penguins (all drawn here, no pictures) ----------------
// Five characters. Each has its own colour, its own mark (also on its nest, for colour-blind players) and its own accessory.
const COL = [
  { c: '#3d8fe6', d: '#2567b3', l: '#a9d3ff', acc: 'beanie', ac: '#ff6b5e' },
  { c: '#f2607f', d: '#bd3b5a', l: '#ffc0cd', acc: 'bow', ac: '#ffd24a' },
  { c: '#f5b21e', d: '#c2830a', l: '#ffe3a0', acc: 'scarf', ac: '#3f7fd6' },
  { c: '#37b679', d: '#1f8553', l: '#a6ebc8', acc: 'muffs', ac: '#ff9ec4' },
  { c: '#9a68e6', d: '#6d41b3', l: '#d9c2ff', acc: 'flower', ac: '#ffa63d' }];
function markPath(g, i, s) {   // round, heart, drop, leaf, square
  g.beginPath();
  if (i === 0) g.arc(0, 0, s * .82, 0, 7);
  else if (i === 1) { g.moveTo(0, s * .95); g.bezierCurveTo(-s * 1.7, -s * .2, -s * .8, -s * 1.35, 0, -s * .45); g.bezierCurveTo(s * .8, -s * 1.35, s * 1.7, -s * .2, 0, s * .95); }
  else if (i === 2) { g.moveTo(0, -s * 1.15); g.bezierCurveTo(s * .4, -s * .4, s * .85, 0, s * .8, s * .4); g.arc(0, s * .3, s * .8, .1, Math.PI - .1); g.bezierCurveTo(-s * .85, 0, -s * .4, -s * .4, 0, -s * 1.15); }
  else if (i === 3) { g.moveTo(-s, s * .8); g.bezierCurveTo(-s * 1.1, -s * .6, 0, -s * 1.1, s, -s * .9); g.bezierCurveTo(s * 1.1, s * .5, 0, s * 1.1, -s, s * .8); }
  else g.roundRect(-s * .78, -s * .78, s * 1.56, s * 1.56, s * .3);
}
const ell = (g, x, y, rx, ry, a) => { g.beginPath(); g.ellipse(x, y, rx, ry, a || 0, 0, 7); };
function bodyPath(g) { g.beginPath(); g.moveTo(0, -45); g.bezierCurveTo(23, -45, 28, -26, 30, -5); g.bezierCurveTo(35, 16, 31, 37, 0, 37); g.bezierCurveTo(-31, 37, -35, 16, -30, -5); g.bezierCurveTo(-28, -26, -23, -45, 0, -45); }
// o: { c: character, kid, eye: 'open' | 'blink' | 'happy' | 'wide', lx, ly: where it looks (-1..1), flap: 0..1, back: seen from behind, feet, label }
// drawn around 0,0 in a box of 100 x 100
function peng(g, o) {
  const K = COL[o.c], main = o.kid ? '#b4c3d3' : K.c, dark = o.kid ? '#8fa2b6' : K.d, flap = o.flap || 0;
  if (o.kid) { g.save(); g.translate(0, 10); g.scale(.76, .76); }
  if (o.feet !== 0) { g.fillStyle = '#ff9a2e'; ell(g, -12, 37, 10, 5.5, -.15); g.fill(); ell(g, 12, 37, 10, 5.5, .15); g.fill(); }
  g.fillStyle = dark;
  for (const s of [-1, 1]) { g.save(); g.translate(s * 27, -6); g.rotate(-s * (.28 + flap * 1.9)); ell(g, s * 1, 15, 7.5, 18); g.fill(); g.restore(); }
  bodyPath(g); g.fillStyle = dark; g.fill();
  g.save(); g.translate(-.8, -1.6); g.scale(.95, .955); bodyPath(g); g.fillStyle = main; g.fill(); g.restore();
  if (o.kid) { g.fillStyle = K.c; g.beginPath(); g.moveTo(-24, -26); g.bezierCurveTo(-20, -50, 20, -50, 24, -26); g.bezierCurveTo(12, -34, -12, -34, -24, -26); g.fill(); g.strokeStyle = K.c; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -43); g.quadraticCurveTo(-3, -52, -9, -53); g.moveTo(1, -43); g.quadraticCurveTo(4, -53, 10, -52); g.stroke(); g.lineCap = 'butt'; }
  if (!o.back) {
    g.fillStyle = '#fffaf1'; ell(g, -9.5, -18, 13, 13.5); g.fill(); ell(g, 9.5, -18, 13, 13.5); g.fill(); ell(g, 0, 13, 21, 21.5); g.fill(); ell(g, 0, -4, 15, 14); g.fill();
    g.fillStyle = 'rgba(255,130,140,.55)'; ell(g, -17, -10, 4.6, 3.4); g.fill(); ell(g, 17, -10, 4.6, 3.4); g.fill();
    const ink = '#1d2c42'; g.fillStyle = g.strokeStyle = ink; g.lineWidth = 3; g.lineCap = 'round';
    const lx = (o.lx || 0) * 2.2, ly = (o.ly || 0) * 2;
    for (const s of [-1, 1]) {
      const x = s * 10, y = -20;
      if (o.eye === 'happy') { g.beginPath(); g.arc(x, y + 2.5, 4.6, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
      else if (o.eye === 'blink') { g.beginPath(); g.moveTo(x - 4, y); g.lineTo(x + 4, y); g.stroke(); }
      else { const r = o.eye === 'wide' ? 5.9 : 4.7; g.fillStyle = ink; ell(g, x + lx, y + ly, r, r * 1.08); g.fill(); g.fillStyle = '#fff'; ell(g, x + lx - 1.5, y + ly - 1.8, 1.8, 1.8); g.fill(); }
    }
    g.lineCap = 'butt'; g.fillStyle = '#ff9a2e';
    g.beginPath(); g.moveTo(-6.5, -13.5); g.quadraticCurveTo(0, -18.5, 6.5, -13.5); g.quadraticCurveTo(0, o.eye === 'happy' || o.eye === 'wide' ? -3 : -6, -6.5, -13.5); g.fill();
    if (o.label) { g.font = `900 30px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = K.d; g.fillText(o.label, 0, 15); }
    else { g.save(); g.translate(0, 17); g.fillStyle = K.c; markPath(g, o.c, o.kid ? 10 : 8.5); g.fill(); g.restore(); }
  } else { g.fillStyle = dark; ell(g, 0, 33, 7, 4.5); g.fill(); }
  if (!o.kid) accessory(g, K, o.back);
  if (o.kid) g.restore();
}
function accessory(g, K, back) {
  g.fillStyle = g.strokeStyle = K.ac;
  if (K.acc === 'beanie') {
    g.beginPath(); g.moveTo(-22, -31); g.bezierCurveTo(-20, -55, 20, -55, 22, -31); g.closePath(); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-24, -37, 48, 10.5, 5); g.fill(); ell(g, 0, -51, 6.5, 6.5); g.fill();
  } else if (K.acc === 'bow') {
    g.save(); g.translate(13, -42); g.rotate(.35); g.beginPath(); g.moveTo(0, 0); g.lineTo(-13, -9); g.lineTo(-13, 9); g.closePath(); g.moveTo(0, 0); g.lineTo(13, -9); g.lineTo(13, 9); g.closePath(); g.lineJoin = 'round'; g.lineWidth = 4; g.stroke(); g.fill();
    g.fillStyle = '#fff'; ell(g, 0, 0, 4.4, 4.4); g.fill(); g.restore();
  } else if (K.acc === 'scarf') {
    g.beginPath(); g.moveTo(-27, -9); g.quadraticCurveTo(0, 5, 27, -9); g.lineTo(29, 1); g.quadraticCurveTo(0, 15, -29, 1); g.closePath(); g.fill();
    if (!back) { g.beginPath(); g.roundRect(10, 2, 11, 21, 4); g.fill(); g.fillStyle = 'rgba(255,255,255,.65)'; g.fillRect(10, 15, 11, 3.5); }
  } else if (K.acc === 'muffs') {
    g.lineWidth = 5; g.beginPath(); g.arc(0, -24, 25, Math.PI * 1.06, Math.PI * 1.94); g.stroke(); ell(g, -25, -21, 7.5, 9); g.fill(); ell(g, 25, -21, 7.5, 9); g.fill();
  } else { g.save(); g.translate(-14, -41); for (let i = 0; i < 5; i++) { ell(g, Math.cos(i * 1.257) * 6.6, Math.sin(i * 1.257) * 6.6, 5, 5); g.fill(); } g.fillStyle = '#fff6c9'; ell(g, 0, 0, 4.4, 4.4); g.fill(); g.restore(); }
}
function pengAt(x, y, size, o, rot, sx, sy) { ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.scale(size / 100 * (sx || 1), size / 100 * (sy || 1)); peng(ctx, o); ctx.restore(); }

// ---------------- drawing: things on the ice ----------------
function drawNest(g, c, front) {   // front: only the stones in front of a sitting penguin
  const K = COL[c];
  if (!front) { g.fillStyle = K.c + '38'; ell(g, 0, 8, 38, 31); g.fill(); g.save(); g.translate(0, 8); g.fillStyle = K.c; markPath(g, c, 15); g.fill(); g.restore(); }
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2 + .2, y = 8 + Math.sin(a) * 31; if (front && y < 20) continue;
    g.fillStyle = K.d; ell(g, Math.cos(a) * 39, y + 2, 10, 8, a); g.fill(); g.fillStyle = i % 3 ? K.c : K.l; ell(g, Math.cos(a) * 39, y, 9.4, 7, a); g.fill();
  }
}
function drawRock(g, k) {
  g.save(); if (k % 2) g.scale(-1, 1);
  g.fillStyle = 'rgba(40,80,130,.22)'; ell(g, 0, 33, 42, 11); g.fill();
  g.fillStyle = '#6c7f99'; g.beginPath(); g.moveTo(-40, 32); g.quadraticCurveTo(-46, 2, -26, -14); g.quadraticCurveTo(-8, -42, 14, -30); g.quadraticCurveTo(40, -20, 41, 12); g.quadraticCurveTo(44, 34, 30, 36); g.lineTo(-30, 37); g.closePath(); g.fill();
  g.fillStyle = '#8b9db5'; g.beginPath(); g.moveTo(-26, 12); g.quadraticCurveTo(-24, -12, -4, -20); g.quadraticCurveTo(12, -6, 4, 14); g.quadraticCurveTo(-10, 24, -26, 12); g.fill();
  g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-31, -6); g.quadraticCurveTo(-16, -44, 14, -36); g.quadraticCurveTo(36, -28, 39, -4); g.quadraticCurveTo(30, -12, 22, -4); g.quadraticCurveTo(12, 4, 4, -10); g.quadraticCurveTo(-6, -20, -14, -8); g.quadraticCurveTo(-22, 2, -31, -6); g.fill(); g.restore();
}
function drawHole(g) {
  g.fillStyle = '#ffffff'; ell(g, 0, 2, 45, 40); g.fill(); g.fillStyle = '#1c5c99'; ell(g, 0, 3, 39, 34); g.fill(); g.fillStyle = '#2f86c9'; ell(g, 0, 8, 37, 28); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(-18, 4); g.quadraticCurveTo(-10, -2, -2, 4); g.quadraticCurveTo(6, 10, 14, 4); g.moveTo(-6, 20); g.quadraticCurveTo(2, 14, 10, 20); g.stroke(); g.lineCap = 'butt';
}
function drawSnow(g) {   // a soft drift that fills the cell
  const lump = [[-31, -22, 17], [-10, -30, 18], [14, -30, 18], [33, -20, 16], [38, 3, 15], [32, 24, 17], [10, 31, 18], [-14, 31, 18], [-34, 22, 16], [-38, 0, 15]];
  g.fillStyle = '#a9cbe6'; for (const [x, y, r] of lump) { ell(g, x, y + 5, r, r); g.fill(); }
  g.fillStyle = '#ffffff'; for (const [x, y, r] of lump) { ell(g, x, y, r, r); g.fill(); } g.beginPath(); g.roundRect(-40, -32, 80, 64, 18); g.fill();
  g.strokeStyle = '#cfe2f1'; g.lineWidth = 4.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(-26, -6); g.quadraticCurveTo(-14, -20, 0, -9); g.moveTo(4, 14); g.quadraticCurveTo(16, 1, 29, 12); g.moveTo(-24, 22); g.quadraticCurveTo(-17, 14, -8, 21); g.stroke(); g.lineCap = 'butt';
}
function drawBlock(g) {
  g.fillStyle = 'rgba(40,80,130,.2)'; ell(g, 0, 38, 40, 9); g.fill();
  g.fillStyle = '#5fb4e2'; g.beginPath(); g.roundRect(-38, -30, 76, 70, 14); g.fill(); g.fillStyle = '#a6e0fa'; g.beginPath(); g.roundRect(-38, -38, 76, 64, 14); g.fill();
  g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.roundRect(-31, -32, 34, 9, 4.5); g.fill();
  g.strokeStyle = '#ffffff'; g.lineWidth = 3.6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(8, -36); g.lineTo(-3, -14); g.lineTo(9, -3); g.lineTo(-7, 24); g.moveTo(-3, -14); g.lineTo(-24, -6); g.moveTo(9, -3); g.lineTo(28, 5); g.stroke(); g.lineJoin = 'miter';
}
function drawBall(g, roll) {
  g.fillStyle = 'rgba(40,80,130,.22)'; ell(g, 0, 33, 30, 8); g.fill(); g.fillStyle = '#c1d9ec'; ell(g, 0, 2, 34, 34); g.fill(); g.fillStyle = '#ffffff'; ell(g, -2, -1, 31, 31); g.fill();
  g.save(); g.rotate(roll || 0); g.strokeStyle = '#cfe2f1'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.arc(4, 4, 15, .2, 1.7); g.moveTo(-14, -12); g.quadraticCurveTo(-8, -18, 0, -17); g.moveTo(14, -10); g.lineTo(18, -4); g.stroke(); g.restore(); g.lineCap = 'butt';
}
function drawCurrent(g, d, now, sc) {   // three moving waves in the direction of the current
  g.save(); g.rotate((d - 1) * Math.PI / 2); g.beginPath(); g.roundRect(-46, -46, 92, 92, 20); g.fillStyle = '#7fcdf3'; g.fill(); g.clip();
  g.lineWidth = 9; g.lineCap = g.lineJoin = 'round'; const m = now / 26 % 34;
  for (let i = -2; i < 3; i++) { const x = i * 34 + m; g.strokeStyle = `rgba(255,255,255,${.95 * clamp(1 - Math.abs(x) / 56, 0, 1)})`; g.beginPath(); g.moveTo(x - 11, -22); g.lineTo(x + 11, 0); g.lineTo(x - 11, 22); g.stroke(); }
  g.restore(); g.lineCap = 'butt'; g.lineJoin = 'miter';
}

function drawWhirl(g, now) {
  g.fillStyle = '#ffffff'; ell(g, 0, 2, 46, 43); g.fill(); g.fillStyle = '#2a74b8'; ell(g, 0, 3, 41, 38); g.fill(); g.fillStyle = '#3f97d8'; ell(g, 0, 4, 34, 31); g.fill(); g.fillStyle = '#1c5796'; ell(g, 0, 5, 13, 12); g.fill();
  g.save(); g.translate(0, 4); g.scale(1, .93); g.rotate(now / 420); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineCap = 'round';
  for (let a = 0; a < 3; a++) { g.rotate(Math.PI * 2 / 3); g.lineWidth = 5.5; g.beginPath(); g.moveTo(8, 0); g.quadraticCurveTo(20, 6, 20, 20); g.quadraticCurveTo(18, 30, 6, 33); g.stroke(); }
  g.restore(); g.lineCap = 'butt';
}
function drawSeal(g, now, hit, ph) {   // hit: ms since somebody ran into it
  const k = clamp(hit / 380, 0, 1), s = Math.sin(k * Math.PI) * .16, blink = (now / 1000 + ph) % 3.7 < .13;
  g.fillStyle = 'rgba(40,80,130,.22)'; ell(g, 0, 35, 40, 10); g.fill(); g.save(); g.translate(0, 34); g.scale(1 + s, 1 - s + .015 * Math.sin(now / 500 + ph)); g.translate(0, -34);
  g.fillStyle = '#5d7391'; for (const q of [-1, 1]) { g.save(); g.translate(q * 33, 25); g.rotate(q * (.5 - s * 3)); ell(g, 0, 0, 14, 7.5); g.fill(); g.restore(); }
  g.fillStyle = '#7d95b4'; g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(27, -40, 30, -16, 33, 6); g.bezierCurveTo(37, 32, 20, 37, 0, 37); g.bezierCurveTo(-20, 37, -37, 32, -33, 6); g.bezierCurveTo(-30, -16, -27, -40, 0, -40); g.fill();
  g.fillStyle = '#a9bdd5'; ell(g, 0, 18, 22, 17); g.fill(); g.fillStyle = '#6c84a3'; for (const [x, y, r] of [[-21, -22, 3.4], [22, -14, 2.8], [17, -28, 2.4]]) { ell(g, x, y, r, r); g.fill(); }
  g.fillStyle = '#e6eef7'; ell(g, -8, -5, 10.5, 8.5); g.fill(); ell(g, 8, -5, 10.5, 8.5); g.fill();
  g.fillStyle = '#ff7f8a'; if (k > 0 && k < 1) { ell(g, 0, 5, 6, 6); g.fill(); } g.fillStyle = '#23324a'; ell(g, 0, -10, 5.5, 4); g.fill();
  g.strokeStyle = '#23324a'; g.lineWidth = 3; g.lineCap = 'round';
  for (const q of [-1, 1]) { if (k > 0 && k < 1) { g.beginPath(); g.arc(q * 13, -18, 4.6, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } else if (blink) { g.beginPath(); g.moveTo(q * 13 - 4, -20); g.lineTo(q * 13 + 4, -20); g.stroke(); } else { g.fillStyle = '#23324a'; ell(g, q * 13, -20, 5, 5.4); g.fill(); g.fillStyle = '#fff'; ell(g, q * 13 - 1.6, -22, 1.9, 1.9); g.fill(); } }
  g.lineWidth = 1.6; g.strokeStyle = '#8fa3bd'; for (const q of [-1, 1]) for (const y of [-6, -2]) { g.beginPath(); g.moveTo(q * 13, y); g.lineTo(q * 27, y + (y + 4) * .9); g.stroke(); }
  g.restore(); g.lineCap = 'butt';
}
