// THE CLOCKMAKER'S LAST CUCKOO — game loop: scene switching, the walk
// clock, the win flow. The loop is deliberately boring: requestAnimation-
// Frame, one fixed canvas, draw everything the state says, every frame.
// A screenshot pose freezes the clock at t = 1.2 so the render is
// deterministic.

var canvas = document.getElementById('game');
var ctx = canvas.getContext('2d');
canvas.width = CANVAS_W;
canvas.height = CANVAS_H;

var lastNow = 0;
var clockT = 0;

function frame(now) {
  var dt = lastNow ? Math.min(0.05, (now - lastNow) / 1000) : 0.016;
  lastNow = now;
  if (!window.__cuckooFrozen) clockT += dt;
  stepNadia(dt);
  drawGame(ctx, window.__cuckooFrozen ? 1.2 : clockT);
  requestAnimationFrame(frame);
}

function startGame() {
  wireInput(canvas);
  var posed = applyShotPose();
  // Draw once immediately: a headless screenshot must not depend on the
  // animation frame having fired yet.
  drawGame(ctx, window.__cuckooFrozen ? 1.2 : clockT);
  requestAnimationFrame(frame);
  var status = document.getElementById('status');
  if (status) status.textContent = 'THE CLOCKMAKER\'S LAST CUCKOO: Nadia must make the town clock strike midnight before the Starlight Festival.';
  // Test hook for automated play-testing: ?test=play walks the whole
  // puzzle in order and writes the result into the status line.
  if (new URLSearchParams(window.location.search).get('test') === 'play') {
    runSelfTest();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startGame);
} else {
  startGame();
}

// Automated end-to-end self-test: solve every puzzle in story order by
// calling the same hotspot actions the player triggers, and report.
function runSelfTest() {
  var log = [];
  function clickHotspot(id) {
    var list = currentHotspots();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) { list[i].act(); log.push('ok:' + id); return true; }
    }
    log.push('MISSING:' + id);
    return false;
  }
  function arm(id) { S.selected = id; log.push('arm:' + id); }
  // Beat 1: minute hand from the drawer.
  clickHotspot('drawer');
  // Beat 2: oil the gear wall.
  arm('oilcan'); clickHotspot('gearwall');
  // Beat 3: spare gear from the box, then fit it.
  clickHotspot('sparebox');
  arm('gear'); clickHotspot('gearwall');
  // Beat 4: fit the minute hand to the great clock.
  arm('hand'); clickHotspot('clock');
  // Beat 5: wind the mainspring with the brass key.
  arm('key'); clickHotspot('clock');
  // Beat 6: the chime dials, from the rhyme: 3, 7, 12.
  clickHotspot('clock'); // opens the chime close-up
  var dialTargets = [RHYME.moon, RHYME.star, RHYME.bell];
  var dialIds = ['dial-moon', 'dial-star', 'dial-bell'];
  for (var d = 0; d < 3; d++) {
    var guard = 0;
    while (S.dials[d] !== dialTargets[d] && guard < 13) {
      clickHotspot(dialIds[d]);
      guard++;
    }
  }
  // Beat 7: climb the tower and pull the rope.
  clickHotspot('chime-back');
  clickHotspot('stairs');
  clickHotspot('rope');
  var beats = progressBeats();
  var result = 'SELFTEST beats=' + beats + '/7 won=' + S.won + ' scene=' + S.scene + ' log=' + log.join(',');
  var status = document.getElementById('status');
  if (status) status.textContent = result;
  document.title = result;
}
