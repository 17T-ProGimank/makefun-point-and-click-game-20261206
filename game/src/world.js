// world.js — game state, scenes, flags, NPC memory, and puzzle logic.
// One job: decide what happens when Lyra clicks something.
(function (global) {
  'use strict';

  var D = global.DIALOGUE.LINES;

  function newState() {
    return {
      scene: 'observatory',
      lyra: { x: 560, y: 470, targetX: 560, walking: false },
      inventory: global.INVENTORY.createInventory(),
      flags: {
        chartRead: false, drawerOpen: false, keyTaken: false, shardTaken: false,
        oilTaken: false, ivoOiled: false, telescopeSwung: false, shardShown: false,
        starmapGot: false, orreryUnlocked: false, ringsAligned: false, charted: false,
      },
      rings: { moon: 1, stars: 1, bell: 1 },
      dialogue: D.intro,
      dialogueSpeaker: 'Lyra',
      won: false,
      steps: 0,
    };
  }

  function setDialogue(state, text) {
    state.dialogue = text;
  }

  function checkRings(state) {
    var a = global.CONFIG.ORRERY_ANSWER;
    if (state.rings.moon === a.moon && state.rings.stars === a.stars && state.rings.bell === a.bell) {
      if (!state.flags.ringsAligned) {
        state.flags.ringsAligned = true;
        setDialogue(state, D.ringsAligned);
        global.AUDIO.chime();
      }
      return true;
    }
    return false;
  }

  // Lyra walks to the hotspot first, then the action fires — walking and
  // using answer at once, never leaving the player waiting.
  function act(state, hotspot) {
    if (!hotspot) return;
    var cx = hotspot.rect[0] + hotspot.rect[2] / 2;
    state.lyra.targetX = Math.max(120, Math.min(1160, cx));
    state.lyra.walking = true;
    state.pendingAction = hotspot.id;
    state.steps++;
  }

  // Fires the moment Lyra arrives (or at once for close hotspots).
  function fire(state, id) {
    var f = state.flags;
    var inv = state.inventory;
    var armed = inv.armed;
    switch (state.scene) {
      case 'observatory': return fireObservatory(state, id, f, inv, armed);
      case 'terrace': return fireTerrace(state, id, f, inv, armed);
      case 'orrery': return fireOrrery(state, id, f, inv, armed);
      default: return;
    }
  }

  function useArmedOn(state, inv, armed, okId, okLine, okFn) {
    if (armed && armed !== okId) { setDialogue(state, D.wrongItem); global.AUDIO.blip(); return false; }
    if (armed === okId) { okFn(); return true; }
    return false;
  }

  function fireObservatory(state, id, f, inv, armed) {
    if (id === 'chart') {
      if (!f.chartRead) { f.chartRead = true; setDialogue(state, D.chartRead); }
      else setDialogue(state, D.chartAgain);
      global.AUDIO.page();
    } else if (id === 'drawer') {
      if (!f.drawerOpen) {
        f.drawerOpen = true; f.oilTaken = true;
        global.INVENTORY.add(inv, 'oil');
        setDialogue(state, D.drawerOpen); global.AUDIO.clink();
      } else setDialogue(state, 'Lyra: The drawer stands open — empty now, save for a smell of oil and old paper.');
    } else if (id === 'key') {
      if (!f.keyTaken) {
        f.keyTaken = true; global.INVENTORY.add(inv, 'key');
        setDialogue(state, D.keyTake); global.AUDIO.clink();
      }
    } else if (id === 'shard') {
      if (!f.shardTaken) {
        f.shardTaken = true; global.INVENTORY.add(inv, 'shard');
        setDialogue(state, D.shardTake); global.AUDIO.chime();
      }
    } else if (id === 'telescope') {
      setDialogue(state, f.telescopeSwung ? D.telescopeSwung : D.telescopeEmpty);
      global.AUDIO.blip();
    } else if (id === 'orrery') {
      if (!f.orreryUnlocked) {
        if (armed === 'key') {
          f.orreryUnlocked = true; inv.armed = null;
          setDialogue(state, D.orreryUnlock); global.AUDIO.clink();
          state.scene = 'orrery';
        } else if (armed) setDialogue(state, D.wrongItem);
        else setDialogue(state, D.orreryLocked);
      } else {
        state.scene = 'orrery';
        setDialogue(state, 'Lyra: The orrery waits — three rings, one comet.');
      }
    } else if (id === 'terraceDoor') {
      state.scene = 'terrace';
      state.lyra.x = 200; state.lyra.targetX = 200;
      setDialogue(state, 'Lyra: Cold air, open sky — and there, over the rooftops, the comet.');
    }
  }

  function fireTerrace(state, id, f, inv, armed) {
    if (id === 'ivo') {
      if (armed === 'oil' && !f.ivoOiled) {
        f.ivoOiled = true; f.telescopeSwung = true; f.starmapGot = true;
        global.INVENTORY.remove(inv, 'oil');
        global.INVENTORY.add(inv, 'starmap');
        setDialogue(state, D.oilGiven + ' ' + D.sableFetch);
        global.AUDIO.chime();
      } else if (armed === 'shard' && !f.shardShown) {
        f.shardShown = true;
        setDialogue(state, D.shardShown + ' ' + global.DIALOGUE.RHYME);
        global.AUDIO.page();
      } else if (armed) {
        setDialogue(state, D.wrongItem);
      } else {
        setDialogue(state, global.DIALOGUE.ivoGreeting(state));
        global.AUDIO.blip();
      }
    } else if (id === 'sable') {
      setDialogue(state, f.starmapGot ? 'Sable puffs her brass chest with pride. The star-map is safe in your satchel.' : D.sableIdle);
      global.AUDIO.blip();
    } else if (id === 'comet') {
      setDialogue(state, D.cometLook);
      global.AUDIO.chime();
    } else if (id === 'observatoryDoor') {
      state.scene = 'observatory';
      state.lyra.x = 200; state.lyra.targetX = 200;
      setDialogue(state, 'Lyra: Back to the warm lamplight — the work is inside.');
    }
  }

  function fireOrrery(state, id, f, inv, armed) {
    if (id === 'ringMoon' || id === 'ringStars' || id === 'ringBell') {
      var key = id === 'ringMoon' ? 'moon' : id === 'ringStars' ? 'stars' : 'bell';
      state.rings[key] = (state.rings[key] % 12) + 1;
      setDialogue(state, D.ringTurn + ' The ' + key + ' ring reads ' + state.rings[key] + '.');
      global.AUDIO.tick();
      checkRings(state);
    } else if (id === 'chartComet') {
      if (f.ringsAligned) {
        f.charted = true; state.won = true; state.scene = 'win';
        setDialogue(state, D.win);
        global.AUDIO.fanfare();
      } else {
        setDialogue(state, D.chartCometEarly + ' ' + global.DIALOGUE.RHYME);
      }
    } else if (id === 'leaveOrrery') {
      state.scene = 'observatory';
      setDialogue(state, 'Lyra: The orrery keeps its secret a little longer.');
    }
  }

  global.WORLD = {
    newState: newState, act: act, fire: fire, setDialogue: setDialogue, checkRings: checkRings,
  };
})(window);
