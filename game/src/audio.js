// THE CLOCKMAKER'S LAST CUCKOO — procedural WebAudio.
// No audio files: every tick, chime and purr is synthesized with a few
// oscillators, so the game loads nothing over the network. Audio starts
// on the player's first click, as browsers require.

var audioCtx = null;

function ensureAudio() {
  if (audioCtx) return;
  try {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  } catch (e) { audioCtx = null; }
}

// One short tone: frequency, seconds from now, length, volume, wave shape.
function tone(freq, when, len, vol, shape) {
  if (!audioCtx) return;
  var osc = audioCtx.createOscillator();
  var gain = audioCtx.createGain();
  osc.type = shape || 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, audioCtx.currentTime + when);
  gain.gain.linearRampToValueAtTime(vol, audioCtx.currentTime + when + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + when + len);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(audioCtx.currentTime + when);
  osc.stop(audioCtx.currentTime + when + len + 0.05);
}

// Named sounds, one per story beat.
function chimeSound(kind) {
  ensureAudio();
  if (!audioCtx) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  if (kind === 'tick') { tone(1200, 0, 0.05, 0.08, 'square'); }
  else if (kind === 'select') { tone(660, 0, 0.08, 0.1, 'triangle'); tone(880, 0.06, 0.1, 0.08, 'triangle'); }
  else if (kind === 'take') { tone(523, 0, 0.12, 0.12, 'triangle'); tone(784, 0.08, 0.16, 0.12, 'triangle'); }
  else if (kind === 'oil') { tone(300, 0, 0.3, 0.06, 'sine'); tone(240, 0.12, 0.3, 0.06, 'sine'); }
  else if (kind === 'fit') { tone(392, 0, 0.1, 0.12, 'triangle'); tone(523, 0.09, 0.14, 0.12, 'triangle'); tone(659, 0.18, 0.2, 0.12, 'triangle'); }
  else if (kind === 'wind') { for (var i = 0; i < 6; i++) tone(900 + i * 60, i * 0.07, 0.06, 0.09, 'square'); }
  else if (kind === 'chime') { tone(1046, 0, 0.5, 0.12, 'sine'); tone(1318, 0.12, 0.5, 0.1, 'sine'); tone(1568, 0.24, 0.7, 0.1, 'sine'); }
  else if (kind === 'purr') { tone(90, 0, 0.4, 0.12, 'sawtooth'); tone(110, 0.15, 0.4, 0.1, 'sawtooth'); }
  else if (kind === 'step') { tone(220, 0, 0.08, 0.08, 'triangle'); tone(220, 0.12, 0.08, 0.08, 'triangle'); }
  else if (kind === 'midnight') {
    // Twelve deep bell strokes, one a second, over a low hum.
    for (var s = 0; s < 12; s++) {
      tone(196, s * 0.9, 0.8, 0.16, 'sine');
      tone(294, s * 0.9, 0.7, 0.08, 'sine');
    }
    tone(98, 0, 11, 0.05, 'sine');
  }
}
