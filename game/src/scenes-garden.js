// scenes-garden.js — scenes 3-4: The Glasshouse, The Lighthouse Harbour.
import { sky, rect, circ, ell, poly, line, curve, text, glow, star, stars,
         flower, leaf, windowLit, seeded } from './paint.js';

function bush(c, x, y, r, cols) {
  const rnd = seeded(x * 3 + y);
  for (let i = 0; i < 9; i++) {
    const a = rnd() * 6.28, dist = rnd() * r * 0.75;
    circ(c, x + Math.cos(a) * dist, y + Math.sin(a) * dist * 0.62, r * (0.34 + rnd() * 0.3), cols[i % cols.length]);
  }
}
function pot(c, x, y, s, col, stripe) {
  poly(c, [[x - s * 0.5, y - s * 0.8], [x + s * 0.5, y - s * 0.8], [x + s * 0.36, y], [x - s * 0.36, y]], col);
  rect(c, x - s * 0.56, y - s * 0.95, s * 1.12, s * 0.2, stripe, 3);
}

export function paintGlasshouse(c, d) {
  sky(c, '#bfe8d8', '#e6f7df', '#fdf3d8');
  glow(c, 470, 56, 80, 'rgba(255,230,150,0.7)');
  circ(c, 470, 56, 26, '#ffd94d');
  // glass arch + ribs
  c.strokeStyle = 'rgba(70,130,110,0.55)'; c.lineWidth = 5;
  c.beginPath(); c.arc(280, 330, 268, Math.PI, 0); c.stroke();
  c.lineWidth = 2.6;
  for (const r of [214, 160, 106]) { c.beginPath(); c.arc(280, 330, r, Math.PI, 0); c.stroke(); }
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    line(c, 280 + Math.cos(a) * 268, 330 + Math.sin(a) * 268,
         280 + Math.cos(a) * 60, 330 + Math.sin(a) * 60, 'rgba(70,130,110,0.4)', 2.4);
  }
  poly(c, [[120, 60], [196, 40], [120, 210], [76, 210]], 'rgba(255,255,255,0.28)');
  poly(c, [[400, 44], [448, 62], [392, 190], [356, 190]], 'rgba(255,255,255,0.22)');
  // back greenery + floor
  bush(c, 70, 300, 74, ['#5dbb7a', '#3f9e63', '#7ed491']);
  bush(c, 496, 296, 78, ['#5dbb7a', '#3f9e63', '#7ed491']);
  bush(c, 280, 252, 62, ['#6fc98a', '#4cab6e']);
  rect(c, 0, 330, 560, 70, '#d9b98a');
  for (let i = 0; i < 8; i++) line(c, i * 80, 330, i * 80 - 26, 400, 'rgba(150,110,60,0.5)', 3);
  ell(c, 280, 376, 150, 20, '#c9a877');
  // fountain (diff 4: jet shrinks)
  ell(c, 280, 356, 86, 17, '#8a97a8'); ell(c, 280, 350, 80, 15, '#7ac7ff');
  rect(c, 270, 296, 20, 54, '#8a97a8', 4);
  ell(c, 280, 300, 38, 9, '#a8b6c4'); ell(c, 280, 297, 32, 7, '#7ac7ff');
  circ(c, 280, 282, 10, '#a8b6c4');
  const jet = d.has(4) ? 16 : 44;
  for (const k of [-1, -0.5, 0, 0.5, 1])
    curve(c, 280, 278, 280 + k * 26, 278 - jet, 280 + k * 52, 348, 'rgba(90,180,240,0.75)', 3);
  for (let i = 0; i < 8; i++) circ(c, 238 + i * 12, 342 + (i % 3) * 4, 2.6, 'rgba(255,255,255,0.85)');
  // hanging baskets (diff 3: one fewer)
  const baskets = d.has(3) ? [128, 432] : [128, 280, 432];
  for (const x of baskets) {
    line(c, x, 84, x, 128, '#6e4525', 2.6);
    bush(c, x, 132, 30, ['#4cab6e', '#6fc98a', '#3f9e63']);
    poly(c, [[x - 24, 140], [x + 24, 140], [x + 14, 162], [x - 14, 162]], '#b5651d');
    flower(c, x - 14, 126, 6, '#ff8fa3'); flower(c, x + 12, 120, 6, '#ffd94d'); flower(c, x + 2, 138, 5.4, '#c77dff');
  }
  // left flower bed (diff 1: tulips change colour)
  bush(c, 104, 330, 52, ['#4cab6e', '#6fc98a']);
  const tulip = d.has(1) ? '#9b5de5' : '#ff4757';
  for (const [x, y] of [[66, 308], [94, 296], [122, 306], [80, 326], [112, 328], [140, 318]]) {
    line(c, x, y + 22, x, y + 6, '#2f7d4f', 3);
    poly(c, [[x - 7, y - 8], [x - 2, y], [x, y - 10], [x + 3, y], [x + 7, y - 8], [x + 6, y + 7], [x - 6, y + 7]], tulip);
  }
  // right flower bed
  bush(c, 458, 330, 52, ['#4cab6e', '#6fc98a']);
  for (const [x, y] of [[420, 306], [448, 294], [478, 304], [434, 326], [466, 328], [496, 316]]) {
    line(c, x, y + 22, x, y + 6, '#2f7d4f', 3);
    flower(c, x, y, 8, '#ffb340');
  }
  // big potted palms
  for (const [x, flip] of [[176, 1], [388, -1]]) {
    pot(c, x, 368, 52, '#c1663e', '#a34e2c');
    for (let i = 0; i < 6; i++)
      leaf(c, x, 316, 74, -Math.PI / 2 + (i - 2.5) * 0.42 * flip, i % 2 ? '#3f9e63' : '#5dbb7a');
  }
  // watering can (diff 2: gone)
  if (!d.has(2)) {
    rect(c, 206, 348, 40, 30, '#2a9d8f', 6);
    poly(c, [[206, 356], [182, 338], [178, 348], [204, 368]], '#21867a');
    circ(c, 178, 342, 8, '#21867a');
    curve(c, 246, 352, 268, 340, 262, 366, '#21867a', 5);
    rect(c, 216, 338, 20, 10, '#21867a', 4);
  }
  // butterfly (diff 0: wing colour)
  const wing = d.has(0) ? '#ff8a2a' : '#9b5de5';
  ell(c, 330, 168, 17, 11, wing, -0.6); ell(c, 358, 168, 17, 11, wing, 0.6);
  ell(c, 334, 186, 12, 8, wing, 0.5); ell(c, 354, 186, 12, 8, wing, -0.5);
  circ(c, 330, 166, 3.4, '#ffe9bd'); circ(c, 358, 166, 3.4, '#ffe9bd');
  ell(c, 344, 178, 4, 13, '#3a2566');
  curve(c, 344, 166, 334, 150, 326, 148, '#3a2566', 2);
  curve(c, 344, 166, 354, 150, 362, 148, '#3a2566', 2);
  // bird on a branch (diff 5: gone)
  curve(c, 36, 196, 90, 178, 148, 190, '#7a4a3a', 6);
  leaf(c, 60, 186, 30, -0.7, '#5dbb7a'); leaf(c, 118, 184, 30, -0.4, '#4cab6e');
  if (!d.has(5)) {
    ell(c, 96, 168, 17, 12, '#ff6b5e', -0.25); circ(c, 110, 156, 9.5, '#ff6b5e');
    ell(c, 94, 166, 11, 6.5, '#d94f43', -0.4);
    poly(c, [[118, 154], [130, 158], [118, 162]], '#ffb340');
    circ(c, 112, 154, 2, '#241640');
    poly(c, [[82, 174], [64, 188], [84, 184]], '#d94f43');
  }
  // striped pots row (diff 6: stripe colour)
  const stripe = d.has(6) ? '#ff4757' : '#2ee6c8';
  pot(c, 52, 392, 40, '#e8e3d8', stripe); bush(c, 52, 352, 24, ['#5dbb7a', '#3f9e63']);
  pot(c, 508, 392, 40, '#e8e3d8', stripe); bush(c, 508, 352, 24, ['#5dbb7a', '#3f9e63']);
  flower(c, 44, 346, 6, '#ffd94d'); flower(c, 516, 346, 6, '#ff8fa3');
  // seedling tray (diff 7: one sprout taller / extra leaf pair)
  rect(c, 452, 262, 84, 16, '#8a5a34', 3);
  for (let i = 0; i < 4; i++) {
    const x = 464 + i * 20;
    line(c, x, 262, x, 246, '#2f7d4f', 3);
    leaf(c, x, 248, 13, -2.6, '#5dbb7a'); leaf(c, x, 248, 13, -0.5, '#4cab6e');
  }
  if (d.has(7)) { leaf(c, 494, 246, 17, -1.57, '#7ed491'); flower(c, 494, 232, 7, '#ff8fa3'); }
  text(c, 'GLASSHOUSE', 280, 40, 17, 'rgba(47,110,84,0.85)');
}

