// What if the Sun disappeared? Long-form, 16:9. Text stays inside x 96-1824, y 54-1026.
const SUB_Y = 950, CXL = 960;
const CH = [ // first line, chapter number, title, small line, last line of the chapter before
  ['b1', 1, 'THE FIRST 8 MINUTES', 'NOTHING HAPPENS. YET.', 'a5'], ['c1', 2, 'LIGHTS OUT', 'THE SKY GOES BLACK', 'b8'],
  ['d1', 3, 'CUT LOOSE', 'EARTH FLIES OFF', 'c7'], ['e1', 4, 'THE FIRST DAY', 'A VERY LONG NIGHT', 'd5'],
  ['f1', 5, 'THE FIRST WEEKS', 'THE BIG FREEZE BEGINS', 'e4'], ['g1', 6, 'ONE YEAR LATER', 'OCEANS UNDER ICE', 'f5'],
  ['h1', 7, 'COULD WE SURVIVE?', 'EARTH HAS ITS OWN HEAT', 'g4'], ['i1', 8, 'LIFE IN THE DARK', 'THE REAL SURVIVORS', 'h6'],
  ['j1', 9, 'MILLIONS OF YEARS', 'A ROGUE PLANET', 'i4'], ['k1', 10, 'COULD IT HAPPEN?', 'THE GOOD NEWS', 'j5']];
const SW = CH.map(c => (LE(c[4]) + L(c[0])) / 2);   // scene switch inside each chapter card
const T_POP = LW('a1', .82), T_END = LE('k3') + .6;
const CUTS = [L('b6') - .35, L('b8') - .35, L('c2') - .35, L('c4') - .35, L('c6') - .35, L('d5') - .35, L('f2') - .35, L('f4') - .35, L('f5') - .35,
  L('j3') - .35, L('j4') - .35, L('k3') - .35];
const chap = t => { let k = 0; for (let i = 0; i < SW.length; i++) if (t >= SW[i]) k = i + 1; return k; };
const ink = (s, w, px, col, x, y, anchor = 'l', track = 0) => { X.font = F(w, px); X.letterSpacing = track + 'px'; X.fillStyle = col; X.textAlign = anchor === 'c' ? 'center' : anchor === 'r' ? 'right' : 'left'; X.fillText(s, x, y); X.textAlign = 'left'; X.letterSpacing = '0px'; };
function cross(x, y, r, t, tIn, col = CORAL) { const q = ease((t - tIn) / .25); if (q <= 0) return; line(x - r, y + r, lerp(x - r, x + r, q), lerp(y + r, y - r, q), col, 7); }
function tick(x, y, r, t, tIn) { const q = ease((t - tIn) / .3); if (q <= 0) return; X.beginPath(); X.moveTo(x - r, y); X.lineTo(x - r * .3, y + r * .7); X.lineTo(lerp(x - r * .3, x + r, q), lerp(y + r * .7, y - r * .7, q)); X.strokeStyle = MINT; X.lineWidth = 8; X.lineCap = 'round'; X.stroke(); }
function colPlanet(x, y, r, c, cs, rings = false) { if (rings) { X.save(); X.translate(x, y); X.rotate(-.25); X.strokeStyle = cs; X.lineWidth = r * .22; X.beginPath(); X.ellipse(0, 0, r * 1.9, r * .5, 0, Math.PI, 2 * Math.PI); X.stroke(); X.restore(); }
  shadedDisc(x, y, r, c, cs); if (rings) { X.save(); X.translate(x, y); X.rotate(-.25); X.strokeStyle = c; X.lineWidth = r * .22; X.beginPath(); X.ellipse(0, 0, r * 1.9, r * .5, 0, 0, Math.PI); X.stroke(); X.restore(); } }
function sunPop(t, x, y, r, tPop, k = 1) {   // the Sun, then a quick swell and collapse into a dashed ring
  if (t < tPop + .7) { let s = 1; if (t > tPop) { const u = (t - tPop) / .7; s = u < .35 ? 1 + .12 * Math.sin(Math.PI * clamp(u / .35)) : 1.12 * (1 - ease((u - .35) / .65)); }
    halo(x, y, r * s, .7 * s); shadedDisc(x, y, r * s, SUN, SUN_S); }
  if (t > tPop + .45) { const p = spr(t - tPop - .45); dashedRing(x, y, r * 1.02 * p, R2, 4, 48, t * .2); if (t < tPop + 1.7) sparkle(x + r * .7, y - r * .7, 40 * k * (1 - ease((t - tPop - .45) / 1.2)), CREAM); }
  else if (t > tPop + .45 - 1e-3) disc(x, y, 6, SUN);
}
function hills(base, amp, f, ph, col) { const p = [[0, H]]; for (let x = 0; x <= W; x += 40) p.push([x, base + amp * Math.sin(x / f + ph) + amp * .4 * Math.sin(x / (f * .37) + ph * 2)]); p.push([W, H]); poly(p, col); }
function house(x, y, w, h, lit, roof = ROCK_S, body = ROCK, snow = 0) {
  rrect(x, y - h, w, h, 4, body); poly([[x - 10, y - h], [x + w / 2, y - h - w * .45], [x + w + 10, y - h]], roof);
  if (snow > 0) { X.globalAlpha = snow; poly([[x - 10, y - h], [x + w / 2, y - h - w * .45], [x + w + 10, y - h], [x + w / 2, y - h - w * .3]], CREAM); X.globalAlpha = 1; }
  for (let k = 0; k < 2; k++) rrect(x + w * .18 + k * w * .42, y - h * .62, w * .22, h * .28, 3, lit ? SUN : R2); }
function plant(x, y, s, wilt, col0 = MINT) {   // a small plant; wilt 0..1 droops the leaves and drains the colour
  const c = wilt < .5 ? col0 : wilt < .85 ? SAND_S : DK_ICE_S, top = y - 120 * s * (1 - .25 * wilt);
  line(x, y, x + 20 * s * wilt, top, c, 9 * s);
  [[-1, .45], [1, .6], [-1, .8], [1, .95]].forEach(([d, f]) => { const yy = lerp(y, top, f), a = d * (.5 + 1.2 * wilt) + (d < 0 ? Math.PI : 0) * 0;
    X.save(); X.translate(x + 20 * s * wilt * f, yy); X.rotate(d > 0 ? -.5 + 1.5 * wilt : Math.PI + .5 - 1.5 * wilt); X.fillStyle = c; X.beginPath(); X.ellipse(30 * s, 0, 32 * s, 12 * s, 0, 0, 7); X.fill(); X.restore(); });
}
function tree(x, y, s, dim) { rrect(x - 14 * s, y - 160 * s, 28 * s, 160 * s, 6, ROCK_S);
  poly(blob(x, y - 230 * s, 120 * s, 100 * s, 21), dim ? DK_LAND : MINT_S); poly(blob(x - 12 * s, y - 242 * s, 100 * s, 84 * s, 21), dim ? DK_LAND : MINT); }
