// LOWTIDE — deterministic screenshot poses (?shot=1..4).
// Each pose sets the scene, the inventory and the dialogue line, then
// freezes time, so the screenshot is a real render of the game's own
// code in a known state — never edited or composited afterwards.

var SHOT_POSES = {
  // Cover: the hut, Mara at the desk, inkwell + compass in the satchel,
  // the tide-chart line, three glowing hotspots.
  1: function () {
    S.scene = 'hut';
    S.inventory = ['inkwell', 'compass'];
    S.flags.inkTaken = true;
    S.flags.compassTaken = true;
    S.flags.chartRead = true;
    S.mara.x = 470; S.mara.y = 560; S.mara.facing = 1;
    S.dialogue = DIALOGUE.chartRead;
  },
  // The flats: Finn remembers the oil, mid-conversation.
  2: function () {
    S.scene = 'flats';
    S.inventory = ['inkwell', 'compass', 'oilcan'];
    S.flags.inkTaken = true;
    S.flags.compassTaken = true;
    S.flags.oilFound = true;
    S.flags.oilGiven = true;
    S.flags.lanternNoted = true;
    S.mara.x = 700; S.mara.y = 560; S.mara.facing = 1;
    S.dialogue = {
      speaker: 'Old Finn',
      text: 'You oiled my bell, Mara, and I do not forget a kindness. Ring it when you are ready — the gulls will answer.',
    };
  },
  // The inventory-use moment: the brass key on the tide-pool chest.
  3: function () {
    S.scene = 'flats';
    S.inventory = ['inkwell', 'compass', 'key', 'fragment'];
    S.flags.inkTaken = true;
    S.flags.compassTaken = true;
    S.flags.oilGiven = true;
    S.flags.bellRung = true;
    S.flags.keyDropped = true;
    S.flags.keyTaken = true;
    S.flags.chestOpen = true;
    S.flags.fragmentGot = true;
    S.gull.hasKey = false;
    S.selected = 'key';
    S.mara.x = 500; S.mara.y = 560; S.mara.facing = 1;
    S.dialogue = DIALOGUE.chestOpens;
  },
  // The win screen: the completed map.
  4: function () {
    S.scene = 'win';
    S.won = true;
    S.inventory = ['inkwell', 'compass'];
    S.flags.inkTaken = true;
    S.flags.compassTaken = true;
    S.flags.fragmentGot = true;
    S.dialogue = DIALOGUE.win;
  },
};

// Apply ?shot=N before the first frame. Returns true when a pose applied.
function applyShotPose() {
  var params = new URLSearchParams(window.location.search);
  var n = Number(params.get('shot'));
  if (!SHOT_POSES[n]) return false;
  SHOT_POSES[n]();
  // Freeze the clock so the render is identical every run.
  window.__lowtideFrozen = true;
  return true;
}
