// input.js — mouse hover/click, cursor states, and hotspot hit-testing.
// One job: turn pointer positions into "what answers back".
(function (global) {
  'use strict';

  function createInput(canvas) {
    var input = {
      x: -100, y: -100, hover: null, hoverLabel: '', hoverCursor: 'default',
      onClick: null, onMove: null,
    };
    function toGame(e) {
      var r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (global.CONFIG.W / r.width),
               y: (e.clientY - r.top) * (global.CONFIG.H / r.height) };
    }
    canvas.addEventListener('mousemove', function (e) {
      var p = toGame(e);
      input.x = p.x; input.y = p.y;
      if (input.onMove) input.onMove(p.x, p.y);
    });
    canvas.addEventListener('mouseleave', function () {
      input.x = -100; input.y = -100; input.hover = null;
    });
    canvas.addEventListener('click', function (e) {
      var p = toGame(e);
      if (input.onClick) input.onClick(p.x, p.y);
    });
    return input;
  }

  // Find the topmost hotspot under (x, y) in the current scene.
  function hotspotAt(scene, x, y) {
    var list = global.CONFIG.HOTSPOTS[scene] || [];
    for (var i = list.length - 1; i >= 0; i--) {
      var h = list[i];
      if (x >= h.rect[0] && x <= h.rect[0] + h.rect[2] &&
          y >= h.rect[1] && y <= h.rect[1] + h.rect[3]) return h;
    }
    return null;
  }

  // Cursor icon per verb: eye = look, hand = use/take, talk = speak, walk = go.
  function cursorGlyph(cursor) {
    if (cursor === 'eye') return '\u{1F441}';
    if (cursor === 'talk') return '\u{1F4AC}';
    if (cursor === 'walk') return '\u{27A4}';
    if (cursor === 'hand') return '\u{270B}';
    return '\u{25B8}';
  }

  global.INPUT = { createInput: createInput, hotspotAt: hotspotAt, cursorGlyph: cursorGlyph };
})(window);
