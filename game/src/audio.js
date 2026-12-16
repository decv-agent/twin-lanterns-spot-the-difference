// audio.js — tiny WebAudio chimes, no files, created on first user gesture.
let ctx = null;
function ensure() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  const ac = ensure(); if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, ac.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  o.connect(g).connect(ac.destination);
  o.start(ac.currentTime + at); o.stop(ac.currentTime + at + dur + 0.02);
}
export const sfx = {
  found(streak = 1) { const base = 660 + Math.min(streak, 6) * 60; tone(base, 0, 0.16); tone(base * 1.5, 0.07, 0.22); },
  miss() { tone(180, 0, 0.2, 'triangle', 0.1); tone(140, 0.08, 0.24, 'triangle', 0.08); },
  hint() { tone(990, 0, 0.14, 'sine', 0.07); tone(1320, 0.1, 0.18, 'sine', 0.06); },
  clear() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.3)); },
  tick() { tone(1200, 0, 0.05, 'square', 0.03); },
};