function rabbit(x, y, s, c) { X.fillStyle = c; X.beginPath(); X.ellipse(x, y, 52 * s, 36 * s, 0, 0, 7); X.fill(); disc(x + 44 * s, y - 30 * s, 26 * s, c);
  X.beginPath(); X.ellipse(x + 40 * s, y - 78 * s, 9 * s, 30 * s, -.2, 0, 7); X.fill(); X.beginPath(); X.ellipse(x + 58 * s, y - 74 * s, 9 * s, 28 * s, .25, 0, 7); X.fill(); disc(x - 50 * s, y - 6 * s, 12 * s, c); }
function fox(x, y, s, c, cs) { X.fillStyle = cs; X.beginPath(); X.ellipse(x - 80 * s, y - 10 * s, 50 * s, 18 * s, -.5, 0, 7); X.fill();
  X.fillStyle = c; X.beginPath(); X.ellipse(x, y, 68 * s, 34 * s, 0, 0, 7); X.fill(); disc(x + 66 * s, y - 34 * s, 30 * s, c);
  poly([[x + 46 * s, y - 52 * s], [x + 54 * s, y - 92 * s], [x + 72 * s, y - 58 * s]], c); poly([[x + 74 * s, y - 56 * s], [x + 90 * s, y - 90 * s], [x + 96 * s, y - 50 * s]], c);
  poly([[x + 84 * s, y - 34 * s], [x + 120 * s, y - 24 * s], [x + 84 * s, y - 16 * s]], c); }
function snowfall(t, n, a, col = CREAM, yMax = H, seed = 5) { const r = mulberry(seed); X.globalAlpha = a;
  for (let i = 0; i < n; i++) { const x0 = r() * W, sp = 40 + r() * 60, ph = r() * 2000, y = (ph + t * sp) % (yMax + 40) - 20; disc(x0 + 18 * Math.sin(t * .8 + i), y, 2.5 + r() * 3, col); } X.globalAlpha = 1; }