export function paintHarbour(c, d) {
  sky(c, '#2a4a7a', '#e88ca0', '#ffd9a0');
  glow(c, 128, 196, 90, 'rgba(255,200,120,0.55)');
  circ(c, 128, 196, 34, '#ffb340'); // low sun
  stars(c, 31, 26, 90, 'rgba(255,246,220,0.7)');
  // clouds
  for (const [x, y, s] of [[300, 62, 1], [452, 44, 0.8], [96, 84, 0.7]]) {
    ell(c, x, y, 44 * s, 15 * s, 'rgba(255,220,215,0.85)');
    ell(c, x + 30 * s, y + 4 * s, 34 * s, 12 * s, 'rgba(255,205,205,0.8)');
    ell(c, x - 32 * s, y + 5 * s, 30 * s, 11 * s, 'rgba(255,230,220,0.8)');
  }
  // sea
  rect(c, 0, 238, 560, 162, '#1d5f7a');
  const rnd = seeded(53);
  for (let i = 0; i < 52; i++) {
    const x = rnd() * 560, y = 248 + rnd() * 140;
    curve(c, x, y, x + 12, y - 4, x + 26, y, 'rgba(255,255,255,0.35)', 2.4);
  }
  ell(c, 128, 268, 54, 8, 'rgba(255,190,110,0.5)');
  ell(c, 128, 296, 40, 6, 'rgba(255,190,110,0.4)');
  ell(c, 128, 326, 28, 5, 'rgba(255,190,110,0.35)');
  // headland + lighthouse (diff 0: one band changes)
  poly(c, [[398, 400], [430, 268], [560, 252], [560, 400]], '#4a4a63');
  poly(c, [[430, 268], [560, 252], [560, 286], [446, 300]], '#5d5d7a');
  const band = d.has(0) ? '#2a9d8f' : '#ff4757';
  poly(c, [[478, 268], [522, 268], [516, 150], [484, 150]], '#f4f1e8');
  poly(c, [[480, 238], [520, 238], [518, 206], [482, 206]], band);
  poly(c, [[483, 182], [517, 182], [516, 156], [484, 156]], '#ff4757');
  rect(c, 478, 128, 44, 24, '#3a3a52', 3);
  rect(c, 488, 132, 24, 16, '#ffd94d', 2);
  glow(c, 500, 140, 52, 'rgba(255,217,77,0.5)');
  poly(c, [[474, 130], [526, 130], [500, 104]], '#ff4757');
  poly(c, [[488, 140], [392, 108], [392, 168]], 'rgba(255,233,180,0.30)'); // beam
  rect(c, 493, 240, 15, 28, '#3a3a52', 6);
  // flag on the lighthouse (diff 1: colour + shape)
  line(c, 500, 104, 500, 78, '#3a3a52', 3);
  if (d.has(1)) poly(c, [[500, 78], [528, 86], [500, 94]], '#2ee6c8');
  else { rect(c, 500, 78, 26, 15, '#ffb340', 2); star(c, 513, 85, 5, '#7a3c14'); }
  // harbour houses, left
  const houses = [[18, '#ff8fa3'], [78, '#ffd94d'], [138, '#7ac7ff']];
  houses.forEach(([x, col], hi) => {
    rect(c, x, 196, 54, 56, col);
    poly(c, [[x - 5, 198], [x + 27, 168], [x + 59, 198]], '#6e4525');
    windowLit(c, x + 8, 208, 15, 17, !(d.has(5) && hi === 1), '#5a3a22'); // diff 5
    windowLit(c, x + 31, 208, 15, 17, true, '#5a3a22');
    rect(c, x + 20, 230, 15, 22, '#5a3a22', 3);
  });
  rect(c, 0, 250, 220, 14, '#7a5a3a'); // quay
  for (let i = 0; i < 6; i++) rect(c, 12 + i * 36, 264, 8, 26, '#5a3f28');
  // big boat (diff 2: sail patch)
  poly(c, [[238, 330], [330, 330], [312, 356], [254, 356]], '#8a4a2c');
  rect(c, 238, 322, 92, 10, '#6e3a20', 3);
  line(c, 284, 322, 284, 222, '#5a3a22', 4.4);
  poly(c, [[290, 228], [290, 318], [332, 318]], '#fff7e8');
  poly(c, [[278, 240], [278, 318], [240, 318]], '#ffe3c2');
  if (d.has(2)) rect(c, 298, 282, 20, 20, '#ff6b5e', 3);
  poly(c, [[284, 222], [306, 230], [284, 238]], '#2ee6c8');
  ell(c, 284, 364, 58, 8, 'rgba(255,255,255,0.30)');
  // small boat
  poly(c, [[96, 348], [164, 348], [150, 368], [108, 368]], '#2a9d8f');
  line(c, 130, 348, 130, 288, '#5a3a22', 3.6);
  poly(c, [[135, 294], [135, 344], [162, 344]], '#fff7e8');
  poly(c, [[125, 302], [125, 344], [100, 344]], '#ffd9d2');
  // buoys (diff 3: stripes swap)
  for (const [x, y] of [[382, 330], [206, 300]]) {
    poly(c, [[x - 13, y + 14], [x + 13, y + 14], [x + 7, y - 12], [x - 7, y - 12]],
      d.has(3) ? '#ffd94d' : '#ff4757');
    rect(c, x - 10, y - 2, 20, 8, d.has(3) ? '#ff4757' : '#fff7e8');
    circ(c, x, y - 17, 4.6, '#ffd94d');
    ell(c, x, y + 18, 20, 4.6, 'rgba(255,255,255,0.35)');
  }
  // gulls (diff 4: one fewer)
  const gulls = d.has(4) ? [[210, 92], [268, 70]] : [[210, 92], [268, 70], [330, 104]];
  for (const [x, y] of gulls) {
    curve(c, x - 16, y, x - 6, y - 9, x, y, '#ffffff', 3.4);
    curve(c, x, y, x + 6, y - 9, x + 16, y, '#ffffff', 3.4);
    circ(c, x, y + 2, 3.4, '#ffffff');
  }
  // fish crates on the quay (diff 6: one fish fewer)
  rect(c, 168, 222, 48, 28, '#a06a3c', 3);
  line(c, 168, 232, 216, 232, '#7a4f28', 3); line(c, 168, 241, 216, 241, '#7a4f28', 3);
  const fish = d.has(6) ? 2 : 3;
  for (let i = 0; i < fish; i++) {
    const x = 180 + i * 15, y = 218 - (i % 2) * 4;
    ell(c, x, y, 10, 4.6, '#b8d8ea', -0.3);
    poly(c, [[x - 9, y + 2], [x - 16, y - 4], [x - 15, y + 6]], '#8fb8d4');
    circ(c, x + 6, y - 2, 1.6, '#241640');
  }
  // anchor + rope (diff 7: anchor gone)
  if (!d.has(7)) {
    line(c, 44, 286, 44, 330, '#3a3a52', 5);
    circ(c, 44, 282, 7, 'rgba(0,0,0,0)');
    c.strokeStyle = '#3a3a52'; c.lineWidth = 4;
    c.beginPath(); c.arc(44, 280, 7, 0, 7); c.stroke();
    line(c, 30, 298, 58, 298, '#3a3a52', 4.4);
    curve(c, 24, 318, 30, 336, 44, 334, '#3a3a52', 5);
    curve(c, 64, 318, 58, 336, 44, 334, '#3a3a52', 5);
    poly(c, [[18, 312], [30, 320], [20, 326]], '#3a3a52');
    poly(c, [[70, 312], [58, 320], [68, 326]], '#3a3a52');
  }
  // lanterns along the quay
  for (const x of [30, 104, 196]) {
    line(c, x, 252, x, 216, '#3a3a52', 3.4);
    glow(c, x, 210, 26, 'rgba(255,205,100,0.5)');
    circ(c, x, 210, 7, '#ffd94d');
    poly(c, [[x - 9, 204], [x + 9, 204], [x, 194]], '#3a3a52');
  }
}
