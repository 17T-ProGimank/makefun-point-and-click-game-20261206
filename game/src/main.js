// LOWTIDE — game loop: scene switching, the walk clock, the win flow.
// The loop is deliberately boring: requestAnimationFrame, one fixed
// canvas, draw everything the state says, every frame. A screenshot
// pose freezes the clock at t = 1.2 so the render is deterministic.

var canvas = document.getElementById('game');
var ctx = canvas.getContext('2d');
canvas.width = CANVAS_W;
canvas.height = CANVAS_H;

var lastNow = 0;
var clockT = 0;

function frame(now) {
  var dt = lastNow ? Math.min(0.05, (now - lastNow) / 1000) : 0.016;
  lastNow = now;
  if (!window.__lowtideFrozen) clockT += dt;
  stepMara(dt);
  drawGame(ctx, window.__lowtideFrozen ? 1.2 : clockT);
  requestAnimationFrame(frame);
}

function startGame() {
  wireInput(canvas);
  var posed = applyShotPose();
  // Draw once immediately: a headless screenshot must not depend on the
  // animation frame having fired yet.
  drawGame(ctx, window.__lowtideFrozen ? 1.2 : clockT);
  requestAnimationFrame(frame);
  var status = document.getElementById('status');
  if (status) status.textContent = 'LOWTIDE: finish the map of the disappearing coast before the tide returns.';
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startGame);
} else {
  startGame();
}