// ---------- intro ----------
function sIntro(t) {
  stars(t, 1, 3); const sx = 560, sy = 520, ro = 360, th = -2 + .22 * t;
  dashedRing(sx, sy, ro, R2, 3, 90, t * .2);
  sunPop(t, sx, sy, 140, T_POP);
  const ex = sx + ro * Math.cos(th), ey = sy + ro * Math.sin(th); halo(ex, ey, 46, .4);
  planet(t, ex, ey, 46, 0, t < T_POP + 1 ? [sx - ex, sy - ey] : null, clamp((t - T_POP - .8) / 1.2));
  rise('WHAT IF THE SUN', F('x', 92), CREAM, 1040, 330, t, .35, L('a2') - .2);
  rise('DISAPPEARED?', F('x', 100), SUN, 1040, 440, t, .6, L('a2') - .15);
  const col = 1100, rows = [300, 430, 560];
  const chip = (i, txt, tIn, tOut, icon, mark) => { if (t < tIn || t > tOut + .4) return; const y = rows[i], p = spr(t - tIn) * (t > tOut ? 1 - ease((t - tOut) / .35) : 1);
    X.globalAlpha = clamp(p); disc(col, y, 44 * p, R2); icon(col, y, p); X.globalAlpha = 1; rise(txt, F('x', 54), CREAM, col + 80, y - 34, t, tIn + .1, tOut);
    if (mark === 'x') cross(col, y, 34, t, tIn + .45); else if (mark === 'v') tick(col, y, 30, t, tIn + .45); };
  const a2 = L('a2'), a3 = L('a3'), a4 = L('a4');
  chip(0, 'EXPLODED', a2, a3 - .3, (x, y, p) => sparkle(x, y, 32 * p, SUN), 'x');
  chip(1, 'BURNED OUT', LW('a2', .3), a3 - .3, (x, y, p) => disc(x, y, 22 * p, CORAL_S), 'x');
  chip(2, 'JUST GONE', LW('a2', .62), a3 - .3, (x, y, p) => dashedRing(x, y, 24 * p, SUN, 4, 10, t * .5), 'v');
  chip(0, 'NO LIGHT', a3, a4 - .3, (x, y, p) => { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; line(x + 14 * Math.cos(a), y + 14 * Math.sin(a), x + 28 * p * Math.cos(a), y + 28 * p * Math.sin(a), SUN, 5); } }, 'x');
  chip(1, 'NO HEAT', LW('a3', .33), a4 - .3, (x, y, p) => { rrect(x - 8, y - 28 * p, 16, 44 * p, 8, CREAM); disc(x, y + 18, 14 * p, CORAL); }, 'x');
  chip(2, 'NO GRAVITY', LW('a3', .66), a4 - .3, (x, y, p) => { dashedRing(x, y, 24 * p, MINT, 4, 12, t); disc(x, y, 8 * p, MINT); }, 'x');
  rise('SLOWER.', F('x', 84), CREAM, col - 40, 300, t, LW('a4', .5), LE('a5') + .2);
  rise('STRANGER.', F('x', 84), CREAM, col - 40, 410, t, LW('a4', .62), LE('a5') + .2);
  rise('SURVIVABLE?', F('x', 84), SUN, col - 40, 520, t, LW('a4', .88), LE('a5') + .2);
  if (t > L('a5')) { const x0 = col - 40, x1 = 1800, y = 700, q = ease((t - L('a5')) / 1.2); line(x0, y, lerp(x0, x1, q), y, MIST, 4);
    ['8 MIN', '1 DAY', '1 YEAR', 'MILLIONS OF YEARS'].forEach((s, i) => { const x = lerp(x0, x1 - 220, i / 3), ti = L('a5') + .2 + i * .35; if (t < ti) return;
      disc(x, y, 9 * spr(t - ti), SUN); wipe(s, F('s', 24), MIST, x - 10, y + 24, t, ti, LE('a5') + .2, 2); }); }
}
// ---------- 1: the first 8 minutes ----------
const B0 = L('b1'), B1 = LE('b8');
function frontR(t, rMax) { return rMax * clamp((t - B0) / (B1 - B0)); }   // the dark front, scaled so it reaches Earth at 8:20
function sBeam(t) {
  stars(t, .8, 2); const sx = 250, sy = 470, ex = 1650, d = ex - sx, f = sx + frontR(t, d);
  X.fillStyle = SUN; X.globalAlpha = .18; X.fillRect(f, sy - 70, ex - f, 140); X.globalAlpha = .3; X.fillRect(f, sy - 26, ex - f, 52); X.globalAlpha = 1;
  for (let i = 0; i < 6; i++) { const x = ((t * 260 + i * (d / 6)) % d) + sx; if (x > f) disc(x, sy, 7, CREAM); }
  dashedRing(sx, sy, 120, R2, 4, 40, t * .2); wipe('THE SUN: ALREADY GONE', F('s', 22), MIST, sx - 120, sy + 150, t, B0 + .8, null, 3);
  line(f, sy - 120, f, sy + 120, CREAM, 3, [10, 10]); if (t > B0 + 2) wipe('DARK', F('s', 22), MIST, f - 70, sy - 150, t, B0 + 2, null, 3);
  halo(ex, sy, 80, .4); planet(t, ex, sy, 80, 0, [-1, 0]);
  if (t > L('b2')) { const y = 680, q = ease((t - L('b2')) / 1); line(sx, y, lerp(sx, ex, q), y, MIST, 3); line(sx, y - 14, sx, y + 14, MIST, 3); if (q > .98) line(ex, y - 14, ex, y + 14, MIST, 3);
    rise('150 MILLION KM', F('x', 48), CREAM, (sx + ex) / 2, y - 70, t, LW('b2', .1), null, 0, 'c');
    rise('LIGHT TAKES 8 MIN 20 S', F('x', 40), SUN, (sx + ex) / 2, y + 26, t, LW('b2', .55), null, 0, 'c'); }
  if (t > L('b4')) { X.save(); X.beginPath(); X.rect(sx, sy - 110, W, 220); X.clip(); for (let k = 1; k < 5; k++) { const r = frontR(t, d) - k * 36; if (r > 10) { X.globalAlpha = 1 - k * .18; ring(sx, sy, r, MINT, 4); X.globalAlpha = 1; } } X.restore();
    wipe('GRAVITY MOVES AT LIGHT SPEED TOO', F('s', 24), MINT, Math.max(sx + 60, f - 520), sy + 100, t, LW('b5', .2), null, 3); }
  label(t, [ex - 60, sy - 60], [1180, 250], 'WHAT YOU SEE', 'A Sun that no longer exists', LW('b3', .55), LE('b5') + .3);
}
function sMerger(t) {
  stars(t, 1, 1); const t0 = L('b6'), tm = LW('b6', .3), mx = 260, my = 470;
  if (t < tm) { const u = clamp((t - t0) / (tm - t0)), r = 90 * (1 - u * .9), a = t * (4 + 30 * u * u);
    [0, Math.PI].forEach(o => { halo(mx + r * Math.cos(a + o), my + r * Math.sin(a + o), 20, .5); disc(mx + r * Math.cos(a + o), my + r * Math.sin(a + o), 20, ICEBLUE); }); }
  else { const p = spr(t - tm); halo(mx, my, 70 * p, .8); disc(mx, my, 40 * p, CREAM); if (t < tm + 1.2) sparkle(mx, my, 160 * (1 - ease((t - tm) / 1.2)), CREAM); }
  wipe('2017: TWO NEUTRON STARS COLLIDE', F('s', 24), MIST, 120, 300, t, t0 + .4, null, 3);
  const x0 = 360, x1 = 1660, race = clamp((t - tm) / (LW('b6', .88) - tm)), yl = 420, yg = 560;
  line(x0, yl, x1, yl, R2, 4, [12, 12]); line(x0, yg, x1, yg, R2, 4, [12, 12]);
  if (t > tm) { const xl = lerp(x0, x1, ease(race)), xg = lerp(x0, x1, ease(race * 1.004));
    line(x0, yl, xl, yl, SUN, 6); disc(xl, yl, 14, SUN); wipe('LIGHT', F('x', 34), SUN, x0, yl - 56, t, tm + .2, null, 2);
    for (let k = 0; k < 4; k++) dashedRing(xg - k * 26, yg, 14 + k * 6, MINT, 3, 10, t); disc(xg, yg, 12, MINT); wipe('GRAVITY WAVES', F('x', 34), MINT, x0, yg - 56, t, tm + .3, null, 2); }
  halo(x1 + 70, 490, 50, .4); planet(t, x1 + 70, 490, 50, 0, [-1, 0]);
  rise('130 MILLION LIGHT-YEARS', F('x', 44), CREAM, (x0 + x1) / 2, 650, t, tm + .6, null, 0, 'c');
  rise('LESS THAN 2 SECONDS APART', F('x', 56), SUN, (x0 + x1) / 2, 730, t, LW('b6', .88), null, 0, 'c');
}
function sOrbitFront(t) {   // b8 to c1: Earth circles an empty spot while the dark front spreads
  const cx = 860, cy = 500, ro = 340, rr = frontR(t, ro);
  X.fillStyle = R1; X.fillRect(0, 0, W, H); disc(cx, cy, rr, NIGHT); stars(t, .9, 2);
  ring(cx, cy, rr, CREAM, 3); dashedRing(cx, cy, ro, R2, 3, 90, t * .2); dashedRing(cx, cy, 110, R2, 4, 36, t * .2);
  const th = -1.3 + .12 * (t - L('b8')), ex = cx + ro * Math.cos(th), ey = cy + ro * Math.sin(th), dark = clamp((t - B1) / .6);
  halo(ex, ey, 50, .4); planet(t, ex, ey, 50, 0, [cx - ex, cy - ey], dark);
  label(t, [cx, cy], [130, 330], 'EARTH ORBITS', 'An empty spot', LW('b8', .15), LE('b8'));
  label(t, [cx + rr * .7, cy - rr * .7], [1340, 560], 'THE NEWS', 'Light and gravity vanish', LW('b8', .6), L('c1') + 2.5);
}
// ---------- 2: lights out ----------
function ground(t, base, col, snow = 0) { hills(base, 26, 200, .5, col); if (snow > 0) { X.globalAlpha = snow; hills(base + 4, 24, 200, .5, CREAM_S); X.globalAlpha = 1; } }
function sSky(t) {
  const tf = LW('c2', .5), dayK = 1 - clamp((t - tf) / .15);
  X.fillStyle = NIGHT; X.fillRect(0, 0, W, H); if (dayK > 0) { X.globalAlpha = dayK; X.fillStyle = BLUE; X.fillRect(0, 0, W, H); X.globalAlpha = 1; }
  stars(t, 1 - dayK, 1, 740); if (t > tf && t < tf + .3) { X.globalAlpha = .5 * (1 - (t - tf) / .3); X.fillStyle = CREAM; X.fillRect(0, 0, W, H); X.globalAlpha = 1; }
  if (dayK > 0) { X.globalAlpha = dayK; halo(1480, 260, 90, .5); shadedDisc(1480, 260, 90, SUN, SUN_S); X.globalAlpha = 1; } else dashedRing(1480, 260, 90, R2, 4, 30, t * .2);
  const md = LW('c3', .22); moonDisc(460, 250, 70, t < md ? 1 : 0); if (t > md - .05 && t < md + .4) ring(460, 250, 70 + 60 * ease((t - md) / .4), CREAM, 3);
  ground(t, 800, dayK > 0 ? MINT_S : DK_LAND); hills(880, 18, 140, 2.2, dayK > 0 ? MINT : FLOOR);
  [[300, 840, 90, 80], [420, 850, 70, 100], [1240, 850, 100, 80], [1380, 846, 80, 96]].forEach(([x, y, w, h]) => house(x, y, w, h, dayK <= 0));
  rise('LIKE A SWITCH', F('x', 64), SUN, 1000, 140, t, tf + .2, L('c3') - .1, 0, 'c');
  label(t, [460, 320], [600, 470], 'MOONLIGHT', 'Is just reflected sunlight', LW('c3', .3), LE('c3'));
}
function sPlanets(t) {
  stars(t, 1, 1); ground(t, 860, FLOOR);
  const P = [['VENUS', 300, CREAM, CREAM_S, false, LW('c4', .55), 'ABOUT 30 MIN'], ['MARS', 700, CORAL, CORAL_S, false, LW('c4', .8), 'ABOUT 30 MIN'],
    ['JUPITER', 1140, SAND, SAND_S, false, LW('c5', .45), 'OVER 1 HOUR'], ['SATURN', 1580, SAND, SAND_S, true, LW('c5', .9), 'OVER 2 HOURS']];
  P.forEach(([n, x, c, cs, rg, tOff, tl], i) => { const y = 420, tIn = L('c4') + .2 + i * .2; if (t < tIn) return; const p = spr(t - tIn), r = (i > 1 ? 62 : 40) * p;
    if (t < tOff) { halo(x, y, r, .5); colPlanet(x, y, r, c, cs, rg); } else { dashedRing(x, y, r, R2, 3, 20, t * .3); if (t < tOff + .5) ring(x, y, r + 50 * ease((t - tOff) / .5), CREAM, 2); }
    wipe(n, F('x', 36), CREAM, x, 540, t, tIn + .1, null, 2, .45, 'c'); wipe(tl, F('s', 22), MIST, x, 590, t, tIn + .2, null, 3, .45, 'c'); });
}
function sClearSky(t) {
  const k = ease((t - L('c6')) / 2); stars(t, 1, 1); X.globalAlpha = k; stars(t + 40, 1, 2); X.globalAlpha = 1;
  for (let i = 0; i < 40; i++) { const r = mulberry(100 + i); const x = r() * W, y = r() * 700; sparkle(x, y, (6 + r() * 10) * k * (1 + .3 * Math.sin(t * 2 + i)), r() < .3 ? SUN : CREAM); }
  ground(t, 850, FLOOR); // a small telescope on the hill
  const tx = 1380, ty = 830; line(tx, ty, tx - 30, ty + 40, ROCK, 6); line(tx, ty, tx + 30, ty + 40, ROCK, 6);
  X.save(); X.translate(tx, ty - 10); X.rotate(-.7); rrect(-20, -16, 140, 32, 8, ICEBLUE); X.restore();
  rise('THE CLEAREST SKY', F('x', 72), CREAM, 960, 380, t, LW('c6', .6), LE('c7'), 0, 'c');
  rise('IN HUMAN HISTORY', F('x', 72), SUN, 960, 470, t, LW('c6', .7), LE('c7'), 0, 'c');
}
// ---------- 3: cut loose ----------
function sTangent(t) {
  stars(t, 1, 1); const cx = 700, cy = 640, ro = 360, t0 = L('d1'), te = LW('d1', .65);
  dashedRing(cx, cy, ro, R2, 3, 90, 0); dashedRing(cx, cy, 90, R2, 4, 30, t * .2);
  let ex, ey; if (t < te) { const th = -Math.PI / 2 - .5 + .5 * (t - t0) / (te - t0); ex = cx + ro * Math.cos(th); ey = cy + ro * Math.sin(th); }
  else { ex = Math.min(cx + (t - te) * 26, 1480); ey = cy - ro; line(cx, cy - ro, ex, ey, SUN, 4, [16, 12]); }
  if (t < te) { X.save(); X.beginPath(); X.arc(cx, cy, ro, -Math.PI / 2 - .5, Math.atan2(ey - cy, ex - cx)); X.strokeStyle = SUN; X.lineWidth = 4; X.setLineDash([16, 12]); X.stroke(); X.restore(); X.setLineDash([]); }
  if (t > L('d4')) { const a = (t - L('d4')) * 1.3; X.globalAlpha = clamp((t - L('d4')) / .5); dashedRing(ex, ey, 110, R2, 2, 30, 0); moonDisc(ex + 110 * Math.cos(a), ey + 110 * Math.sin(a), 16); X.globalAlpha = 1; }
  halo(ex, ey, 50, .4); planet(t, ex, ey, 50, .05, null);
  if (t > te) { const ax = ex + 80, q = ease((t - te) / .4); line(ax, ey, ax + 90 * q, ey, CREAM, 6); if (q > .9) poly([[ax + 90, ey - 14], [ax + 112, ey], [ax + 90, ey + 14]], CREAM); }
  rise('30 KM', F('x', 96), CREAM, 1160, 480, t, LW('d2', .2), null); rise('EVERY SECOND', F('x', 44), MIST, 1160, 590, t, LW('d2', .35), null);
  rise('108,000 KM/H', F('x', 64), SUN, 1160, 660, t, LW('d2', .7), null);
  rise('NO JOLT. WE JUST STOP CURVING.', F('x', 40), CREAM, 1160, 780, t, L('d3') + .3, null);
}
function sApart(t) {
  stars(t, 1, 1); const cx = 960, cy = 500, t0 = LW('d5', .25), P = [[110, CREAM, CREAM_S, 14, 1.2], [180, BLUE, BLUE_S, 18, 2.6], [250, CORAL, CORAL_S, 14, 4.1], [380, SAND, SAND_S, 34, .2]];
  dashedRing(cx, cy, 40, R2, 4, 16, t * .2);
  P.forEach(([r, c, cs, pr, a0], i) => { dashedRing(cx, cy, r, R2, 2, Math.round(r / 5), 0); const v = 70 / Math.sqrt(r / 180), dt = Math.max(0, t - t0);
    const px = cx + r * Math.cos(a0), py = cy + r * Math.sin(a0), x = px - Math.sin(a0) * v * dt, y = py + Math.cos(a0) * v * dt;
    if (dt > 0) line(px, py, x, y, c, 3, [10, 10]); if (i === 1) { halo(x, y, pr, .5); planet(t, x, y, pr, .1, null); } else colPlanet(x, y, pr, c, cs); });
  rise('THE SOLAR SYSTEM COMES APART', F('x', 52), CREAM, 960, 820, t, LW('d5', .7), null, 0, 'c');
}
// ---------- 4: the first day ----------
function turbine(x, y, h, t, spin) { line(x, y, x, y - h, CREAM_S, 10); const a = spin;
  for (let k = 0; k < 3; k++) { const b = a + k * 2.094; X.save(); X.translate(x, y - h); X.rotate(b); X.fillStyle = CREAM; X.beginPath(); X.ellipse(0, -70, 12, 72, 0, 0, 7); X.fill(); X.restore(); } disc(x, y - h, 12, CREAM_S); }
