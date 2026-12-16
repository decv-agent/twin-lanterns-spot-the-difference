// scenes-night.js — scenes 5-6: The Midnight Bookshop, The Desert Observatory.
import { sky, rect, circ, ell, poly, line, curve, text, glow, star, stars,
         cat, leaf, flower, seeded } from './paint.js';

function bookRow(c, x, y, w, seed, highlight = -1) {
  const rnd = seeded(seed);
  const cols = ['#ff6b5e', '#ffb340', '#2a9d8f', '#7ac7ff', '#c77dff', '#ff8fa3', '#9be15d', '#ffd94d'];
  let bx = x, i = 0;
  while (bx < x + w - 12) {
    const bw = 11 + rnd() * 9, bh = 40 + rnd() * 16;
    const col = i === highlight ? '#2ee6c8' : cols[Math.floor(rnd() * cols.length)];
    rect(c, bx, y - bh, bw, bh, col, 2);
    rect(c, bx + 2, y - bh + 6, bw - 4, 3.4, 'rgba(255,255,255,0.55)');
    rect(c, bx + 2, y - 10, bw - 4, 3.4, 'rgba(0,0,0,0.25)');
    bx += bw + 2.4; i++;
  }
}
function shelf(c, x, y, w, seed, highlight = -1) {
  bookRow(c, x, y, w, seed, highlight);
  rect(c, x - 6, y, w + 12, 9, '#6e4525', 2);
}

