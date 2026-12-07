// main.js — game loop, scene switching, and the win flow.
// One job: run the game: walk Lyra, fire actions, repaint.
(function (global) {
  'use strict';

  var canvas = document.getElementById('game');
  var ctx = canvas.getContext('2d');
  var state = global.WORLD.newState();
  var input = global.INPUT.createInput(canvas);
  var hover = null;

  // Walking: Lyra glides to the clicked hotspot, then the action fires.
  // Fast on purpose — 520 px/s, so nothing ever leaves you waiting.
  function stepWalk(dt) {
    if (!state.lyra.walking) return;
    var dx = state.lyra.targetX - state.lyra.x;
    var speed = 520 * dt;
    if (Math.abs(dx) <= speed) {
      state.lyra.x = state.lyra.targetX;
      state.lyra.walking = false;
      if (state.pendingAction) {
        var id = state.pendingAction;
        state.pendingAction = null;
        global.WORLD.fire(state, id);
      }
    } else {
      state.lyra.x += Math.sign(dx) * speed;
    }
  }

  function updateHover() {
    if (state.scene === 'win') { hover = null; return; }
    hover = global.INPUT.hotspotAt(state.scene, input.x, input.y);
  }

  input.onMove = function () { updateHover(); };

  input.onClick = function (x, y) {
    // Inventory strip first: arm / disarm items.
    if (y >= global.CONFIG.PLAY_H) {
      var item = global.INVENTORY.slotAt(state.inventory, x, y);
      if (item) {
        global.INVENTORY.toggleArm(state.inventory, item);
        global.AUDIO.blip();
      }
      return;
    }
    // Dialogue box: dismiss nothing, just ignore.
    if (y >= global.CONFIG.PLAY_H - global.CONFIG.DIALOG_H) return;
    var h = global.INPUT.hotspotAt(state.scene, x, y);
    if (h) {
      // Hotspots the player has already used up stop answering.
      if (h.id === 'key' && state.flags.keyTaken) return;
      if (h.id === 'shard' && state.flags.shardTaken) return;
      global.AUDIO.blip();
      global.WORLD.act(state, h);
    }
  };

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') global.INVENTORY.disarm(state.inventory);
  });

  var last = performance.now();
  function loop(now) {
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    stepWalk(dt);
    updateHover();
    global.RENDER.render(ctx, state, input, hover);
    requestAnimationFrame(loop);
  }

  // Deterministic screenshot poses (?shot=1..4) — see shots.js.
  var params = new URLSearchParams(window.location.search);
  var shot = params.get('shot');
  if (shot) global.SHOTS.applyShot(state, shot);
  else state.dialogue = global.DIALOGUE.LINES.intro;

  requestAnimationFrame(loop);
  global.GAME = { state: state };
})(window);
