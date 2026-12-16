// paint.js — tiny canvas vocabulary every scene is drawn with.
// Coordinates live in a 560x400 picture; render.js scales them to the canvas.

export function seeded(seed) { // deterministic scatter, identical on both twins
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function sky(c, top, mid, bot) {
  const g = c.createLinearGradient(0, 0, 0, 400);
  g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, bot);
  c.fillStyle = g; c.fillRect(0, 0, 560, 400);
}
export function rect(c, x, y, w, h, col, r = 0) {
  c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}
export function circ(c, x, y, r, col) {
  c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
}
export function ell(c, x, y, rx, ry, col, rot = 0) {
  c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill();
}
export function poly(c, pts, col) {
  c.fillStyle = col; c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath(); c.fill();
}
export function line(c, x1, y1, x2, y2, col, w = 3) {
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
export function curve(c, x1, y1, cx, cy, x2, y2, col, w = 3) {
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(cx, cy, x2, y2); c.stroke();
}
export function text(c, str, x, y, size, col, align = 'center', weight = 'bold') {
  c.fillStyle = col; c.font = `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(str, x, y);
}
export function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
}
export function star(c, x, y, r, col) {
  poly(c, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28],
           [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]], col);
}
export function stars(c, seed, n, ymax = 170, col = 'rgba(255,246,220,0.9)') {
  const rnd = seeded(seed);
  for (let i = 0; i < n; i++) {
    const x = rnd() * 560, y = rnd() * ymax, r = 1 + rnd() * 2.2;
    if (rnd() > 0.82) star(c, x, y, r + 2.4, col); else circ(c, x, y, r, col);
  }
}
export function lantern(c, x, y, r, col, rib = 'rgba(90,20,10,0.35)') {
  glow(c, x, y, r * 2.5, 'rgba(255,190,90,0.30)');
  ell(c, x, y, r, r * 1.18, col);
  c.strokeStyle = rib; c.lineWidth = 1.6;
  for (const k of [-0.62, -0.3, 0, 0.3, 0.62]) {
    c.beginPath(); c.ellipse(x, y, Math.abs(r * k) + 0.1, r * 1.18, 0, 0, 7); c.stroke();
  }
  rect(c, x - r * 0.42, y - r * 1.32, r * 0.84, r * 0.3, '#7a3c14', 2);
  rect(c, x - r * 0.42, y + r * 1.05, r * 0.84, r * 0.3, '#7a3c14', 2);
  line(c, x, y + r * 1.35, x, y + r * 1.9, '#ffb340', 2.4);
  circ(c, x, y + r * 2.0, r * 0.18, '#ffb340');
}
export function tree(c, x, y, s, dark, light) { // pine, base at (x,y), height ~s
  rect(c, x - s * 0.045, y - s * 0.16, s * 0.09, s * 0.16, '#5a3a22');
  for (let i = 0; i < 3; i++) {
    const w = s * (0.52 - i * 0.13), top = y - s * (0.42 + i * 0.27);
    poly(c, [[x - w / 2, top + s * 0.34], [x + w / 2, top + s * 0.34], [x, top]], i % 2 ? light : dark);
  }
}
export function cat(c, x, y, s, fur, bow = null) { // sitting cat, base at (x,y)
  curve(c, x + s * 0.32, y - s * 0.06, x + s * 0.78, y - s * 0.1, x + s * 0.72, y - s * 0.52, fur, s * 0.13);
  ell(c, x, y - s * 0.3, s * 0.34, s * 0.32, fur);
  circ(c, x, y - s * 0.72, s * 0.27, fur);
  poly(c, [[x - s * 0.24, y - s * 0.88], [x - s * 0.2, y - s * 1.14], [x - s * 0.02, y - s * 0.94]], fur);
  poly(c, [[x + s * 0.24, y - s * 0.88], [x + s * 0.2, y - s * 1.14], [x + s * 0.02, y - s * 0.94]], fur);
  circ(c, x - s * 0.1, y - s * 0.74, s * 0.035, '#241640');
  circ(c, x + s * 0.1, y - s * 0.74, s * 0.035, '#241640');
  poly(c, [[x - s * 0.04, y - s * 0.65], [x + s * 0.04, y - s * 0.65], [x, y - s * 0.6]], '#ff8fa3');
  if (bow) {
    poly(c, [[x, y - s * 0.5], [x - s * 0.2, y - s * 0.62], [x - s * 0.2, y - s * 0.38]], bow);
    poly(c, [[x, y - s * 0.5], [x + s * 0.2, y - s * 0.62], [x + s * 0.2, y - s * 0.38]], bow);
    circ(c, x, y - s * 0.5, s * 0.06, bow);
  }
}
export function flower(c, x, y, r, petal, heart = '#ffd94d') {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ell(c, x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.72, r * 0.45, petal, a);
  }
  circ(c, x, y, r * 0.55, heart);
}
export function leaf(c, x, y, len, ang, col) {
  c.save(); c.translate(x, y); c.rotate(ang);
  poly(c, [[0, 0], [len * 0.5, -len * 0.22], [len, 0], [len * 0.5, len * 0.22]], col);
  line(c, 0, 0, len * 0.92, 0, 'rgba(0,0,0,0.22)', 1.6);
  c.restore();
}
export function windowLit(c, x, y, w, h, lit, frame = '#3a2566') {
  rect(c, x - 3, y - 3, w + 6, h + 6, frame, 3);
  rect(c, x, y, w, h, lit ? '#ffd97a' : '#2c3e63', 2);
  if (lit) glow(c, x + w / 2, y + h / 2, w * 1.5, 'rgba(255,205,100,0.35)');
  line(c, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(c, x, y + h / 2, x + w, y + h / 2, frame, 3);
}
