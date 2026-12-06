// LOWTIDE — sound. Tiny synthesized WebAudio bleeps, no audio files.
// The context is created on the first user gesture (browsers demand it);
// every call before that is a silent no-op, so screenshots stay quiet.

var audioCtx = null;

function ensureAudio() {
  if (audioCtx) return;
  try {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  } catch (e) { audioCtx = null; }
}

function tone(freq, dur, type, gain, when) {
  if (!audioCtx) return;
  try {
    var t0 = audioCtx.currentTime + (when || 0);
    var osc = audioCtx.createOscillator();
    var g = audioCtx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.12, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(audioCtx.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  } catch (e) { /* sound is garnish; never break the game */ }
}

function blipSoft() { tone(520, 0.12, 'sine', 0.07); }
function blipPickup() { tone(660, 0.1, 'triangle', 0.12); tone(880, 0.14, 'triangle', 0.1, 0.08); }
function blipDoor() { tone(180, 0.25, 'sawtooth', 0.05); tone(140, 0.3, 'sawtooth', 0.05, 0.12); }
function blipBell() {
  tone(1180, 0.9, 'sine', 0.14);
  tone(784, 1.1, 'sine', 0.1, 0.05);
  tone(1568, 0.6, 'sine', 0.05, 0.05);
}
function blipWin() {
  var notes = [523, 659, 784, 1046];
  for (var i = 0; i < notes.length; i++) tone(notes[i], 0.35, 'triangle', 0.11, i * 0.14);
}