const SPIN = (() => { const out = []; let a = 0; for (let i = 0; i <= 6000; i++) { const t = i * .1, w = 3 * (1 - ease((t - L('e4') - 3) / 6)); a += w * .1; out.push(a); } return out; })();
function sFirstDay(t) {
  stars(t, 1, 1, 700); const frost = ease((t - L('e3')) / 7);
  ground(t, 790, DK_LAND); X.save(); X.beginPath(); X.rect(0, 0, W * frost, H); X.clip(); ground(t, 790, DK_ICE); X.restore();
  for (let i = 0; i < 60; i++) { const r = mulberry(300 + i), x = r() * W, y = 830 + r() * 220; if (x < W * frost) sparkle(x, y, 5 + r() * 6, CREAM); }
  [[120, 820, 90, 110], [240, 830, 70, 140], [330, 815, 110, 90], [470, 825, 80, 120]].forEach(([x, y, w, h]) => house(x, y, w, h, true, ROCK_S, ROCK, frost));
  const lampOn = t > L('e3b'); [140, 400, 640].forEach(x => { line(x, 850, x, 690, ROCK, 6); line(x, 690, x + 30, 690, ROCK, 6); if (lampOn) { X.globalAlpha = .25; poly([[x + 30, 696], [x - 10, 850], [x + 70, 850]], SUN); X.globalAlpha = 1; } disc(x + 30, 696, 9, lampOn ? SUN : R2); });
  if (t > L('e3b')) { const p = spr(t - L('e3b')), cx = 560, cy = 330; disc(cx, cy, 90 * p, R2); ring(cx, cy, 90 * p, CREAM, 6); line(cx, cy, cx, cy - 60 * p, CREAM, 8); line(cx, cy, cx + 4, cy - 46 * p, CREAM, 6);
    wipe('12:00 NOON', F('x', 40), SUN, cx, cy + 110, t, L('e3b') + .3, null, 2, .45, 'c'); }
  // solar panels and a wind turbine on the right
  const off = t > L('e4'); for (let i = 0; i < 4; i++) { const x = 1020 + i * 110; X.save(); X.translate(x, 800); X.transform(1, 0, -.4, 1, 0, 0); rrect(0, -70, 90, 70, 6, off ? R2 : BLUE); X.restore(); line(x + 20, 800, x + 20, 840, ROCK, 6); }
  if (off) wipe('SOLAR: 0 WATTS', F('x', 34), CORAL, 1000, 640, t, L('e4') + .4, null, 2);
  turbine(1660, 830, 330, t, SPIN[Math.min(5999, Math.floor(t * 10))]);
  label(t, [1660, 500], [1300, 300], 'WIND', 'Slows down without the Sun', LW('e4', .55), LE('e4') + .4);
  label(t, [W * .25, 880], [700, 600], 'FROST', 'Creeping across the fields', LW('e3', .5), LE('e3'));
}
// ---------- 5: the first weeks ----------
function sFreeze(t) { stars(t, 1, 1, 700); snowfall(t, 120, .9); ground(t, 780, DK_ICE); hills(880, 18, 140, 2.2, ICEBLUE);
  [[300, 830, 90, 80], [420, 840, 70, 100], [1240, 840, 100, 80], [1380, 836, 80, 96]].forEach(([x, y, w, h]) => house(x, y, w, h, true, ROCK_S, ROCK, 1));
  rise('BELOW −18°C', F('x', 110), ICEBLUE, 960, 300, t, LW('f1', .6), null, 0, 'c'); rise('AFTER ONE WEEK', F('x', 40), MIST, 960, 440, t, LW('f1', .7), null, 0, 'c'); }
