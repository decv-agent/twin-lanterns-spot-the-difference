// hud.js — every DOM readout: remaining counter, chips, tabs, toast, overlay.
import { SCENES, DIFFS_PER_SCENE } from './scenes.js';
import { sceneOf, remaining, starsFor, formatTime } from './game.js';

const $ = (id) => document.getElementById(id);
let toastTimer = 0;

export function buildTabs(onPick) {
  const nav = $('scene-tabs');
  nav.innerHTML = '';
  SCENES.forEach((scene, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'scene-tab'; b.dataset.index = i;
    b.innerHTML = `<span class="dot" style="background:${scene.dot}"></span>${i + 1}. ${scene.name.replace('The ', '')}`;
    b.addEventListener('click', () => onPick(i));
    nav.appendChild(b);
  });
}
export function toast(message, ms = 1900) {
  const el = $('toast');
  el.textContent = message; el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, ms);
}
export function syncHud(g) {
  const scene = sceneOf(g), left = remaining(g);
  $('scene-kicker').textContent =
    `SCENE ${g.sceneIndex + 1} OF ${SCENES.length} · ${scene.level} · ${g.cleared.size} CLEARED`;
  $('scene-name').textContent = scene.name;
  $('remain-num').textContent = left;
  $('remain-label').innerHTML = left === 1 ? 'DIFFERENCE<br>REMAINS' : 'DIFFERENCES<br>REMAIN';
  $('vs-count').textContent = left === 0 ? 'all found!' : `${left} to find`;
  $('found-num').textContent = `${g.found.size} / ${DIFFS_PER_SCENE}`;
  $('found-dots').innerHTML = scene.diffs
    .map((_, i) => `<i class="${g.found.has(i) ? 'on' : ''}"></i>`).join('');
  $('timer-num').textContent = formatTime(g.timeLeft);
  $('timer-fill').style.width = `${(g.timeLeft / scene.seconds) * 100}%`;
  $('timer-chip').style.borderColor = g.timeLeft <= 20 && g.phase === 'playing' ? '#ff4757' : '';
  $('score-num').textContent = g.score.toLocaleString('en-US');
  $('streak-num').textContent = `×${g.streak}`;
  $('lives-num').textContent = '♥'.repeat(Math.max(0, 3 - Math.min(3, g.missCount))) +
    '♡'.repeat(Math.min(3, g.missCount));
  $('hint-num').textContent = `(${g.hintsLeft})`;
  $('btn-pause').firstChild.textContent = g.phase === 'paused' ? 'Resume ' : 'Pause ';
  document.querySelectorAll('.scene-tab').forEach((tab, i) => {
    tab.classList.toggle('current', i === g.sceneIndex);
    tab.classList.toggle('cleared', g.cleared.has(i));
  });
  $('panel-a').classList.toggle('active', !g.cursor.altered);
  $('panel-b').classList.toggle('active', g.cursor.altered);

  const overlay = $('overlay');
  if (g.phase === 'clear' || g.phase === 'timeup') {
    const clear = g.phase === 'clear';
    $('overlay-kicker').textContent = clear ? 'SCENE CLEAR' : 'TIME UP';
    $('overlay-title').textContent = clear ? 'Every difference found!' : `${left} still hiding…`;
    $('overlay-body').innerHTML = clear
      ? `${scene.name} solved with ${formatTime(g.timeLeft)} to spare · ${g.missCount} wrong mark${g.missCount === 1 ? '' : 's'}<br>Score ${g.score.toLocaleString('en-US')} · ${g.cleared.size} of ${SCENES.length} scenes cleared`
      : `The twins keep their secrets — for now.<br>Score ${g.score.toLocaleString('en-US')} · retry the scene or move on`;
    $('overlay-stars').textContent = clear ? '★'.repeat(starsFor(g)) + '☆'.repeat(3 - starsFor(g)) : '☆☆☆';
    $('btn-overlay').textContent = g.sceneIndex === SCENES.length - 1
      ? 'Back to scene 1 →' : 'Next scene →';
    overlay.hidden = false;
  } else overlay.hidden = true;
}
