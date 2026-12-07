// audio.js — tiny synthesized WebAudio bleeps and chimes, no audio files.
// One job: give every click a sound without loading anything.
(function (global) {
  'use strict';

  var ctx = null;

  function ac() {
    if (!ctx) {
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      } catch (e) { ctx = null; }
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type, vol, when) {
    var c = ac();
    if (!c) return;
    try {
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      var t = c.currentTime + (when || 0);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(c.destination);
      o.start(t); o.stop(t + dur + 0.05);
    } catch (e) { /* sound is garnish, never fatal */ }
  }

  var AUDIO = {
    blip: function () { tone(520, 0.09, 'sine', 0.06); },
    tick: function () { tone(880, 0.05, 'square', 0.04); tone(1320, 0.05, 'square', 0.03, 0.05); },
    clink: function () { tone(1568, 0.12, 'triangle', 0.08); tone(2093, 0.16, 'triangle', 0.06, 0.07); },
    page: function () { tone(392, 0.1, 'sine', 0.05); tone(523, 0.12, 'sine', 0.05, 0.08); },
    chime: function () { tone(659, 0.2, 'sine', 0.07); tone(880, 0.25, 'sine', 0.07, 0.1); tone(1318, 0.3, 'sine', 0.05, 0.2); },
    fanfare: function () {
      var notes = [523, 659, 784, 1046, 1318];
      for (var i = 0; i < notes.length; i++) tone(notes[i], 0.35, 'triangle', 0.08, i * 0.12);
    },
  };

  global.AUDIO = AUDIO;
})(window);
