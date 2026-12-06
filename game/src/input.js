// LOWTIDE — input: mouse hover/click, cursor states, hotspot hit-test.
// The cursor says what answers back: eye for reading, hand for taking,
// speech for talking, boots for walking — plus a label chip under it.
// Clicking a hotspot walks Mara there at once and the action fires on
// arrival; clicking an inventory slot arms that item instead.

var hover = { hotspot: null, slot: null, x: 0, y: 0 };

function canvasPos(evt, canvas) {
  var r = canvas.getBoundingClientRect();
  return {
    x: (evt.clientX - r.left) * (CANVAS_W / r.width),
    y: (evt.clientY - r.top) * (CANVAS_H / r.height),
  };
}

function hotspotAt(px, py) {
  if (S.scene === 'win') return null;
  var list = HOTSPOTS[S.scene] || [];
  for (var i = 0; i < list.length; i++) {
    var h = list[i];
    if (S.scene === 'hut' && h.id === 'inkwell' && S.flags.inkTaken) continue;
    if (S.scene === 'hut' && h.id === 'compass' && S.flags.compassTaken) continue;
    if (px >= h.x && px <= h.x + h.w && py >= h.y && py <= h.y + h.h) return h;
  }
  return null;
}

function cursorFor(hotspot) {
  if (!hotspot) return 'default';
  return VERBS[hotspot.verb].cursor;
}

function wireInput(canvas) {
  canvas.addEventListener('mousemove', function (evt) {
    var p = canvasPos(evt, canvas);
    hover.x = p.x; hover.y = p.y;
    hover.slot = slotAt(p.x, p.y);
    hover.hotspot = hover.slot ? null : hotspotAt(p.x, p.y);
    canvas.style.cursor = hover.slot ? 'pointer' : cursorFor(hover.hotspot);
  });

  canvas.addEventListener('mouseleave', function () {
    hover.hotspot = null; hover.slot = null;
  });

  canvas.addEventListener('click', function (evt) {
    ensureAudio();
    if (S.won) { restartGame(); return; }
    var p = canvasPos(evt, canvas);
    var slot = slotAt(p.x, p.y);
    if (slot) { armItem(slot.id); return; }
    var h = hotspotAt(p.x, p.y);
    if (h) { useHotspot(h); return; }
    // Clicking empty floor: Mara strolls there, nothing else happens.
    if (S.scene !== 'win' && p.y > 400 && p.y < 640) {
      walkThen(Math.max(60, Math.min(CANVAS_W - 60, p.x)), null);
    }
  });

  document.addEventListener('keydown', function (evt) {
    if (evt.key === 'Escape' && S.selected) { S.selected = null; }
    if ((evt.key === 'r' || evt.key === 'R') && S.won) restartGame();
  });
}

// Advance Mara toward her walk target. Fast on purpose: the walk is a
// beat, never a wait — about a third of a second across the scene.
function stepMara(dt) {
  var m = S.mara;
  if (!m.walking || m.targetX === null) return;
  var speed = 620; // px per second
  var dx = m.targetX - m.x;
  m.facing = dx >= 0 ? 1 : -1;
  var step = speed * dt;
  if (Math.abs(dx) <= step) {
    m.x = m.targetX;
    arriveAndAct();
  } else {
    m.x += Math.sign(dx) * step;
  }
}
