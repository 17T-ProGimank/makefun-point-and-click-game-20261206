// LOWTIDE — game state, scenes, flags, NPC memory and puzzle logic.
// This is the only file that mutates the world. Rendering reads it;
// input calls into it; nothing else writes to it.

function freshState() {
  return {
    scene: 'hut',
    won: false,
    inventory: [],          // item ids, in the order collected
    selected: null,         // id of the inventory item armed for "use on"
    flags: {
      inkTaken: false,
      compassTaken: false,
      chartRead: false,
      oilFound: false,
      oilGiven: false,
      lanternNoted: false,
      bellRung: false,
      keyDropped: false,
      keyTaken: false,
      chestOpen: false,
      fragmentGot: false,
    },
    dialogue: DIALOGUE.intro,
    mara: { x: MARA_START.hut.x, y: MARA_START.hut.y, targetX: null, facing: 1, walking: false },
    gull: { x: 900, y: 120, hasKey: true },
    tideMinutes: 0,         // quiet clock: the tide creeps in, but never blocks
  };
}

var S = freshState();

function hasItem(id) { return S.inventory.indexOf(id) !== -1; }

function giveItem(id) {
  if (!hasItem(id)) S.inventory.push(id);
}

function takeItem(id) {
  var i = S.inventory.indexOf(id);
  if (i !== -1) S.inventory.splice(i, 1);
  if (S.selected === id) S.selected = null;
}

function say(line) { S.dialogue = line; }

function switchScene(name) {
  S.scene = name;
  var start = MARA_START[name];
  S.mara.x = start.x;
  S.mara.y = start.y;
  S.mara.targetX = null;
  S.mara.walking = false;
  S.selected = null;
}

// Walk Mara to a spot, then run the action when she arrives.
// Walking and using answer at once: the walk is short and quick, and the
// action fires the moment she gets there — never a wait.
function walkThen(x, action) {
  S.mara.targetX = x;
  S.mara.walking = true;
  S.mara.pendingAction = action;
}

function arriveAndAct() {
  S.mara.walking = false;
  S.mara.targetX = null;
  var action = S.mara.pendingAction;
  S.mara.pendingAction = null;
  if (action) action();
}

// The heart of the game: what happens when Mara uses a hotspot.
// Puzzles are solved from the story, not by combining everything with
// everything — each hotspot knows exactly what it wants.
function useHotspot(hotspot) {
  var id = hotspot.id;
  var spot = MARA_USE_SPOT[id] || { x: hotspot.x + hotspot.w / 2, y: 560 };
  walkThen(spot.x, function () { fireHotspot(id); });
}

function fireHotspot(id) {
  if (S.won) return;
  var F = S.flags;
  if (S.scene === 'hut') {
    if (id === 'inkwell') {
      if (F.inkTaken) { say({ speaker: 'Mara', text: 'The inkwell is already in my satchel.' }); return; }
      F.inkTaken = true; giveItem('inkwell'); blipPickup(); say(DIALOGUE.inkwellTaken);
    } else if (id === 'compass') {
      if (F.compassTaken) { say({ speaker: 'Mara', text: 'The compass is already mine.' }); return; }
      F.compassTaken = true; giveItem('compass'); blipPickup(); say(DIALOGUE.compassTaken);
    } else if (id === 'chart') {
      if (F.chartRead) say(DIALOGUE.chartAgain);
      else { F.chartRead = true; say(DIALOGUE.chartRead); }
      blipSoft();
    } else if (id === 'door') {
      say(DIALOGUE.doorLocked); blipDoor();
      setTimeout(function () { switchScene('flats'); }, 450);
    } else if (id === 'map') {
      if (F.fragmentGot) { finishMap(); return; }
      if (S.selected === 'fragment') { finishMap(); return; }
      say(DIALOGUE.mapTooSoon); blipSoft();
    }
    return;
  }
  // The flats.
  if (id === 'finn') {
    if (S.selected === 'oilcan') {
      takeItem('oilcan');
      F.oilGiven = true; F.lanternNoted = true;
      blipBell();
      say({ speaker: 'Old Finn', text: 'Oil! You remembered my bell. Here — let me ring her, and watch what the gulls do.' });
      setTimeout(function () { ringBellForKey(); }, 900);
      return;
    }
    F.lanternNoted = true;
    say(finnLine(S));
    blipSoft();
  } else if (id === 'rowboat') {
    if (F.oilFound) { say(DIALOGUE.rowboatEmpty); return; }
    F.oilFound = true; giveItem('oilcan'); blipPickup(); say(DIALOGUE.rowboat);
  } else if (id === 'nest') {
    say(DIALOGUE.nest); blipSoft();
  } else if (id === 'bell') {
    if (F.bellRung) { say({ speaker: 'Mara', text: 'The bell still hums from Finn’s ringing.' }); return; }
    if (F.oilGiven) { ringBellForKey(); return; }
    say(DIALOGUE.bellSilent); blipSoft();
  } else if (id === 'chest') {
    if (F.chestOpen) { say({ speaker: 'Mara', text: 'The chest stands open — the fragment is safe in my satchel.' }); return; }
    if (S.selected === 'key' || F.keyTaken) {
      if (S.selected === 'key') takeItem('key');
      F.chestOpen = true; F.fragmentGot = true; giveItem('fragment');
      blipPickup(); say(DIALOGUE.chestOpens);
      return;
    }
    say(DIALOGUE.chestLocked); blipSoft();
  }
}

// The bell rings, the gull answers, the key drops. Finn remembers the oil.
function ringBellForKey() {
  var F = S.flags;
  if (F.bellRung) return;
  F.bellRung = true;
  blipBell();
  say(DIALOGUE.bellRings);
  setTimeout(function () {
    F.keyDropped = true; F.keyTaken = true; giveItem('key');
    S.gull.hasKey = false;
    blipPickup(); say(DIALOGUE.gullDropsKey);
  }, 1100);
}

// The last fragment on the unfinished map: the win state.
function finishMap() {
  S.won = true;
  S.scene = 'win';
  takeItem('fragment');
  blipWin();
  say(DIALOGUE.win);
}

function restartGame() {
  S = freshState();
  S.dialogue = DIALOGUE.intro;
}