function sPlants(t) {
  stars(t, 1, 1, 650); ground(t, 820, DK_LAND); const w = ease((t - L('f3')) / 4), w2 = ease((t - LW('f3', .9)) / 6);
  for (let i = 0; i < 5; i++) plant(220 + i * 150, 860, 1.1, clamp(w * 1.2 - i * .05));
  tree(1400, 870, 1.5, w2 > .5);
  // photosynthesis: light into leaf, crossed out
  const p = spr(t - L('f2') - .5); if (p > 0) { const x = 560, y = 330; dashedRing(x - 180, y, 46 * p, R2, 4, 14, t * .3); line(x - 110, y, x + 80, y, SUN, 6, [14, 10]); disc(x + 140, y, 40 * p, MINT);
    wipe('PHOTOSYNTHESIS', F('x', 40), CREAM, x - 210, y + 80, t, L('f2') + .7, null, 2); cross(x - 15, y, 50, t, LW('f2', .7)); }
  label(t, [1400, 560], [1120, 270], 'BIG TREES', 'Living on stored sugar', LW('f3', .6), LE('f3') + .3);
}
function sChain(t) {
  stars(t, 1, 1, 650); ground(t, 840, FLOOR); const xs = [380, 960, 1540], tg = [LW('f4', .1), LW('f4', .45), LW('f4', .7)];
  const g = i => t > tg[i] + .3;
  plant(xs[0], 760, 1.6, g(0) ? .9 : 0); rabbit(xs[1], 720, 1.6, g(1) ? DK_ICE_S : CREAM_S); fox(xs[2], 720, 1.4, g(2) ? DK_ICE_S : CORAL, g(2) ? FLOOR_S : CREAM);
  for (let i = 0; i < 2; i++) { const a = xs[i] + 170, b = xs[i + 1] - 190; line(a, 700, b, 700, MIST, 5); poly([[b, 686], [b + 22, 700], [b, 714]], MIST); }
  ['PLANTS', 'PLANT EATERS', 'PREDATORS'].forEach((s, i) => wipe(s, F('x', 34), g(i) ? MIST : CREAM, xs[i], 820, t, L('f4') + .2 + i * .3, null, 2, .45, 'c'));
  rise('THE FOOD CHAIN COLLAPSES', F('x', 60), CORAL, 960, 300, t, LW('f4', .82), null, 0, 'c');
}
function sSeaIce(t) { stars(t, 1, 1); const ice = .15 + .35 * ease((t - L('f5')) / 5); halo(960, 470, 260, .3); planet(t, 960, 470, 260, ice, null);
  label(t, [960, 230], [1300, 260], 'SEA ICE', 'Spreading from the poles', LW('f5', .3), LE('f5') + .3); }
