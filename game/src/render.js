// render.js — paints a twin picture plus its markers, ring cursor and effects.
// Picture space is 560x400; canvases are 1120x800, so everything scales by 2.
import { circ, line, star } from './paint.js';

export const PIC_W = 560, PIC_H = 400;

export function drawPanel(canvas, scene, altered, state, now) {
  const c = canvas.getContext('2d');
  c.setTransform(2, 0, 0, 2, 0, 0);
  c.clearRect(0, 0, PIC_W, PIC_H);
  scene.paint(c, altered ? state.allDiffs : state.noDiffs);

  // found markers: gold ring + numbered badge, on BOTH twins
  scene.diffs.forEach((diff, i) => {
    if (!state.found.has(i)) return;
    const born = state.foundAt[i] || 0;
    const pop = Math.min(1, (now - born) / 260);
    const r = (diff.r * 0.82) * (0.6 + 0.4 * pop) + Math.sin(now / 420 + i) * 1.2;
    c.strokeStyle = 'rgba(20,12,44,0.85)'; c.lineWidth = 7;
    c.beginPath(); c.arc(diff.x, diff.y, r, 0, 7); c.stroke();
    c.strokeStyle = '#ffb340'; c.lineWidth = 4.4;
    c.beginPath(); c.arc(diff.x, diff.y, r, 0, 7); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(diff.x, diff.y, r - 3.4, 0, 7); c.stroke();
    const bx = diff.x + r * 0.72, by = diff.y - r * 0.72;
    circ(c, bx, by, 12.5, '#2ee6c8');
    c.strokeStyle = '#140c2c'; c.lineWidth = 2.4;
    c.beginPath(); c.arc(bx, by, 12.5, 0, 7); c.stroke();
    c.fillStyle = '#140c2c'; c.font = 'bold 14px "Trebuchet MS", Verdana, sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(String(i + 1), bx, by + 0.5);
    // sparkle burst right after a find
    if (now - born < 650) {
      const t = (now - born) / 650;
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * 6.283 + i;
        star(c, diff.x + Math.cos(a) * (14 + t * 34), diff.y + Math.sin(a) * (14 + t * 34),
             6 * (1 - t) + 1.5, 'rgba(255,217,77,0.95)');
      }
    }
  });

  // hint pulse: a shrinking ring over one unfound difference
  if (state.hint && now < state.hint.until) {
    const diff = scene.diffs[state.hint.index];
    const t = 1 - (state.hint.until - now) / 1600;
    const r = 74 - t * 34 + Math.sin(now / 90) * 3;
    c.strokeStyle = 'rgba(46,230,200,0.95)'; c.lineWidth = 4;
    c.setLineDash([10, 7]); c.lineDashOffset = -now / 24;
    c.beginPath(); c.arc(diff.x, diff.y, r, 0, 7); c.stroke();
    c.setLineDash([]);
    star(c, diff.x, diff.y - r - 12, 9, '#2ee6c8');
  }

  // wrong-mark X flashes
  for (const miss of state.misses) {
    if (miss.altered !== altered) continue;
    const age = now - miss.at;
    if (age > 700) continue;
    const s = 13, alpha = 1 - age / 700;
    c.globalAlpha = alpha;
    line(c, miss.x - s, miss.y - s, miss.x + s, miss.y + s, '#ff4757', 6);
    line(c, miss.x + s, miss.y - s, miss.x - s, miss.y + s, '#ff4757', 6);
    c.globalAlpha = 1;
  }

  // keyboard / hover ring cursor on the active panel
  if (state.cursor.altered === altered && state.phase === 'playing') {
    const { x, y } = state.cursor;
    const r = 21 + Math.sin(now / 240) * 2;
    c.strokeStyle = 'rgba(20,12,44,0.8)'; c.lineWidth = 6;
    c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
    c.strokeStyle = '#ffffff'; c.lineWidth = 3.2;
    c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
    circ(c, x, y, 2.6, '#ffffff');
    for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]])
      line(c, x + dx * (r + 2), y + dy * (r + 2), x + dx * (r + 9), y + dy * (r + 9), '#ffffff', 3);
  }

  if (state.phase === 'paused') {
    c.fillStyle = 'rgba(16,9,36,0.72)'; c.fillRect(0, 0, PIC_W, PIC_H);
    c.fillStyle = '#ffe9bd'; c.font = 'bold 40px "Trebuchet MS", Verdana, sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('PAUSED', PIC_W / 2, PIC_H / 2 - 14);
    c.font = 'bold 16px "Trebuchet MS", Verdana, sans-serif'; c.fillStyle = '#cdbfa5';
    c.fillText('press P to keep hunting', PIC_W / 2, PIC_H / 2 + 24);
  }
}
