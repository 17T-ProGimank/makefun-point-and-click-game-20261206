// THE CLOCKMAKER'S LAST CUCKOO — input: mouse, cursor, walk-then-act.
// Click a hotspot and Nadia walks there first, then acts — walking and
// using answer at once. The cursor changes per hotspot, and a tooltip pill
// names what the click will do. Esc puts the armed item away.

var mouseX = -1;
var mouseY = -1;

function canvasPos(canvas, event) {
  var rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (CANVAS_W / rect.width),
    y: (event.clientY - rect.top) * (CANVAS_H / rect.height),
  };
}

// The hotspot under a point, or null.
function hotspotAt(px, py) {
  var list = currentHotspots();
  for (var i = list.length - 1; i >= 0; i--) {
    var h = list[i];
    if (px >= h.x && px <= h.x + h.w && py >= h.y && py <= h.y + h.h) return h;
  }
  return null;
}

// Cursor shape per hotspot verb: talk gets a speech cursor, look an eye,
// use a hand, walk boots. Implemented with plain CSS cursors so the
// canvas needs no image at all.
function cursorFor(hotspot) {
  if (!hotspot) return 'default';
  if (hotspot.verb === 'talk') return 'help';
  if (hotspot.verb === 'look') return 'zoom-in';
  if (hotspot.verb === 'walk') return 'crosshair';
  return 'pointer';
}

function updateHover(canvas, px, py) {
  mouseX = px; mouseY = py;
  var h = hotspotAt(px, py);
  S.hover = h;
  S.tooltip = h ? h.label : null;
  canvas.style.cursor = cursorFor(h);
}

// One game step for Nadia: walk toward her target, then act on arrival.
function stepNadia(dt) {
  var n = S.nadia;
  if (n.walkTarget === null) return;
  var dx = n.walkTarget - n.x;
  if (Math.abs(dx) <= WALK_SPEED * dt) {
    n.x = n.walkTarget;
    n.walkTarget = null;
    var pending = n.pending;
    n.pending = null;
    if (pending) pending.act();
    return;
  }
  n.facing = dx > 0 ? 1 : -1;
  n.x += Math.sign(dx) * WALK_SPEED * dt;
}

function wireInput(canvas) {
  canvas.addEventListener('mousemove', function (event) {
    var p = canvasPos(canvas, event);
    updateHover(canvas, p.x, p.y);
  });

  canvas.addEventListener('click', function (event) {
    ensureAudio();
    var p = canvasPos(canvas, event);
    var px = p.x, py = p.y;

    // A dialogue line is showing: any click moves the story on.
    if (S.dialogue) { advanceDialogue(); return; }

    // The satchel: arm or disarm an item.
    var item = itemAt(px, py);
    if (item) { selectItem(item); return; }

    // A hotspot: walk there first, then use it — except in the chime
    // close-up, where there is nowhere to walk and dials answer at once.
    var h = hotspotAt(px, py);
    if (h) {
      if (S.scene === 'chime') { h.act(); return; }
      S.nadia.walkTarget = h.walkX;
      S.nadia.pending = h;
      chimeSound('step');
      return;
    }

    // Empty floor in the scene: just walk there.
    if (py > SCENE_TOP && py < SCENE_BOTTOM && S.scene !== 'chime' && S.scene !== 'win') {
      S.nadia.walkTarget = Math.max(60, Math.min(CANVAS_W - 60, px));
      S.nadia.pending = null;
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') clearSelection();
  });
}