// ---------- 6: one year ----------
function sOcean(t) {
  const S = 400, lid = 150 + 60 * ease((t - L('g3')) / 6), frozeLake = ease((t - L('g2b')) / 3);
  X.fillStyle = NIGHT; X.fillRect(0, 0, W, S); stars(t, 1, 1, S - 20);
  X.fillStyle = CREAM_S; X.fillRect(0, S - 20, W, 30); X.fillStyle = FLOOR; X.fillRect(0, S + 10, W, H);
  const lake = [[120, S + 10], [640, S + 10], [560, S + 230], [200, S + 230]];
  poly(lake, DEEP); X.save(); X.beginPath(); X.rect(0, S + 10, W, 30 + 200 * frozeLake); X.clip(); poly(lake, ICEBLUE); X.restore();
  wipe('LAKE', F('x', 34), CREAM, 380, S + 260, t, L('g2') + .3, null, 2, .45, 'c'); if (frozeLake > .95) wipe('FROZEN SOLID', F('s', 24), MIST, 380, S + 310, t, L('g2b') + 3, null, 3, .45, 'c');
  const sea = [[760, S + 10], [1800, S + 10], [1800, 870], [820, 870]];
  poly(sea, DEEP); X.save(); X.beginPath(); X.rect(0, S + 10, W, lid * ease((t - L('g2') - .3) / 2)); X.clip(); poly(sea, ICEBLUE); X.restore();
  if (t > L('g3')) for (let i = 0; i < 8; i++) { const x = 900 + i * 115, ph = (t * .8 + i * .37) % 1, y = lerp(840, S + lid + 30, ph); X.globalAlpha = Math.sin(Math.PI * ph); line(x, y + 30, x, y, CORAL, 6); poly([[x - 12, y], [x, y - 18], [x + 12, y]], CORAL); X.globalAlpha = 1; }
  label(t, [1100, S + 20], [900, 250], 'ICE LID', 'Works like a blanket', LW('g3', .3), LE('g3') + .5);
  rise('LIQUID FOR THOUSANDS OF YEARS', F('x', 44), SUN, 1290, 720, t, LW('g4', .45), null, 0, 'c');
}
// ---------- 7: could we survive? ----------
function sBunker(t) {
  const S = 430; X.fillStyle = NIGHT; X.fillRect(0, 0, W, S); stars(t, 1, 1, S - 20); snowfall(t, 60, .6, CREAM, S);
  X.fillStyle = CREAM_S; X.fillRect(0, S - 10, W, 26);
  for (let i = 0; i < 5; i++) { X.fillStyle = [ROCK, ROCK_S, FLOOR, '#4A3270', '#7A3A5E'][i]; X.fillRect(0, S + 16 + i * 128, W, 128); }
  const room = [520, 560, 720, 210]; rrect(room[0], room[1], room[2], room[3], 16, NIGHT); line(860, S + 16, 860, room[1], CREAM_S, 18);
  for (let i = 0; i < 5; i++) { const x = room[0] + 70 + i * 145; rrect(x - 40, room[1] + 20, 80, 10, 5, SUN); X.globalAlpha = .18; poly([[x - 40, room[1] + 30], [x + 40, room[1] + 30], [x + 60, room[1] + 190], [x - 60, room[1] + 190]], SUN); X.globalAlpha = 1;
    for (let k = -1; k <= 1; k++) plant(x + k * 30, room[1] + 196, .45, 0); }
  const px = 1180; line(px, room[1] + room[3], px, 1080, CREAM_S, 14); if (t > L('h2')) for (let i = 0; i < 6; i++) { const y = 1080 - ((t * 120 + i * 60) % 300); disc(px, y, 8, LAVA); }
  wipe('WARM ROCK', F('x', 34), SUN, 1220, 860, t, LW('h2', .35), null, 2);
  if (t > L('h4')) { const p = spr(t - L('h4')), x = 260, top = S - 10 - 150 * p; poly([[x - 70, S - 10], [x - 50, top], [x + 50, top], [x + 70, S - 10]], CREAM_S);
    for (let i = 0; i < 4; i++) { const ph = (t * .4 + i * .25) % 1; X.globalAlpha = 1 - ph; disc(x + 10 * Math.sin(i), top - ph * 70, 20 + ph * 26, MIST); X.globalAlpha = 1; }
    wipe('NUCLEAR POWER', F('s', 24), MIST, x + 110, S - 60, t, L('h4') + .3, null, 3); }
  if (t > L('h3')) { const q = spr(t - L('h3')); rrect(1360, 480, 450 * clamp(q), 300, 18, NIGHT);
    for (let i = 0; i < 10; i++) { const x = 1395 + (i % 5) * 84, y = 560 + Math.floor(i / 5) * 100, ti = L('h3') + .2 + i * .08; if (t > ti) house(x, y + 50, 50, 44, i < 9 && t > LW('h3', .4), ROCK_S, ROCK, 1); }
    wipe('ICELAND: 9 IN 10 HOMES', F('x', 30), CREAM, 1390, 726, t, LW('h3', .3), null, 2); }
  label(t, [room[0] + 40, room[1] + 110], [120, 620], 'UNDERGROUND FARMS', 'Like a space station', LW('h5', .3), LE('h6'));
}
// ---------- 8: life in the dark ----------
function sVent(t) {
  X.fillStyle = DEEP; X.fillRect(0, 0, W, H); X.fillStyle = ICEBLUE; X.fillRect(0, 0, W, 150); X.fillStyle = CREAM_S; X.fillRect(0, 150, W, 10);
  const fl = [[0, H]]; for (let x = 0; x <= W; x += 40) fl.push([x, 830 + 30 * Math.sin(x / 170)]); fl.push([W, H]); poly(fl, FLOOR);
  const vx = 960; poly([[vx - 90, 860], [vx - 40, 600], [vx + 40, 600], [vx + 90, 860]], ROCK); poly([[vx - 40, 600], [vx + 40, 600], [vx + 30, 630], [vx - 30, 630]], LAVA);
  for (let i = 0; i < 14; i++) { const ph = (t * .35 + i / 14) % 1, x = vx + 30 * Math.sin(i * 2.1 + t) * ph, y = 590 - ph * 360; X.globalAlpha = (1 - ph) * .7; disc(x, y, 14 + ph * 40, i % 2 ? CORAL : LAVA); X.globalAlpha = 1; }
  const wp = ease((t - L('i3')) / 1.5);
  for (let i = 0; i < 9; i++) { const x = vx - 360 + i * 90 + (i > 3 ? 130 : 0), hgt = (90 + (i * 37) % 70) * wp, sw = 8 * Math.sin(t * 1.2 + i); line(x, 860, x + sw, 860 - hgt, CREAM, 10); disc(x + sw, 860 - hgt, 12 * wp, CORAL); }
  if (t > L('i2')) for (let i = 0; i < 40; i++) { const r = mulberry(500 + i), a = t * (.3 + r() * .5) + r() * 6, rr = 120 + r() * 260; disc(vx + rr * Math.cos(a), 640 + rr * .45 * Math.sin(a), 4, MINT); }
  label(t, [vx, 600], [1240, 380], 'VOLCANIC VENT', 'Hot, mineral-rich water', LW('i2', .3), LE('i2') + .3);
  label(t, [vx + 300, 640], [1240, 380], 'CHEMOSYNTHESIS', 'Energy from chemicals', LW('i3', .55), LE('i3') + .3);
  if (t > L('i4')) { const q = ease((t - L('i4')) / .6); line(150, 40, 150, 40 + 120 * q, NIGHT, 4); wipe('KILOMETERS OF ICE', F('x', 34), NIGHT, 180, 60, t, L('i4') + .3, null, 2); }
}
// ---------- 9: millions of years ----------
function sAirSnow(t) {
  const air = 1 - ease((t - L('j2')) / 6); stars(t, 1, 1, 760); if (air > 0) [[300, .10], [200, .14], [110, .2]].forEach(([h, a]) => { X.globalAlpha = a * air; hills(800 - h * air, 20, 260, h / 50, MIST); X.globalAlpha = 1; });
  if (t > L('j2')) snowfall(t, 160, 1, ICEBLUE, 820, 9);
  ground(t, 800, DK_ICE); hills(870, 14, 160, 1.6, ICEBLUE);
  rise('−240°C', F('x', 120), ICEBLUE, 960, 230, t, LW('j1', .6), L('j2') + .2, 0, 'c');
  rise('THE AIR FALLS AS SNOW', F('x', 64), CREAM, 960, 260, t, LW('j2', .45), null, 0, 'c');
}
function sRogue(t) { stars(t, 1, 6); const x = 960 + (t - L('j3')) * 8; halo(x, 480, 170, .3); planet(t, x, 480, 170, 1, null);
  rise('A ROGUE PLANET', F('x', 72), CREAM, 960, 760, t, LW('j3', .3), null, 0, 'c'); }