export function paintBookshop(c, d) {
  sky(c, '#3d2a52', '#4a3066', '#5a3a5e');
  // wallpaper diamonds
  c.strokeStyle = 'rgba(255,220,180,0.10)'; c.lineWidth = 2;
  for (let x = -40; x < 600; x += 44) for (let y = 0; y < 330; y += 44) {
    c.beginPath(); c.moveTo(x + 22, y); c.lineTo(x + 44, y + 22); c.lineTo(x + 22, y + 44); c.lineTo(x, y + 22); c.closePath(); c.stroke();
  }
  rect(c, 0, 330, 560, 70, '#4a2f22');
  for (let i = 0; i < 9; i++) line(c, i * 70, 330, i * 70 - 18, 400, 'rgba(0,0,0,0.3)', 3);
  ell(c, 280, 372, 190, 24, '#8a3a52'); ell(c, 280, 372, 158, 18, '#a34a63'); ell(c, 280, 372, 120, 13, '#c77d8f');
  // left bookcase (diff 1: one spine turns teal)
  rect(c, 22, 52, 196, 282, '#5a3a22', 4);
  rect(c, 32, 62, 176, 262, '#3d2817', 3);
  shelf(c, 40, 132, 160, 101, d.has(1) ? 4 : -1);
  shelf(c, 40, 202, 160, 102);
  shelf(c, 40, 272, 160, 103);
  shelf(c, 40, 322, 160, 104);
  // right bookcase
  rect(c, 342, 52, 196, 282, '#5a3a22', 4);
  rect(c, 352, 62, 176, 262, '#3d2817', 3);
  shelf(c, 360, 132, 160, 201);
  shelf(c, 360, 202, 160, 202);
  shelf(c, 360, 272, 160, 203);
  shelf(c, 360, 322, 160, 204);
  // arched window between shelves (diff 7: moon becomes star cluster)
  poly(c, [[238, 250], [238, 120], [280, 74], [322, 120], [322, 250]], '#1c2a52');
  c.strokeStyle = '#6e4525'; c.lineWidth = 7;
  c.beginPath(); c.moveTo(238, 250); c.lineTo(238, 120); c.quadraticCurveTo(280, 66, 322, 120); c.lineTo(322, 250); c.stroke();
  line(c, 280, 82, 280, 250, '#6e4525', 5); line(c, 238, 168, 322, 168, '#6e4525', 5);
  stars(c, 77, 18, 150, 'rgba(255,246,220,0.85)');
  if (d.has(7)) { star(c, 262, 116, 11, '#ffd94d'); star(c, 296, 138, 8, '#ffe9bd'); star(c, 276, 100, 6, '#fff7e8'); }
  else { circ(c, 296, 112, 16, '#ffeec2'); circ(c, 304, 106, 13, '#1c2a52'); }
  poly(c, [[238, 250], [262, 214], [292, 236], [322, 208], [322, 250]], '#141f3d');
  rect(c, 230, 250, 100, 10, '#6e4525', 3);
  // sign (diff 6: OPEN -> CLOSED... at midnight, of course)
  rect(c, 246, 268, 68, 26, '#2a1c40', 5);
  c.strokeStyle = '#ffb340'; c.lineWidth = 2.4; c.beginPath(); c.roundRect(246, 268, 68, 26, 5); c.stroke();
  text(c, d.has(6) ? 'CLOSED' : 'OPEN', 280, 282, d.has(6) ? 14 : 16, d.has(6) ? '#ff6b5e' : '#2ee6c8');
  // clock (diff 0: hands jump two hours)
  circ(c, 280, 44, 27, '#f4ead8'); circ(c, 280, 44, 27, 'rgba(0,0,0,0)');
  c.strokeStyle = '#6e4525'; c.lineWidth = 5; c.beginPath(); c.arc(280, 44, 27, 0, 7); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * 6.283;
    circ(c, 280 + Math.sin(a) * 21, 44 - Math.cos(a) * 21, i % 3 ? 1.6 : 2.6, '#5a3a22');
  }
  const hourA = (d.has(0) ? 2 : 12) / 12 * 6.283, minA = 0.0;
  line(c, 280, 44, 280 + Math.sin(hourA) * 13, 44 - Math.cos(hourA) * 13, '#3a2566', 4.4);
  line(c, 280, 44, 280 + Math.sin(minA) * 19, 44 - Math.cos(minA) * 19, '#3a2566', 3.2);
  circ(c, 280, 44, 3.4, '#ff6b5e');
  // rolling ladder (diff 5: a rung fewer)
  line(c, 452, 340, 492, 96, '#8a5a34', 6); line(c, 486, 340, 526, 96, '#8a5a34', 6);
  const rungs = d.has(5) ? 6 : 7;
  for (let i = 0; i < rungs; i++) {
    const t = i / 6, y = 322 - t * 208;
    line(c, 456 + t * 36, y, 490 + t * 36, y, '#a06a3c', 5);
  }
  circ(c, 452, 346, 8, '#3a3a52'); circ(c, 486, 346, 8, '#3a3a52');
  // armchair + cat (diff 4: bow colour)
  ell(c, 128, 356, 74, 14, 'rgba(0,0,0,0.3)');
  rect(c, 74, 252, 108, 84, '#7a3a5e', 20);
  rect(c, 88, 266, 80, 58, '#8f4a70', 16);
  rect(c, 62, 292, 30, 52, '#7a3a5e', 13); rect(c, 164, 292, 30, 52, '#7a3a5e', 13);
  rect(c, 88, 318, 80, 26, '#a35a82', 10);
  cat(c, 128, 322, 66, '#e8e3d8', d.has(4) ? '#2ee6c8' : '#ff4757');
  // floor lamp (diff 2: shade colour)
  line(c, 226, 352, 226, 238, '#3a3a52', 5);
  ell(c, 226, 356, 24, 6, '#3a3a52');
  glow(c, 226, 222, 64, 'rgba(255,205,100,0.45)');
  poly(c, [[198, 240], [254, 240], [242, 200], [210, 200]], d.has(2) ? '#2a9d8f' : '#ffb340');
  // globe (diff 3: continent moves / turns to a star)
  line(c, 384, 352, 384, 318, '#6e4525', 6); ell(c, 384, 356, 28, 7, '#6e4525');
  circ(c, 384, 282, 37, '#7ac7ff');
  ell(c, 368, 268, 17, 11, '#5dbb7a', -0.4); ell(c, 398, 292, 14, 16, '#5dbb7a', 0.5);
  ell(c, 362, 296, 10, 7, '#7ed491', 0.3);
  if (d.has(3)) star(c, 384, 282, 13, '#ffd94d');
  c.strokeStyle = 'rgba(58,37,102,0.5)'; c.lineWidth = 2.4;
  c.beginPath(); c.arc(384, 282, 37, 0, 7); c.stroke();
  c.beginPath(); c.ellipse(384, 282, 15, 37, 0.4, 0, 7); c.stroke();
  // stack of books + teacup, foreground
  rect(c, 286, 344, 64, 13, '#2a9d8f', 3); rect(c, 292, 331, 54, 13, '#ff6b5e', 3);
  rect(c, 298, 318, 44, 13, '#ffb340', 3);
  ell(c, 262, 350, 17, 5, '#f4ead8');
  poly(c, [[248, 336], [276, 336], [271, 350], [253, 350]], '#f4ead8');
  curve(c, 276, 340, 288, 342, 276, 348, '#f4ead8', 3.4);
  curve(c, 258, 330, 254, 320, 258, 312, 'rgba(255,255,255,0.65)', 2.6);
  curve(c, 268, 330, 264, 320, 268, 312, 'rgba(255,255,255,0.65)', 2.6);
  // plant on the left shelf top
  rect(c, 44, 30, 30, 24, '#c1663e', 3);
  for (let i = 0; i < 5; i++) leaf(c, 59, 32, 34, -Math.PI / 2 + (i - 2) * 0.5, i % 2 ? '#3f9e63' : '#5dbb7a');
}

