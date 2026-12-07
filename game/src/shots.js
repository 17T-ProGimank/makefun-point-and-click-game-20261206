// THE CLOCKMAKER'S LAST CUCKOO — deterministic screenshot poses (?shot=1..4).
// Each pose sets the scene, the inventory and the dialogue line, then
// freezes time, so the screenshot is a real render of the game's own
// code in a known state — never edited or composited afterwards.

var SHOT_POSES = {
  // Cover: the workshop wide, Nadia at the workbench, Anselm by the great
  // clock, three labelled hotspots, Anselm's opening line, brass key + oil
  // can in the satchel.
  1: function () {
    S.scene = 'workshop';
    S.inventory = ['key', 'oilcan'];
    S.nadia.x = 470; S.nadia.y = 540; S.nadia.facing = 1;
    S.dialogue = DIALOGUE.intro;
  },
  // The gear-wall moment: Anselm remembers the kindness.
  2: function () {
    S.scene = 'workshop';
    S.inventory = ['key', 'oilcan', 'gear'];
    S.flags.handFound = true;
    S.flags.gearOiled = true;
    S.flags.gearFound = true;
    S.nadia.x = 560; S.nadia.y = 540; S.nadia.facing = -1;
    S.dialogue = DIALOGUE.gearWallRemembered;
  },
  // Puzzle close-up: the chime mechanism, rotary dials, brass key armed.
  3: function () {
    S.scene = 'chime';
    S.inventory = ['key', 'oilcan', 'gear', 'hand'];
    S.flags.handFound = true;
    S.flags.gearFound = true;
    S.flags.gearOiled = true;
    S.flags.gearFitted = true;
    S.flags.handFitted = true;
    S.flags.springWound = true;
    S.flags.rhymeHeard = true;
    S.dials = [3, 7, 11];
    S.selected = 'key';
    S.dialogue = DIALOGUE.rhymeTaught;
  },
  // The win: midnight strikes, the cuckoo is out, festival lights blaze.
  4: function () {
    S.scene = 'win';
    S.won = true;
    S.cuckoo = 1;
    S.inventory = ['key', 'oilcan'];
    S.flags.handFound = true;
    S.flags.gearFound = true;
    S.flags.gearOiled = true;
    S.flags.gearFitted = true;
    S.flags.handFitted = true;
    S.flags.springWound = true;
    S.flags.chimeSet = true;
    S.flags.bellRung = true;
    S.nadia.x = 400; S.nadia.y = 540; S.nadia.facing = 1;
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
  window.__cuckooFrozen = true;
  return true;
}
