// shots.js — deterministic screenshot poses (?shot=1..4).
// One job: set scene + inventory + dialogue so each screenshot is a real
// render of the game's own code, showing the game at its best.
(function (global) {
  'use strict';

  var D = global.DIALOGUE.LINES;

  var POSES = {
    // 1 — cover: observatory, Lyra, 3+ glowing labelled hotspots, dialogue, 2 items.
    '1': function (state) {
      state.scene = 'observatory';
      state.lyra.x = 560; state.lyra.targetX = 560;
      state.flags.chartRead = true;
      state.flags.drawerOpen = true;
      global.INVENTORY.add(state.inventory, 'key');
      global.INVENTORY.add(state.inventory, 'shard');
      state.flags.keyTaken = true;
      state.flags.shardTaken = true;
      state.dialogueSpeaker = 'Lyra';
      state.dialogue = D.chartRead;
    },
    // 2 — terrace: Master Ivo, who remembers, mid-conversation.
    '2': function (state) {
      state.scene = 'terrace';
      state.lyra.x = 620; state.lyra.targetX = 620;
      state.flags.chartRead = true;
      state.flags.ivoOiled = true;
      state.flags.telescopeSwung = true;
      state.flags.starmapGot = true;
      global.INVENTORY.add(state.inventory, 'shard');
      global.INVENTORY.add(state.inventory, 'starmap');
      state.dialogueSpeaker = 'Master Ivo';
      state.dialogue = global.DIALOGUE.ivoGreeting(state);
    },
    // 3 — orrery chamber: the puzzle moment, rings mid-alignment, the rhyme.
    '3': function (state) {
      state.scene = 'orrery';
      state.lyra.x = 300; state.lyra.targetX = 300;
      state.flags.orreryUnlocked = true;
      state.rings = { moon: 3, stars: 7, bell: 11 };
      global.INVENTORY.add(state.inventory, 'key');
      global.INVENTORY.add(state.inventory, 'starmap');
      state.flags.keyTaken = true;
      state.dialogueSpeaker = 'Master Ivo';
      state.dialogue = global.DIALOGUE.RHYME;
    },
    // 4 — win screen: the comet is charted.
    '4': function (state) {
      state.scene = 'win';
      state.won = true;
      state.flags.charted = true;
      state.flags.ringsAligned = true;
      state.flags.telescopeSwung = true;
      global.INVENTORY.add(state.inventory, 'key');
      global.INVENTORY.add(state.inventory, 'starmap');
      state.dialogueSpeaker = 'Lyra';
      state.dialogue = D.win;
    },
  };

  function applyShot(state, shot) {
    var pose = POSES[shot];
    if (pose) pose(state);
  }

  global.SHOTS = { applyShot: applyShot, POSES: POSES };
})(window);
