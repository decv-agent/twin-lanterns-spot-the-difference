// game.js — pure game state: scenes, finds, timer, score, hints, misses.
import { SCENES, DIFFS_PER_SCENE } from './scenes.js';

export function createGame() {
  return {
    sceneIndex: 0,
    found: new Set(), foundAt: {},
    misses: [], missCount: 0,
    score: 0, streak: 1, bestStreak: 1, hintsLeft: 3, hint: null,
    timeLeft: SCENES[0].seconds, phase: 'playing', // playing | paused | clear | timeup
    cleared: new Set(), totalFound: 0,
    cursor: { x: 280, y: 200, altered: false },
    noDiffs: new Set(), allDiffs: new Set([0, 1, 2, 3, 4, 5, 6, 7]),
    lastTickSecond: -1,
  };
}
export const sceneOf = (g) => SCENES[g.sceneIndex];
export const remaining = (g) => DIFFS_PER_SCENE - g.found.size;

export function startScene(g, index, now) {
  g.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  g.found = new Set(); g.foundAt = {}; g.misses = []; g.missCount = 0;
  g.hintsLeft = 3; g.hint = null; g.streak = 1;
  g.timeLeft = sceneOf(g).seconds; g.phase = 'playing';
  g.cursor = { x: 280, y: 200, altered: false };
  g.lastTickSecond = -1;
  return g;
}

// A mark at picture coords (x,y). Returns 'found' | 'miss' | 'ignored'.
export function markAt(g, x, y, altered, now) {
  if (g.phase !== 'playing') return 'ignored';
  const diffs = sceneOf(g).diffs;
  for (let i = 0; i < diffs.length; i++) {
    if (g.found.has(i)) continue;
    const d = diffs[i];
    const zones = [[d.x, d.y], ...d.alt];
    if (zones.some(([zx, zy]) => Math.hypot(x - zx, y - zy) <= d.r)) {
      g.found.add(i); g.foundAt[i] = now; g.totalFound++;
      g.score += 100 * g.streak + Math.ceil(g.timeLeft / 6);
      g.bestStreak = Math.max(g.bestStreak, g.streak);
      g.streak = Math.min(8, g.streak + 1);
      if (g.hint && g.hint.index === i) g.hint = null;
      if (g.found.size === DIFFS_PER_SCENE) {
        g.phase = 'clear'; g.cleared.add(g.sceneIndex);
        g.score += Math.ceil(g.timeLeft) * 5; // time bonus
      }
      return 'found';
    }
  }
  g.misses.push({ x, y, altered, at: now });
  g.missCount++; g.streak = 1;
  g.timeLeft = Math.max(0, g.timeLeft - 5); // a wrong mark costs 5 seconds
  if (g.timeLeft <= 0) g.phase = 'timeup';
  return 'miss';
}

export function useHint(g, now) {
  if (g.phase !== 'playing' || g.hintsLeft <= 0) return -1;
  const open = sceneOf(g).diffs.map((_, i) => i).filter((i) => !g.found.has(i));
  if (!open.length) return -1;
  const index = open[Math.floor(Math.random() * open.length)];
  g.hintsLeft--; g.score = Math.max(0, g.score - 40);
  g.hint = { index, until: now + 1600 };
  return index;
}

export function tick(g, dtSeconds) {
  if (g.phase !== 'playing') return;
  g.timeLeft = Math.max(0, g.timeLeft - dtSeconds);
  if (g.timeLeft <= 0) g.phase = 'timeup';
}
export function starsFor(g) {
  if (g.phase !== 'clear') return 0;
  if (g.missCount === 0 && g.timeLeft > 45) return 3;
  if (g.missCount <= 2) return 2;
  return 1;
}
export const formatTime = (s) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
