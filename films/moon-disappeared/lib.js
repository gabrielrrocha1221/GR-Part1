// Shared drawing kit for What If films (Lemo-Opuscar Scale Zoom Explainer style, styles/flat-space-explainer).
// A film sets window.W, window.H before loading this file, then loads data.js (voice timings and subtitle cues).
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const X = cv.getContext('2d');
const NIGHT='#1D2052', R1='#252A63', R2='#30367C', BLUE='#4D7CFE', BLUE_S='#3A5FD9', MINT='#3FD8AE', MINT_S='#22B38C',
  CORAL='#FF6B5E', CORAL_S='#E14B45', SUN='#FFC84A', SUN_S='#F2A12F', CREAM='#FFF4E2', CREAM_S='#F0DCC0', MIST='#9298D4',
  DK_OCEAN='#2C3A8A', DK_LAND='#245E6E', DK_ICE='#9298D4', DK_ICE_S='#6E74B4', DEEP='#2A3C96', FLOOR='#26245E', FLOOR_S='#1F1C4E',
  ICEBLUE='#B8C4FF', SAND='#E8C98F', SAND_S='#C9A46A', ROCK='#3B3F86', ROCK_S='#2E3272', LAVA='#FF8A4C';
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, u) => a + (b - a) * u;
const ease = u => (u = clamp(u), u * u * (3 - 2 * u)), eio = u => (u = clamp(u), .5 - .5 * Math.cos(Math.PI * u));
const spr = u => u <= 0 ? 0 : 1 - Math.exp(-7.5 * u) * Math.cos(11 * u);
const win = (t, a, b, fi = .4, fo = .4) => Math.min(ease((t - a) / fi), 1 - ease((t - (b - fo)) / fo));   // 0..1..0 visibility
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rng = mulberry(7), U = (a, b) => a + (b - a) * rng(), pick = a => a[Math.floor(rng() * a.length)];
const STARS = [...Array(Math.round(W * H / 4900))].map(() => [U(0, W), U(0, H), pick([MIST, MIST, MIST, CREAM, SUN]), U(1.4, 3.4), U(0, 6.28)]);
const circ = (x, y, r) => { X.beginPath(); X.arc(x, y, Math.max(r, 0), 0, 7); };
function disc(x, y, r, col) { if (r <= 0) return; circ(x, y, r); X.fillStyle = col; X.fill(); }
function ring(x, y, r, col, w) { if (r <= 0) return; circ(x, y, r); X.strokeStyle = col; X.lineWidth = w; X.setLineDash([]); X.stroke(); }
function dashedRing(x, y, r, col, w, n = 40, phase = 0, duty = .55) {
  if (r <= 0) return; const per = 2 * Math.PI * r / n;
  circ(x, y, r); X.strokeStyle = col; X.lineWidth = w; X.lineCap = 'butt'; X.setLineDash([per * duty, per * (1 - duty)]);
  X.lineDashOffset = -phase * per; X.stroke(); X.setLineDash([]);
}
function line(x0, y0, x1, y1, col, w, dash = null) { X.beginPath(); X.moveTo(x0, y0); X.lineTo(x1, y1); X.strokeStyle = col; X.lineWidth = w; X.lineCap = 'round'; X.setLineDash(dash || []); X.stroke(); X.setLineDash([]); }
function halo(x, y, r, k = 1) { disc(x, y, r * (1 + 1.1 * k), R1); disc(x, y, r * (1 + .55 * k), R2); }
function shadedDisc(x, y, r, base, shade, k = .22) {
  if (r < .5) return; disc(x, y, r, shade);
  X.save(); circ(x, y, r); X.clip(); disc(x - r * k * .707, y - r * k * .707, r, base); X.restore();
}
function catmull(pts, steps = 8) {
  const out = [], n = pts.length;
  for (let i = 0; i < n; i++) { const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    for (let s = 0; s < steps; s++) { const u = s / steps, u2 = u * u, u3 = u2 * u;
      out.push([0, 1].map(j => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3))); } }
  return out;
}
const BLOBS = {};
function blob(cx, cy, rx, ry, seed, k = 8) {
  if (!BLOBS[seed]) { const r = mulberry(seed); BLOBS[seed] = [...Array(k)].map(() => [.7 + .45 * r(), .7 + .45 * r()]); }
  return catmull(BLOBS[seed].map(([a, b], i) => [cx + Math.cos(2 * Math.PI * i / k) * rx * a, cy + Math.sin(2 * Math.PI * i / k) * ry * b]));
}
function poly(pts, col) { X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.closePath(); X.fillStyle = col; X.fill(); }
function rrect(x, y, w, h, r, col) { X.beginPath(); X.roundRect(x, y, w, h, r); X.fillStyle = col; X.fill(); }
const LAND = [[-.55, -.35, .42, .30, 11], [.15, .20, .38, .45, 12], [.75, -.30, .30, .22, 13], [1.25, .35, .33, .25, 14], [-1.05, .40, .28, .20, 15], [.55, .62, .20, .14, 16]];
// a flat Earth disc; ice 0..1 grows white caps and turns land to ice; light: [dx,dy] toward the light or null for night
function planet(t, x, y, r, ice = 0, light = [-1, -1], night = 0) {
  X.save(); circ(x, y, r); X.clip();
  const layer = (oc, ld, ic) => { disc(x, y, r + 1, oc); const rot = (t * .06) % 2.6;
    LAND.forEach(([lx, ly, rx, ry, sd], i) => { const cx = x + (((lx + rot + 1.3) % 2.6 + 2.6) % 2.6 - 1.3) * r;
      poly(blob(cx, y + ly * r, rx * r, ry * r, sd), ice > .15 + .12 * i ? ic : ld); });
    if (ice > 0) { const cap = r * (.2 + .8 * ease(ice)); X.fillStyle = ic;
      X.beginPath(); X.ellipse(x, y - r, r * 1.4, cap, 0, 0, 7); X.fill(); X.beginPath(); X.ellipse(x, y + r, r * 1.4, cap * .9, 0, 0, 7); X.fill(); } };
  layer(DK_OCEAN, DK_LAND, DK_ICE);
  if (light && night < 1) { X.globalAlpha = 1 - night; layer(BLUE_S, MINT_S, CREAM_S);
    let [dx, dy] = light; const n = Math.hypot(dx, dy) || 1; circ(x + dx / n * r * .55, y + dy / n * r * .55, r); X.clip();
    layer(BLUE, MINT, CREAM); X.globalAlpha = 1; }
  X.restore();
}
function moonDisc(x, y, r, lit = 1) {
  if (r < .5) return;
  shadedDisc(x, y, r, lit > .5 ? CREAM : MIST, lit > .5 ? CREAM_S : DK_ICE_S);
  [[-.3, -.2, .22], [.25, .15, .16], [-.05, .4, .12], [.35, -.35, .1]].forEach(([a, b, c]) => disc(x + a * r, y + b * r, c * r, lit > .5 ? CREAM_S : DK_ICE_S));
}
function sparkle(x, y, k, col = CREAM) { const q = k * .22; poly([[x, y - k], [x + q, y - q], [x + k, y], [x + q, y + q], [x, y + k], [x - q, y + q], [x - k, y], [x - q, y - q]], col); }
function stars(t, alpha = 1, drift = 0, yMax = H) {
  if (alpha <= 0) return; X.globalAlpha = alpha;
  for (const [px, py, col, r, ph] of STARS) { const x = ((px - drift * t) % W + W) % W; if (py < yMax) disc(x, py, r * (1 + .15 * Math.sin(t * 1.3 + ph)), col); }
  X.globalAlpha = 1;
}
function textBox(s, font, track = 0) {
  X.font = font; X.letterSpacing = track + 'px'; const m = X.measureText(s);
  return { w: m.width, a: m.fontBoundingBoxAscent, h: m.fontBoundingBoxAscent + m.fontBoundingBoxDescent };
}
function rise(s, font, col, x, y, t, tIn, tOut = null, track = 0, anchor = 'l') {
  if (t < tIn) return; let p = spr(t - tIn);
  if (tOut !== null && t > tOut) p = 1 - ease((t - tOut) / .35);
  if (p <= 0) return;
  const b = textBox(s, font, track), x0 = anchor === 'c' ? x - b.w / 2 : anchor === 'r' ? x - b.w : x;
  X.save(); X.beginPath(); X.rect(x0 - 4, y, b.w + 8, b.h); X.clip();
  X.font = font; X.letterSpacing = track + 'px'; X.fillStyle = col; X.textBaseline = 'alphabetic';
  X.fillText(s, x0, y + b.a + (1 - p) * b.h); X.restore(); X.letterSpacing = '0px';
}
function wipe(s, font, col, x, y, t, tIn, tOut = null, track = 0, dur = .45, anchor = 'l') {
  if (t < tIn) return; let p = ease((t - tIn) / dur);
  if (tOut !== null && t > tOut) p = 1 - ease((t - tOut) / .3);
  if (p <= 0) return;
  const b = textBox(s, font, track), x0 = anchor === 'c' ? x - b.w / 2 : anchor === 'r' ? x - b.w : x;
  X.save(); X.beginPath(); X.rect(x0, y, b.w * p + 1, b.h); X.clip();
  X.font = font; X.letterSpacing = track + 'px'; X.fillStyle = col; X.fillText(s, x0, y + b.a); X.restore(); X.letterSpacing = '0px';
}
const F = (w, px) => `${w === 'x' ? 800 : 600} ${px}px ${w === 'x' ? 'IDX' : 'IDS'}`;
const LS = window.LABEL_SIZE || [22, 34];
function label(t, target, at, tag, txt, tIn, tOut) {   // leader line, a small-caps tag, one cream line
  if (t < tIn || t > tOut + .4) return; let p = ease((t - tIn) / .25);
  if (t > tOut) p = 1 - ease((t - tOut) / .3);
  if (p <= 0) return;
  const ex = lerp(target[0], at[0], p), ey = lerp(target[1], at[1] + LS[1] * .9, p);
  line(target[0], target[1], ex, ey, CREAM, 2.5); disc(target[0], target[1], 6 * p, SUN);
  wipe(tag, F('s', LS[0]), MIST, at[0], at[1] - LS[0] * 1.55, t, tIn + .15, tOut, 3);
  wipe(txt, F('s', LS[1]), CREAM, at[0], at[1], t, tIn + .25, tOut);
}
// voice timings: L(id) = start, LE(id) = end, LW(id, k) = time when word k of the line is spoken (proportional)
const L = id => LINES[id].s, LE = id => LINES[id].s + LINES[id].d, LW = (id, f) => LINES[id].s + LINES[id].d * f;
function subtitles(t, x, y, size, center = false) {
  for (const [a, b, s] of CUES) if (a <= t && t < b) {
    const f = F('s', size), bx = textBox(s, f), p = clamp((t - a) / .16), x0 = center ? x - bx.w / 2 : x;
    if (p > .3) { X.fillStyle = NIGHT; X.fillRect(x0 - size * .85, y - size * .25, bx.w + size * 1.3, size * 1.8); }
    if (p > .3) { X.fillStyle = SUN; X.fillRect(x0 - size * .65, y + size * .1, 5, size * 1.2); }
    X.save(); X.beginPath(); X.rect(x0, y, bx.w + 4, bx.h); X.clip();
    X.font = f; X.fillStyle = CREAM; X.fillText(s, x0, y + bx.a + (1 - p) * bx.h); X.restore();
  }
}
function fmtTime(s) {
  const pl = (n, w) => `${n.toLocaleString('en-US')} ${w}${n > 1 ? 'S' : ''}`;
  if (s >= 1e13) return 'MILLIONS OF YEARS';
  if (s < 3600) return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  if (s < 86400) return pl(Math.floor(s / 3600), 'HOUR');
  if (s < 604800) return pl(Math.floor(s / 86400), 'DAY');
  if (s < 2.6e6) return pl(Math.floor(s / 604800), 'WEEK');
  if (s < 3.15e7) return pl(Math.max(1, Math.floor(s / 2.63e6)), 'MONTH');
  const y = Math.floor(s / 3.156e7); return y >= 1000 ? `${Math.floor(y / 1000).toLocaleString('en-US')},000+ YEARS` : pl(y, 'YEAR');
}
// keyframes [[t, v], ...]: holds between keys unless the next key has ramp=true; log=true eases in log space
function kf(keys, t, log = false) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) { const [t1, v1, ramp = true] = keys[i], [t0, v0] = keys[i - 1];
    if (t < t1) { if (!ramp) return v0; const u = eio((t - t0) / (t1 - t0));
      return log ? Math.exp(lerp(Math.log(Math.max(v0, 1e-3)), Math.log(Math.max(v1, 1e-3)), u)) : lerp(v0, v1, u); } }
  return keys[keys.length - 1][1];
}
