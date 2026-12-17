// Vertical Short cut from the long Sun film: the film draws on the hidden 1920x1080 canvas #c,
// and this file lays it out on the visible 1080x1920 canvas #o.
// Text stays in the Shorts / TikTok safe zone: x 90-990 for y 330-880, x 90-900 for y 880-1390.
(() => {
const P = window.PART, CHi = CH[P - 1];
const S = P === 1 ? 0 : L(CHi[0]) - .5;
const E = P < 10 ? LE(CH[P][4]) : LE('k3');
const HOLD = E + .4, DURS = HOLD + 2.9 - S;
window.DUR = DURS;
const NEXT = P < 10 ? CH[P][2] : null;
// silence the film's own text overlays; this layout draws its own, larger
subtitles = () => {}; counters = () => {}; chapterCard = () => {};
const oc = document.getElementById('o'); oc.width = 1080; oc.height = 1920;
const O = oc.getContext('2d');
const r = mulberry(11), OST = [...Array(420)].map(() => [r() * 1080, r() * 1920, [MIST, MIST, CREAM, SUN][Math.floor(r() * 4)], 1.2 + r() * 2.2, r() * 6.28]);
const FX = 96, FW = 1728, FY = 0, FH = 1080;            // part of the film frame kept (its own text-safe area)
const BX = 0, BW = 1080, BH = Math.round(BW * FH / FW), BY = 540, TX = 90, TR = 990;
function txt(s, font, col, x, y, a = 1, align = 'left') { O.globalAlpha = a; O.font = font; O.fillStyle = col; O.textAlign = align; O.fillText(s, x, y); O.globalAlpha = 1; O.textAlign = 'left'; }
function wrap(s, font, maxw) { O.font = font; const w = s.split(' '), out = []; let ln = '';
  for (const x of w) { const tr = ln ? ln + ' ' + x : x; if (O.measureText(tr).width > maxw && ln) { out.push(ln); ln = x; } else ln = tr; }
  if (ln) out.push(ln); return out; }
function cueAt(t) { for (const [a, b, s] of CUES) if (a <= t && t < b) return [a, b, s]; return null; }
function showCounters(t) { return !(t < B0 - .2 || t >= SW[9] || (t >= SW[7] && t < SW[8])); }
window.render = tt => {
  const t = Math.min(S + tt, HOLD);
  window.__filmRender(t);
  O.setTransform(1, 0, 0, 1, 0, 0); O.fillStyle = NIGHT; O.fillRect(0, 0, 1080, 1920);
  for (const [x, y, c, s, ph] of OST) { O.globalAlpha = .35 + .45 * (.5 + .5 * Math.sin(ph + tt * 1.3)); O.fillStyle = c; O.fillRect(x, y, s, s); }
  O.globalAlpha = 1;
  // film window
  O.drawImage(cv, FX, FY, FW, FH, BX, BY, BW, BH);
  O.fillStyle = R2; O.fillRect(0, BY - 4, 1080, 4); O.fillRect(0, BY + BH, 1080, 4);
  // header
  const hi = ease(tt / .5);
  txt('WHAT IF THE SUN DISAPPEARED?', F('s', 30), MIST, TX, 372, hi);
  txt(`PART ${P} OF 10`, F('x', 38), SUN, TX, 428, hi);
  txt(CHi[2], F('x', 72), CREAM, TX, 500, ease((tt - .15) / .5));
  // counters
  if (showCounters(t)) {
    const el = t < B1 ? 500 * (t - B0) / (B1 - B0) : kf(TK.slice(1), t, true), tc = kf(TP, t);
    const s = `${tc < 0 ? '−' : ''}${Math.abs(Math.round(tc))}°C`, a = ease((t - (B0 - .2)) / .4) * hi;
    O.globalAlpha = a; O.fillStyle = SUN; O.fillRect(TX, BY + 26, 5, 72); O.globalAlpha = 1;
    txt('TIME SINCE THE SUN VANISHED', F('s', 19), MIST, TX + 18, BY + 44, a);
    txt(fmtTime(Math.max(0, el)), F('x', 48), CREAM, TX + 18, BY + 92, a);
    txt('EARTH AVERAGE', F('s', 19), MIST, TR, BY + 44, a, 'right');
    txt(s, F('x', 48), tc > 5 ? CREAM : tc > -50 ? ICEBLUE : MIST, TR, BY + 92, a, 'right');
  }
  // subtitles, two lines at most, inside x 90-900
  const cu = t < E + .05 ? cueAt(t) : null;
  if (cu) { const [a, b, s] = cu, f = F('x', 50), lines = wrap(s, f, 790), p = ease((t - a) / .18);
    lines.forEach((ln, i) => { O.font = f; const w = O.measureText(ln).width, y = BY + BH + 86 + i * 64 + (1 - p) * 14;
      O.globalAlpha = p; O.fillStyle = NIGHT; O.fillRect(495 - w / 2 - 18, y - 48, w + 36, 64);
      if (i === 0) { O.fillStyle = SUN; O.fillRect(495 - w / 2 - 30, y - 44, 6, 56); }
      txt(ln, f, CREAM, 495, y, p, 'center'); }); }
  // end card: follow for the next part
  if (S + tt > HOLD) { const u = ease((S + tt - HOLD) / .45);
    O.globalAlpha = .82 * u; O.fillStyle = NIGHT; O.fillRect(0, 0, 1080, 1920); O.globalAlpha = 1;
    if (NEXT) { txt('FOLLOW FOR', F('x', 52), MIST, 495, 760, u, 'center'); txt(`PART ${P + 1}`, F('x', 120), SUN, 495, 890, ease((S + tt - HOLD - .15) / .45), 'center');
      txt(NEXT, F('x', 60), CREAM, 495, 980, ease((S + tt - HOLD - .3) / .45), 'center'); }
    else { txt('FOLLOW FOR', F('x', 52), MIST, 495, 780, u, 'center'); txt('MORE WHAT IFS', F('x', 96), SUN, 495, 900, ease((S + tt - HOLD - .15) / .45), 'center'); }
  }
};
})();
