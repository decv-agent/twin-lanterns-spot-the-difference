// main.js — boot, input (mouse + keyboard), the frame loop, screenshot poses.
import { SCENES } from './scenes.js';
import { createGame, startScene, markAt, useHint, tick, sceneOf, remaining } from './game.js';
import { drawPanel, PIC_W, PIC_H } from './render.js';
import { buildTabs, syncHud, toast } from './hud.js';
import { sfx } from './audio.js';

const g = createGame();
const canvasA = document.getElementById('canvas-a');
const canvasB = document.getElementById('canvas-b');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
let lastFrame = performance.now();

function goScene(index, announce = true) {
  startScene(g, index, performance.now());
  if (announce) toast(`${sceneOf(g).name} — ${sceneOf(g).blurb} Find 8 differences!`, 2400);
  syncHud(g);
}
function afterMark(result, x, y, altered) {
  if (result === 'found') {
    sfx.found(g.streak);
    const left = remaining(g);
    if (g.phase === 'clear') { sfx.clear(); toast('Scene clear — every difference found!'); }
    else toast(left === 1 ? 'Found! One last difference hides…' : `Found! ${left} still hiding`, 1400);
  } else if (result === 'miss') {
    sfx.miss();
    toast(g.phase === 'timeup' ? 'Out of time!' : 'Not a difference — minus 5 seconds', 1500);
    const panel = altered ? canvasB.parentElement : canvasA.parentElement;
    panel.classList.remove('shake'); void panel.offsetWidth; panel.classList.add('shake');
  }
  syncHud(g);
}
function mark(x, y, altered) { afterMark(markAt(g, x, y, altered, performance.now()), x, y, altered); }

function pictureCoords(event, canvas) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - r.left) / r.width) * PIC_W,
    y: ((event.clientY - r.top) / r.height) * PIC_H,
  };
}
for (const [canvas, altered] of [[canvasA, false], [canvasB, true]]) {
  canvas.addEventListener('pointermove', (e) => {
    const p = pictureCoords(e, canvas);
    g.cursor = { x: p.x, y: p.y, altered };
    syncHud(g);
  });
  canvas.addEventListener('pointerdown', (e) => {
    const p = pictureCoords(e, canvas);
    g.cursor = { x: p.x, y: p.y, altered };
    mark(p.x, p.y, altered);
  });
}

function doHint() {
  const index = useHint(g, performance.now());
  if (index >= 0) { sfx.hint(); toast('Hint: watch the teal ring…', 1500); }
  else toast(g.hintsLeft <= 0 ? 'No hints left this scene' : 'Nothing left to hint', 1400);
  syncHud(g);
}
function togglePause() {
  if (g.phase === 'playing') g.phase = 'paused';
  else if (g.phase === 'paused') g.phase = 'playing';
  syncHud(g);
}
document.getElementById('btn-hint').addEventListener('click', doHint);
document.getElementById('btn-pause').addEventListener('click', togglePause);
document.getElementById('btn-restart').addEventListener('click', () => goScene(g.sceneIndex));
document.getElementById('btn-next').addEventListener('click', () => goScene(g.sceneIndex + 1));
document.getElementById('btn-overlay').addEventListener('click', () => goScene(g.sceneIndex + 1));
buildTabs((i) => goScene(i));

window.addEventListener('keydown', (e) => {
  const step = e.shiftKey ? 26 : 11;
  const move = (dx, dy) => {
    g.cursor.x = Math.max(8, Math.min(PIC_W - 8, g.cursor.x + dx));
    g.cursor.y = Math.max(8, Math.min(PIC_H - 8, g.cursor.y + dy));
    e.preventDefault(); syncHud(g);
  };
  switch (e.key) {
    case 'ArrowLeft': case 'a': move(-step, 0); break;
    case 'ArrowRight': case 'd': move(step, 0); break;
    case 'ArrowUp': case 'w': move(0, -step); break;
    case 'ArrowDown': case 's': move(0, step); break;
    case 'Tab': g.cursor.altered = !g.cursor.altered; e.preventDefault(); syncHud(g); break;
    case 'Enter': case ' ': mark(g.cursor.x, g.cursor.y, g.cursor.altered); e.preventDefault(); break;
    case 'h': case 'H': doHint(); break;
    case 'p': case 'P': togglePause(); break;
    case 'r': case 'R': goScene(g.sceneIndex); break;
    case 'n': case 'N': goScene(g.sceneIndex + 1); break;
    default:
      if (/^[1-6]$/.test(e.key)) goScene(Number(e.key) - 1);
  }
});

// Screenshot poses (?shot=1..4): real mid-game states, timer frozen, so the
// cover always shows markers found, several unfound and the remain counter.
function pose(sceneIndex, found, timeLeft, score, streak, cleared, cursor) {
  startScene(g, sceneIndex, performance.now());
  const now = performance.now();
  found.forEach((i) => { g.found.add(i); g.foundAt[i] = now - 900; });
  g.timeLeft = timeLeft; g.score = score; g.streak = streak;
  g.cleared = new Set(cleared); g.cursor = cursor; g.totalFound = found.length;
}
if (shot === '1') pose(0, [0, 1, 3], 97, 1240, 4, [], { x: 434, y: 196, altered: true });
else if (shot === '2') pose(2, [0, 1, 5], 74, 2980, 3, [0, 1], { x: 280, y: 262, altered: false });
else if (shot === '3') pose(4, [0, 2, 4, 6], 63, 5410, 5, [0, 1, 2, 3], { x: 384, y: 282, altered: true });
else if (shot === '4') {
  pose(5, [0, 2, 4, 5, 7], 48, 7860, 6, [0, 1, 2, 3, 4], { x: 292, y: 332, altered: false });
  g.hint = { index: 1, until: performance.now() + 60_000 };
} else {
  toast('The Night Market — find the 8 differences between the twins!', 2600);
}
syncHud(g);

function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!shot) {
    tick(g, dt);
    const whole = Math.ceil(g.timeLeft);
    if (g.phase === 'playing' && whole <= 10 && whole !== g.lastTickSecond) {
      g.lastTickSecond = whole; sfx.tick();
    }
    if (g.phase === 'timeup' && !frame.announced) { frame.announced = true; syncHud(g); }
    if (g.phase === 'playing') frame.announced = false;
    syncHud(g);
  }
  drawPanel(canvasA, sceneOf(g), false, g, now);
  drawPanel(canvasB, sceneOf(g), true, g, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
