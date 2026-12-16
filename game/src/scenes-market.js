// scenes-market.js — scenes 1-2: The Night Market, The Alpine Cabin.
// Each painter takes (ctx, diffs): diffs is the set of difference indexes the
// ALTERED twin carries; the original is painted with an empty set.
import { sky, rect, circ, ell, poly, line, curve, text, glow, star, stars,
         lantern, tree, cat, windowLit, seeded } from './paint.js';

export function paintMarket(c, d) {
  sky(c, '#1c1445', '#3a2566', '#6b3a6e');
  stars(c, 11, 70, 150);
  // moon (diff 0: crescent -> full)
  glow(c, 492, 52, 58, 'rgba(255,233,180,0.35)');
  circ(c, 492, 52, 25, '#ffeec2');
  if (!d.has(0)) circ(c, 504, 44, 21, '#2a1c56');
  else { circ(c, 484, 46, 4, '#e8d29a'); circ(c, 500, 60, 3, '#e8d29a'); }
  // rooftops
  poly(c, [[0, 168], [70, 118], [150, 168]], '#241640');
  poly(c, [[380, 168], [468, 112], [560, 168]], '#241640');
  rect(c, 0, 160, 560, 240, '#31204f');
  windowLit(c, 52, 128, 20, 24, true); windowLit(c, 96, 138, 18, 22, false);
  windowLit(c, 452, 126, 20, 24, false); windowLit(c, 496, 140, 18, 22, true);
  // string lights, two swags (diff 6: one bulb missing)
  for (const [x1, y1, x2, y2, sag] of [[8, 74, 282, 58, 46], [282, 58, 552, 80, 42]]) {
    curve(c, x1, y1, (x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2, '#17102e', 2.4);
    for (let i = 1; i < 9; i++) {
      const t = i / 9, x = x1 + (x2 - x1) * t;
      const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
      if (d.has(6) && x > 300 && x < 340) continue;
      const cols = ['#ffb340', '#ff6b5e', '#2ee6c8', '#ffd94d'];
      glow(c, x, y + 7, 15, 'rgba(255,200,110,0.35)');
      circ(c, x, y + 7, 4.6, cols[i % 4]);
    }
  }
  // ground + path
  rect(c, 0, 322, 560, 78, '#3d2a5e');
  poly(c, [[238, 400], [322, 400], [300, 322], [262, 322]], '#57407e');
  const rnd = seeded(7);
  for (let i = 0; i < 46; i++) ell(c, rnd() * 560, 330 + rnd() * 64, 7 + rnd() * 9, 3.4, 'rgba(255,255,255,0.07)');
  // left stall
  rect(c, 34, 214, 196, 112, '#5a3a52');
  rect(c, 34, 214, 196, 14, '#7a4a3a');
  for (let i = 0; i < 7; i++) poly(c, [[26 + i * 30, 214], [56 + i * 30, 214], [48 + i * 30, 178], [34 + i * 30, 178]],
    i % 2 ? '#ffe9bd' : '#ff6b5e');
  rect(c, 26, 210, 212, 8, '#7a3c14');
  rect(c, 52, 238, 160, 40, '#2a1c40', 4);
  text(c, d.has(2) ? 'NOODLEZ' : 'NOODLES', 132, 259, 27, '#ffd94d'); // diff 2
  for (let i = 0; i < 5; i++) { // jars on the counter
    rect(c, 56 + i * 34, 292, 22, 30, ['#2ee6c8', '#ffb340', '#ff8fa3', '#9be15d', '#7ac7ff'][i], 5);
    rect(c, 59 + i * 34, 286, 16, 8, '#7a3c14', 2);
  }
  lantern(c, 52, 196, 15, '#ff6b5e');
  lantern(c, 150, 118, 19, d.has(1) ? '#2ee6c8' : '#ff4757'); // diff 1, hero lantern
  line(c, 150, 60, 150, 94, '#17102e', 2.4);
  lantern(c, 214, 196, 15, '#ffb340');
  // right stall (diff 4: awning turns violet)
  rect(c, 336, 214, 196, 112, '#3a4a6e');
  rect(c, 336, 214, 196, 14, '#7a4a3a');
  for (let i = 0; i < 7; i++) poly(c, [[328 + i * 30, 214], [358 + i * 30, 214], [350 + i * 30, 178], [336 + i * 30, 178]],
    i % 2 ? '#ffe9bd' : (d.has(4) ? '#9b5de5' : '#2a9d8f'));
  rect(c, 328, 210, 212, 8, '#7a3c14');
  rect(c, 356, 238, 156, 40, '#2a1c40', 4);
  text(c, 'SPICES', 434, 259, 27, '#2ee6c8');
  for (let i = 0; i < 6; i++) { // spice mounds
    poly(c, [[362 + i * 26, 322], [386 + i * 26, 322], [374 + i * 26, 296]],
      ['#ff6b5e', '#ffb340', '#9be15d', '#ff8fa3', '#ffd94d', '#c77dff'][i]);
    rect(c, 360 + i * 26, 320, 28, 7, '#7a3c14', 2);
  }
  lantern(c, 352, 196, 15, '#ffd94d');
  lantern(c, 516, 196, 15, '#ff8fa3');
  // centre pole + bunting
  rect(c, 276, 150, 8, 176, '#5a3a22');
  lantern(c, 280, 140, 17, '#ffb340');
  for (let i = 0; i < 5; i++) poly(c, [[238 + i * 22, 168 + Math.abs(i - 2) * -4], [258 + i * 22, 168 + Math.abs(i - 2) * -4], [248 + i * 22, 188]],
    ['#ff6b5e', '#ffd94d', '#2ee6c8', '#ff8fa3', '#7ac7ff'][i]);
  // parasol over crates (diff 7: colour)
  line(c, 66, 262, 66, 330, '#5a3a22', 4);
  poly(c, [[14, 268], [118, 268], [92, 238], [66, 230], [40, 238]], d.has(7) ? '#ff8fa3' : '#ffd94d');
  poly(c, [[40, 238], [66, 230], [66, 268], [44, 268]], 'rgba(255,255,255,0.35)');
  rect(c, 30, 330, 34, 30, '#8a5a34', 3); rect(c, 68, 338, 30, 24, '#a06a3c', 3);
  line(c, 30, 345, 64, 345, '#6e4525', 3);
  // stacked bowls (diff 5: one fewer)
  const bowls = d.has(5) ? 3 : 4;
  for (let i = 0; i < bowls; i++) {
    ell(c, 238, 352 - i * 13, 24, 9, ['#2ee6c8', '#ffb340', '#ff6b5e', '#7ac7ff'][i]);
    ell(c, 238, 349 - i * 13, 24, 8, 'rgba(255,255,255,0.35)');
  }
  rect(c, 206, 356, 64, 8, '#5a3a22');
  // cat on a rug (diff 3: gone)
  ell(c, 452, 372, 52, 13, '#9b5de5'); ell(c, 452, 372, 38, 9, '#c77dff');
  if (!d.has(3)) cat(c, 452, 368, 62, '#2b2140', '#ffb340');
  // foreground lanterns
  lantern(c, 24, 352, 13, '#ff4757'); lantern(c, 538, 352, 13, '#2ee6c8');
}

export function paintCabin(c, d) {
  sky(c, '#7ac7ff', '#cdeffd', '#ffe9d2');
  glow(c, 84, 62, 66, 'rgba(255,220,140,0.65)');
  circ(c, 84, 62, d.has(0) ? 34 : 26, '#ffd94d'); // diff 0: sun grows
  // mountains
  poly(c, [[-20, 238], [130, 84], [280, 238]], '#8fa8c8');
  poly(c, [[96, 118], [130, 84], [166, 120], [146, 108], [130, 122], [114, 106]], '#ffffff');
  poly(c, [[300, 238], [448, 66], [580, 238]], '#7d97bd');
  poly(c, [[410, 104], [448, 66], [488, 106], [466, 92], [448, 108], [430, 90]], '#ffffff');
  poly(c, [[150, 238], [282, 128], [410, 238]], '#a8bed8');
  // snow field
  rect(c, 0, 232, 560, 168, '#f4f9ff');
  ell(c, 120, 262, 190, 30, '#e3eefc'); ell(c, 470, 276, 180, 34, '#e9f2fd');
  const rnd = seeded(23);
  for (let i = 0; i < 60; i++) circ(c, rnd() * 560, 240 + rnd() * 150, 1.6 + rnd() * 2, 'rgba(160,190,230,0.5)');
  // pines (diff 4: star on the tall pine)
  tree(c, 44, 300, 150, '#1f6e52', '#2a9d74');
  tree(c, 104, 316, 116, '#1f6e52', '#2a9d74');
  tree(c, 516, 306, 142, '#1f6e52', '#2a9d74');
  tree(c, 466, 322, 104, '#257a5c', '#35b184');
  if (d.has(4)) star(c, 44, 146, 13, '#ffd94d');
  else circ(c, 44, 150, 5, '#cfe8dc');
  for (const [x, y] of [[38, 210], [56, 236], [44, 262], [510, 220], [524, 250]])
    circ(c, x, y, 4.5, '#ff6b5e');
  // cabin
  rect(c, 196, 218, 176, 108, '#8a5a34');
  for (let i = 0; i < 6; i++) line(c, 196, 236 + i * 16, 372, 236 + i * 16, 'rgba(70,40,18,0.45)', 3);
  poly(c, [[178, 222], [284, 146], [390, 222]], '#6e4525');
  poly(c, [[178, 222], [284, 146], [390, 222], [368, 222], [284, 162], [200, 222]], '#ffffff');
  rect(c, 330, 152, 24, 44, '#9c6644'); rect(c, 326, 146, 32, 10, '#7a4a3a', 2);
  // chimney smoke (diff 1: one puff fewer)
  const puffs = d.has(1) ? 2 : 3;
  [[342, 128, 11], [354, 104, 15], [372, 76, 19]].slice(0, puffs)
    .forEach(([x, y, r]) => circ(c, x, y, r, 'rgba(255,255,255,0.85)'));
  // door + wreath, windows (diff 2: right window dark)
  rect(c, 262, 256, 44, 70, '#5a3a22', 4);
  circ(c, 284, 282, 13, '#1f6e52'); circ(c, 284, 282, 8, '#5a3a22');
  circ(c, 284, 270, 3.4, '#ff6b5e'); circ(c, 296, 284, 3.4, '#ffd94d'); circ(c, 272, 284, 3.4, '#ff6b5e');
  circ(c, 298, 292, 3.6, '#ffd94d');
  windowLit(c, 212, 246, 34, 36, true, '#5a3a22');
  windowLit(c, 322, 246, 34, 36, !d.has(2), '#5a3a22');
  rect(c, 206, 300, 46, 12, '#6e4525', 3); rect(c, 316, 300, 46, 12, '#6e4525', 3);
  // wood pile + axe stump
  for (let i = 0; i < 6; i++) {
    const x = 168 + (i % 3) * 17, y = 318 - Math.floor(i / 3) * 15;
    circ(c, x, y, 8, '#c89b6a'); circ(c, x, y, 4.5, '#a97c4c');
  }
  // snowman (diff 3: scarf colour)
  ell(c, 448, 348, 40, 10, 'rgba(160,190,230,0.45)');
  circ(c, 448, 330, 27, '#ffffff'); circ(c, 448, 288, 20, '#ffffff'); circ(c, 448, 256, 15, '#ffffff');
  circ(c, 443, 253, 2.2, '#241640'); circ(c, 453, 253, 2.2, '#241640');
  poly(c, [[448, 258], [466, 262], [448, 264]], '#ff8a2a');
  rect(c, 430, 234, 36, 7, '#3a2566', 3); rect(c, 437, 212, 22, 24, '#3a2566', 3);
  rect(c, 437, 228, 22, 7, '#ff6b5e');
  const scarf = d.has(3) ? '#2ee6c8' : '#ff4757';
  rect(c, 432, 268, 32, 9, scarf, 4); rect(c, 456, 274, 10, 26, scarf, 4);
  circ(c, 448, 292, 3, '#241640'); circ(c, 448, 306, 3, '#241640');
  line(c, 430, 288, 402, 268, '#7a4a3a', 4); line(c, 466, 288, 492, 272, '#7a4a3a', 4);
  // sled (diff 5: colour) + skis
  const sled = d.has(5) ? '#9b5de5' : '#ff6b5e';
  curve(c, 96, 366, 150, 356, 196, 362, '#8a5a34', 5);
  rect(c, 104, 340, 76, 10, sled, 4);
  for (let i = 0; i < 4; i++) rect(c, 110 + i * 18, 330, 8, 12, sled, 2);
  line(c, 180, 340, 214, 322, '#8a5a34', 3.4);
  line(c, 392, 330, 404, 262, '#2a9d8f', 5); line(c, 404, 330, 416, 262, '#ff8a2a', 5);
  // rabbit (diff 6: gone) + footprints
  if (!d.has(6)) {
    ell(c, 128, 300, 17, 12, '#ffffff'); circ(c, 144, 290, 9.5, '#ffffff');
    ell(c, 140, 270, 4, 13, '#ffffff', -0.18); ell(c, 150, 270, 4, 13, '#ffffff', 0.18);
    ell(c, 140, 272, 2, 8, '#ffb3c2', -0.18); ell(c, 150, 272, 2, 8, '#ffb3c2', 0.18);
    circ(c, 147, 289, 1.8, '#241640'); circ(c, 153, 292, 2, '#ff8fa3');
  }
  for (let i = 0; i < 5; i++) ell(c, 250 + i * 26, 362 + (i % 2) * 9, 7, 3.6, 'rgba(150,180,225,0.65)', 0.3);
  // icicles (diff 7: longer row)
  const icicles = d.has(7) ? 9 : 6;
  for (let i = 0; i < icicles; i++) {
    const x = 196 + i * 21;
    poly(c, [[x, 222], [x + 8, 222], [x + 4, 222 + 14 + (i % 3) * 6]], 'rgba(190,230,255,0.9)');
  }
  // falling snow
  const snow = seeded(41);
  for (let i = 0; i < 70; i++) circ(c, snow() * 560, snow() * 400, 1.4 + snow() * 2.2, 'rgba(255,255,255,0.85)');
}