function sNearest(t) {
  stars(t, 1, 2); const x0 = 260, x1 = 1660, y = 480, t4 = L('j4'), t5 = L('j5'), u = clamp((t - t4) / (LE('j5') - t4));
  line(x0, y, x1, y, R2, 4, [14, 12]); halo(x1, y, 40, .6); shadedDisc(x1, y, 40, CORAL, CORAL_S); wipe('NEAREST STAR', F('s', 24), MIST, x1, y + 70, t, t4 + .3, null, 3, .45, 'c');
  const ex = lerp(x0, x0 + 260, u); planet(t, ex, y, 36, 1, null);
  rise('4.2 LIGHT-YEARS', F('x', 48), CREAM, 960, 360, t, t4 + .4, null, 0, 'c');
  rise('ABOUT 40,000 YEARS', F('x', 64), SUN, 960, 560, t, LW('j4', .55), null, 0, 'c');
  if (t > t5) { const p = clamp((t - LW('j5', .2)) / 3); dashedRing(x1, y, 200 * ease(p), MINT, 3, 40, t * .3); rise('ODDS: VERY SMALL', F('x', 48), CORAL, 960, 700, t, LW('j5', .75), null, 0, 'c'); }
}
// ---------- 10: the good news ----------
function sReturn(t) {
  stars(t, 1, 1); const cx = 640, cy = 500, back = L('k1') + .6, giant = LW('k2', .72);
  const p = spr(t - back), gR = 150 + 320 * ease((t - giant) / 2.5);
  if (t > back) { if (t > giant) { halo(cx, cy, gR, .3); shadedDisc(cx, cy, gR, CORAL, CORAL_S); } else { halo(cx, cy, 150 * p, .7); shadedDisc(cx, cy, 150 * p, SUN, SUN_S); } }
  if (t < giant) { const th = .2 * t; dashedRing(cx, cy, 330, R2, 3, 90, t * .2); const ex = cx + 330 * Math.cos(th), ey = cy + 330 * Math.sin(th); halo(ex, ey, 40, .4); planet(t, ex, ey, 40, 0, [cx - ex, cy - ey]); }
  rise("STARS CAN'T VANISH", F('x', 60), CREAM, 1160, 260, t, LW('k1', .6), L('k2') - .2);
  if (t > L('k2')) { const bx = 1160, by = 380, q = ease((t - L('k2') - .3) / 1.2); rise('5 BILLION YEARS', F('x', 64), SUN, bx, by - 110, t, L('k2') + .1, null);
    rrect(bx, by, 600, 40, 20, R2); rrect(bx, by, 600 * .55 * q, 40, 20, SUN); wipe('OF FUEL LEFT', F('s', 26), MIST, bx, by + 60, t, L('k2') + .6, null, 3); }
  if (t > giant) rise('THEN: A RED GIANT', F('x', 56), CORAL, 1160, 600, t, giant + .4, null);
}
function sSunny(t) {
  const sunUp = spr(t - L('k3'));
  X.fillStyle = BLUE; X.fillRect(0, 0, W, H); halo(1480, 260, 100 * sunUp, .5); shadedDisc(1480, 260, 100 * sunUp, SUN, SUN_S);
  ground(t, 800, MINT_S); hills(880, 18, 140, 2.2, MINT);
  [[300, 840, 90, 80], [420, 850, 70, 100], [1240, 850, 100, 80], [1380, 846, 80, 96]].forEach(([x, y, w, h]) => house(x, y, w, h, false));
  for (let i = 0; i < 4; i++) plant(620 + i * 120, 880, .9, 0);
  rise('8-MINUTE-OLD SUNLIGHT', F('x', 72), CREAM, 760, 250, t, LW('k3', .3), T_END - .4, 0, 'c');
}