export function paintObservatory(c, d) {
  sky(c, '#120e33', '#2a1c56', '#6e3a5e');
  stars(c, 99, 130, 250);
  // constellation (diff 0: one star missing)
  const cons = [[66, 66], [104, 44], [146, 74], [182, 50], [214, 88]];
  for (let i = 0; i < cons.length - 1; i++)
    line(c, cons[i][0], cons[i][1], cons[i + 1][0], cons[i + 1][1], 'rgba(255,233,189,0.45)', 2);
  cons.forEach(([x, y], i) => { if (!(d.has(0) && i === 2)) star(c, x, y, 8, '#ffe9bd'); });
  // moon (diff 5: phase flips)
  glow(c, 486, 64, 60, 'rgba(255,233,180,0.35)');
  circ(c, 486, 64, 27, '#ffeec2');
  circ(c, d.has(5) ? 474 : 498, 56, 22, '#1d1547');
  // shooting star
  line(c, 330, 52, 386, 84, 'rgba(255,255,255,0.8)', 3);
  star(c, 390, 86, 7, '#ffffff');
  // dunes
  poly(c, [[0, 300], [170, 252], [360, 292], [560, 258], [560, 400], [0, 400]], '#c98a5a');
  poly(c, [[0, 344], [220, 306], [440, 340], [560, 318], [560, 400], [0, 400]], '#e0a56e');
  const rnd = seeded(61);
  for (let i = 0; i < 40; i++) ell(c, rnd() * 560, 320 + rnd() * 74, 8 + rnd() * 12, 3, 'rgba(150,90,40,0.35)');
  // observatory dome + telescope (diff 1: telescope swings)
  rect(c, 330, 238, 150, 96, '#e8e0d0');
  rect(c, 330, 238, 150, 12, '#c9bda6');
  for (let i = 0; i < 4; i++) rect(c, 344 + i * 36, 264, 20, 28, '#ffd97a', 3);
  rect(c, 392, 292, 28, 42, '#6e4525', 4);
  c.fillStyle = '#8fa8c8'; c.beginPath(); c.arc(405, 240, 76, Math.PI, 0); c.fill();
  c.strokeStyle = 'rgba(70,90,130,0.6)'; c.lineWidth = 3;
  for (const r of [52, 28]) { c.beginPath(); c.arc(405, 240, r, Math.PI, 0); c.stroke(); }
  poly(c, [[392, 240], [392, 168], [420, 162], [420, 240]], '#2a3352'); // dome slit
  const ang = d.has(1) ? -0.32 : -0.78;
  const tx = 406 + Math.cos(ang) * 92, ty = 196 + Math.sin(ang) * 92;
  line(c, 406, 208, tx, ty, '#3a4a6e', 17);
  line(c, 406, 208, tx, ty, '#7ac7ff', 6);
  circ(c, tx, ty, 12, '#2a3352'); circ(c, tx, ty, 7, '#bfe8ff');
  line(c, 406, 208, 388, 240, '#3a4a6e', 7); line(c, 406, 208, 424, 240, '#3a4a6e', 7);
  // tent (diff 2: flap colour)
  poly(c, [[66, 352], [150, 262], [234, 352]], '#e8734a');
  poly(c, [[150, 262], [234, 352], [176, 352]], '#d1603a');
  poly(c, [[128, 352], [150, 296], [172, 352]], d.has(2) ? '#2a9d8f' : '#7a2f1d');
  line(c, 150, 262, 150, 244, '#6e4525', 3.4);
  poly(c, [[150, 244], [174, 250], [150, 257]], '#ffd94d');
  line(c, 66, 352, 40, 368, '#8a5a34', 2.6); line(c, 234, 352, 260, 368, '#8a5a34', 2.6);
  glow(c, 150, 330, 44, 'rgba(255,205,100,0.35)');
  // campfire (diff 4: flame turns teal — desert magic)
  ell(c, 292, 366, 46, 10, 'rgba(120,70,30,0.45)');
  for (const a of [-0.5, 0, 0.5]) line(c, 292 - Math.cos(a) * 30, 362 + Math.sin(a) * 8, 292 + Math.cos(a) * 30, 362 - Math.sin(a) * 8, '#6e4525', 8);
  const flame = d.has(4) ? '#2ee6c8' : '#ff8a2a', flame2 = d.has(4) ? '#b8fff2' : '#ffd94d';
  glow(c, 292, 332, 52, d.has(4) ? 'rgba(46,230,200,0.4)' : 'rgba(255,160,60,0.5)');
  poly(c, [[268, 362], [292, 300], [316, 362]], flame);
  poly(c, [[280, 362], [292, 322], [304, 362]], flame2);
  for (let i = 0; i < 6; i++) circ(c, 276 + rnd() * 34, 306 - rnd() * 30, 2.2, flame2);
  // cactus + owl (diff 3: flower; diff 7: owl gone)
  rect(c, 96, 196, 26, 92, '#2f8f5f', 13);
  curve(c, 96, 236, 70, 236, 70, 208, '#2f8f5f', 17);
  curve(c, 122, 252, 148, 252, 148, 222, '#2f8f5f', 17);
  for (let i = 0; i < 7; i++) circ(c, 104 + (i % 2) * 10, 212 + i * 11, 1.8, 'rgba(255,255,255,0.7)');
  if (d.has(3)) flower(c, 109, 190, 11, '#ff8fa3');
  if (!d.has(7)) {
    ell(c, 148, 206, 13, 16, '#a06a3c'); circ(c, 148, 192, 11, '#b57e4a');
    circ(c, 143, 191, 4.6, '#fff7e8'); circ(c, 153, 191, 4.6, '#fff7e8');
    circ(c, 143, 191, 2.2, '#241640'); circ(c, 153, 191, 2.2, '#241640');
    poly(c, [[145, 197], [151, 197], [148, 202]], '#ffb340');
    ell(c, 148, 210, 7, 9, '#e8d3ae');
  }
  // small cacti + rocks
  rect(c, 516, 316, 18, 48, '#2f8f5f', 9);
  curve(c, 534, 338, 550, 338, 550, 320, '#2f8f5f', 12);
  flower(c, 525, 312, 7, '#ffd94d');
  ell(c, 36, 378, 30, 12, '#9c7a5a'); ell(c, 500, 384, 38, 13, '#9c7a5a');
  // signpost (diff 6: arrow flips)
  rect(c, 244, 286, 8, 66, '#6e4525');
  if (d.has(6)) { poly(c, [[252, 292], [204, 292], [192, 302], [204, 312], [252, 312]], '#a06a3c'); text(c, 'STARS', 226, 303, 12, '#fff7e8'); }
  else { poly(c, [[244, 292], [292, 292], [304, 302], [292, 312], [244, 312]], '#a06a3c'); text(c, 'STARS', 270, 303, 12, '#fff7e8'); }
  poly(c, [[244, 318], [204, 318], [194, 327], [204, 336], [244, 336]], '#8a5a34');
  text(c, 'CAMP', 222, 328, 11, '#ffe9bd');
  // lanterns on the path
  for (const [x, y] of [[196, 378], [356, 386], [452, 372]]) {
    glow(c, x, y, 30, 'rgba(255,205,100,0.5)');
    rect(c, x - 8, y - 12, 16, 22, '#ffd94d', 5);
    rect(c, x - 10, y - 16, 20, 6, '#6e4525', 2);
  }
  // footprints
  for (let i = 0; i < 5; i++) ell(c, 180 + i * 34, 388 - i * 3, 7, 3.4, 'rgba(150,90,40,0.55)', 0.25);
}