// ---------- counters ----------
const TK = [[B0, 0], [B1, 500], [LE('c4'), 1800], [LE('c5'), 7300], [LE('c7'), 10800], [LE('d5'), 21600], [LE('e2'), 86400], [LE('e4'), 129600],
  [LE('f1'), 604800], [LE('f5'), 1814400], [LE('g1'), 3.16e7], [L('j1'), 3.16e7, false], [LE('j1'), 3e13]];
const TP = [[L('e2'), 15], [LE('e2'), 12], [L('f1'), 12], [LE('f1'), -18], [L('g1'), -18, false], [LE('g1'), -73], [L('j1'), -73, false], [LE('j1'), -240]];
function counters(t) {
  if (t < B0 - .2 || t >= SW[9] || (t >= SW[7] && t < SW[8])) return; const t1 = B0 - .2, yo = (1 - spr(t - t1)) * -40, x = 120, y = 60 + yo;
  const el = t < B1 ? 500 * (t - B0) / (B1 - B0) : kf(TK.slice(1), t, true);
  X.fillStyle = SUN; X.fillRect(x - 22, y, 5, 96);
  wipe('TIME SINCE THE SUN VANISHED', F('s', 21), MIST, x, y, t, t1, null, 3);
  rise(fmtTime(Math.max(0, el)), F('x', 60), CREAM, x, y + 26, t, t1 + .1);
  const xr = 1800, tc = kf(TP, t), s = `${tc > 0 ? '' : tc < 0 ? '−' : ''}${Math.abs(Math.round(tc))}°C`, tag = 'EARTH AVERAGE';
  wipe(tag, F('s', 21), MIST, xr - textBox(tag, F('s', 21), 3).w, y, t, t1 + .2, null, 3);
  rise(s, F('x', 60), tc > 5 ? CREAM : tc > -50 ? ICEBLUE : MIST, xr, y + 26, t, t1 + .3, null, 0, 'r');
}
function chapterCard(t) {
  for (let i = 0; i < CH.length; i++) { const [id, n, title, sub, prev] = CH[i], a = LE(prev) + .25, b = L(id) - .15; if (t < a - .3 || t > b + .3) continue;
    const k = Math.min(ease((t - a) / .3), 1 - ease((t - b) / .3)); if (k <= 0) continue;
    X.globalAlpha = k; X.fillStyle = NIGHT; X.fillRect(0, 0, W, H); stars(t, k * .8, 2); X.globalAlpha = 1;
    wipe(`CHAPTER ${n}`, F('s', 26), MIST, 960, 400, t, a + .15, b, 6, .45, 'c');
    rise(title, F('x', 110), CREAM, 960, 440, t, a + .2, b, 0, 'c');
    wipe(sub, F('s', 30), SUN, 960, 590, t, a + .5, b, 4, .5, 'c'); }
}

window.render = t => {
  X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = NIGHT; X.fillRect(0, 0, W, H); X.textBaseline = 'alphabetic';
  const c = chap(t);
  if (c === 0) sIntro(t);
  else if (c === 1) { if (t < CUTS[0]) sBeam(t); else if (t < CUTS[1]) sMerger(t); else sOrbitFront(t); }
  else if (c === 2) { if (t < CUTS[2]) sOrbitFront(t); else if (t < CUTS[3]) sSky(t); else if (t < CUTS[4]) sPlanets(t); else sClearSky(t); }
  else if (c === 3) { if (t < CUTS[5]) sTangent(t); else sApart(t); }
  else if (c === 4) sFirstDay(t);
  else if (c === 5) { if (t < CUTS[6]) sFreeze(t); else if (t < CUTS[7]) sPlants(t); else if (t < CUTS[8]) sChain(t); else sSeaIce(t); }
  else if (c === 6) sOcean(t);
  else if (c === 7) sBunker(t);
  else if (c === 8) sVent(t);
  else if (c === 9) { if (t < CUTS[9]) sAirSnow(t); else if (t < CUTS[10]) sRogue(t); else sNearest(t); }
  else { if (t < CUTS[11]) sReturn(t); else sSunny(t); }
  for (const ct of CUTS) { const d = Math.abs(t - ct); if (d < .22) { X.globalAlpha = 1 - d / .22; X.fillStyle = NIGHT; X.fillRect(0, 0, W, H); X.globalAlpha = 1; } }
  if (t < T_END) { counters(t); subtitles(t, 960, SUB_Y, 46, true); }
  chapterCard(t);
  if (t >= T_END) { X.globalAlpha = ease((t - T_END) / .5); X.fillStyle = NIGHT; X.fillRect(0, 0, W, H); X.globalAlpha = 1; stars(t, ease((t - T_END) / .5), 1);
    rise('WHAT IF?', F('x', 180), SUN, 960, 400, t, T_END + .2, null, 0, 'c'); }
};
Promise.all([document.fonts.load(F('x', 40)), document.fonts.load(F('s', 40))]).then(() => { window.render(0); window.READY = true; });
