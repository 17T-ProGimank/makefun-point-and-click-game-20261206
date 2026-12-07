// THE CLOCKMAKER'S LAST CUCKOO — world state, scenes and puzzle logic.
// The state S is the whole game: where Nadia stands, what she carries,
// which story beats are done, and what Anselm remembers. Scenes are the
// workshop, the bell tower and the chime-mechanism close-up; the win scene
// is painted when the bell rings at midnight.

var S = {
  scene: 'workshop', // workshop | tower | chime | win
  won: false,
  inventory: ['key', 'oilcan'],
  selected: null, // id of the armed inventory item, or null
  flags: {
    handFound: false,
    gearOiled: false,
    gearFitted: false,
    handFitted: false,
    springWound: false,
    chimeSet: false,
    bellRung: false,
    gearFound: false,
    rhymeHeard: false,
    pipPetted: false,
  },
  // Chime dials: moon, star, bell — each 1..12.
  dials: [1, 1, 1],
  dialogue: null, // { speaker, text } or null
  nadia: { x: 430, y: 540, facing: 1, walkTarget: null, pending: null },
  anselm: { x: 1010, y: 520, facing: -1 },
  pip: { x: 250, y: 452, facing: 1 },
  // Which hotspot the mouse is over, for the cursor and tooltip pill.
  hover: null,
  // Tooltip text shown near the cursor.
  tooltip: null,
  // Bell swing angle while the midnight chime plays (0 = still).
  bellSwing: 0,
  // Cuckoo out of the clock (0 = hidden, 1 = fully out).
  cuckoo: 0,
};

// Item catalogue: every object the satchel can hold.
var ITEMS = {
  key:    { name: 'Brass Key',   blurb: 'The winding key, heavy and warm.' },
  oilcan: { name: 'Oil Can',     blurb: 'Clock oil, thin as starlight.' },
  gear:   { name: 'Spare Gear',  blurb: 'A bright brass gear, Anselm\'s spare.' },
  hand:   { name: 'Minute Hand', blurb: 'The great clock\'s missing minute hand.' },
};

function hasItem(id) { return S.inventory.indexOf(id) !== -1; }
function giveItem(id) { if (!hasItem(id)) S.inventory.push(id); }
function takeItem(id) {
  var i = S.inventory.indexOf(id);
  if (i !== -1) S.inventory.splice(i, 1);
  if (S.selected === id) S.selected = null;
}

// How far along the night's work Nadia is, as a beat count.
function progressBeats() {
  var done = 0;
  for (var i = 0; i < BEATS.length; i++) if (S.flags[BEATS[i]]) done++;
  return done;
}

// The objective line in the top bar changes as the work advances.
function currentObjective() {
  if (S.won) return 'The town clock strikes midnight — the festival begins!';
  if (S.scene === 'tower') return 'Pull the bell rope — ring in midnight!';
  if (S.scene === 'chime') return 'Set the chime dials from Anselm\'s rhyme.';
  if (!S.flags.handFound) return 'Find the great clock\'s missing minute hand.';
  if (!S.flags.gearOiled) return 'Oil the gear wall, then fit the spare gear.';
  if (!S.flags.gearFitted) return 'Fit the spare gear to the gear wall.';
  if (!S.flags.handFitted) return 'Fit the minute hand to the great clock.';
  if (!S.flags.springWound) return 'Wind the mainspring with the brass key.';
  if (!S.flags.chimeSet) return 'Set the chime from Anselm\'s rhyme.';
  return 'Climb to the bell tower — midnight is nearly here.';
}

function currentAct() {
  if (S.scene === 'tower' || S.scene === 'win') return 'ACT II — The Bell Tower';
  if (S.scene === 'chime') return 'ACT I — The Chime Mechanism';
  return 'ACT I — The Workshop';
}

// ---- Hotspots -----------------------------------------------------------
// A hotspot: { id, x, y, w, h, label, verb, walkX, when(), act() }.
// walkX is where Nadia stands to use it. when() hides it until it applies.
// act() runs once Nadia has walked there.

function workshopHotspots() {
  return [
    {
      id: 'clock', x: 880, y: 130, w: 240, h: 330, walkX: 880,
      label: 'Examine: Great Clock', verb: 'look',
      when: function () { return true; },
      act: function () {
        if (!S.flags.handFitted) {
          if (S.selected === 'hand') {
            takeItem('hand');
            S.flags.handFitted = true;
            chimeSound('fit');
            say('NADIA', 'The minute hand slides home — the great clock has its face back.');
          } else if (!S.flags.handFound) {
            say('NADIA', 'The great clock is missing its minute hand. It must be somewhere in this workshop.');
          } else {
            say('NADIA', 'The clock waits for its minute hand. I should select it from my satchel first.');
          }
        } else if (!S.flags.springWound) {
          if (S.selected === 'key') {
            S.flags.springWound = true;
            chimeSound('wind');
            say('NADIA', 'The brass key turns… the mainspring winds tight, humming like a held breath.');
            if (!S.flags.rhymeHeard) {
              S.flags.rhymeHeard = true;
              say('ANSELM', 'Now the chime, girl. Remember my rhyme: ' + RHYME.text);
            }
          } else {
            say('NADIA', 'The mainspring is slack. The brass key will wind it — I should select the key first.');
          }
        } else if (!S.flags.chimeSet) {
          say('NADIA', 'The chime mechanism waits behind its little brass door. Time to set the dials.');
          S.scene = 'chime';
        } else {
          say('NADIA', 'The great clock glows, wound and chiming true. To the tower — midnight is nearly here!');
        }
      },
    },
    {
      id: 'drawer', x: 300, y: 430, w: 190, h: 90, walkX: 395,
      label: 'Open: Workbench Drawer', verb: 'use',
      when: function () { return !S.flags.handFound; },
      act: function () {
        S.flags.handFound = true;
        giveItem('hand');
        chimeSound('take');
        say('NADIA', 'There — in the drawer, under the spare springs: the missing minute hand!');
      },
    },
    {
      id: 'gearwall', x: 60, y: 150, w: 190, h: 260, walkX: 220,
      label: 'Examine: Gear Wall', verb: 'use',
      when: function () { return true; },
      act: function () {
        if (!S.flags.gearOiled) {
          if (S.selected === 'oilcan') {
            S.flags.gearOiled = true;
            chimeSound('oil');
            say('NADIA', 'A drop of oil on each axle… the gear wall loosens with a sigh of brass.');
          } else {
            say('NADIA', 'The gear wall is rusted stiff, and one gear is missing entirely. Oil would free it — I should select the oil can first.');
          }
        } else if (!S.flags.gearFitted) {
          if (S.selected === 'gear') {
            takeItem('gear');
            S.flags.gearFitted = true;
            chimeSound('fit');
            say('NADIA', 'The spare gear clicks into place and the whole wall turns, smooth as honey.');
          } else if (!S.flags.gearFound) {
            say('NADIA', 'The wall turns now, but a gear is still missing. Anselm keeps his spares in the brass box on the shelf.');
          } else {
            say('NADIA', 'The spare gear belongs in that empty socket. I should select it from my satchel first.');
          }
        } else {
          say('NADIA', 'The gear wall turns, oiled and whole. Anselm would be proud — he usually is, quietly.');
        }
      },
    },
    {
      id: 'sparebox', x: 620, y: 190, w: 110, h: 80, walkX: 675,
      label: 'Open: Brass Spare Box', verb: 'use',
      when: function () { return !S.flags.gearFound; },
      act: function () {
        S.flags.gearFound = true;
        giveItem('gear');
        chimeSound('take');
        say('NADIA', 'Inside the brass box: Anselm\'s spare gear, polished and waiting, like it knew tonight was the night.');
      },
    },
    {
      id: 'anselm', x: 960, y: 330, w: 110, h: 210, walkX: 930,
      label: 'Talk – Anselm', verb: 'talk',
      when: function () { return true; },
      act: function () { talkToAnselm(); },
    },
    {
      id: 'pip', x: 215, y: 420, w: 90, h: 60, walkX: 300,
      label: 'Pet Pip the Cat', verb: 'use',
      when: function () { return true; },
      act: function () {
        S.flags.pipPetted = true;
        chimeSound('purr');
        say('PIP', 'Pip purrs, tail high, and bats a loose screw across the bench — moral support, clockmaker style.');
      },
    },
    {
      id: 'window', x: 60, y: 60, w: 130, h: 130, walkX: 200,
      label: 'Look: Moon Window', verb: 'look',
      when: function () { return true; },
      act: function () {
        say('NADIA', 'The moon is high over the rooftops. The Starlight Festival starts at midnight — and the town clock must strike it.');
      },
    },
    {
      id: 'stairs', x: 1180, y: 380, w: 80, h: 160, walkX: 1170,
      label: 'Climb: Bell Tower Stairs', verb: 'walk',
      when: function () { return S.flags.chimeSet; },
      act: function () {
        S.scene = 'tower';
        S.nadia.x = 300; S.nadia.y = 540; S.nadia.walkTarget = null; S.nadia.pending = null;
        chimeSound('step');
        say('NADIA', 'Up the tower stairs, two at a time — the bell rope waits in the moonlight.');
      },
    },
  ];
}

function towerHotspots() {
  return [
    {
      id: 'bell', x: 520, y: 90, w: 240, h: 260, walkX: 640,
      label: 'Examine: The Great Bell', verb: 'look',
      when: function () { return true; },
      act: function () {
        say('NADIA', 'The great bell hangs above the sleeping town, brass catching the moon. One pull, and midnight rings out.');
      },
    },
    {
      id: 'rope', x: 600, y: 330, w: 90, h: 190, walkX: 645,
      label: 'Pull: Bell Rope', verb: 'use',
      when: function () { return !S.won; },
      act: function () { ringMidnight(); },
    },
    {
      id: 'town', x: 60, y: 420, w: 300, h: 120, walkX: 300,
      label: 'Look: Festival Below', verb: 'look',
      when: function () { return true; },
      act: function () {
        say('NADIA', 'Below, the festival square glows — lanterns, stalls, the whole town waiting for one sound: midnight.');
      },
    },
    {
      id: 'downstairs', x: 1150, y: 420, w: 100, h: 120, walkX: 1130,
      label: 'Walk: Back to Workshop', verb: 'walk',
      when: function () { return !S.won; },
      act: function () {
        S.scene = 'workshop';
        S.nadia.x = 1150; S.nadia.y = 540; S.nadia.walkTarget = null; S.nadia.pending = null;
        say('NADIA', 'Back down to the workshop — but the clock is ready, and midnight will not wait.');
      },
    },
  ];
}

function chimeHotspots() {
  var dials = [
    { id: 'dial-moon', x: 330, y: 230, w: 150, h: 150, walkX: 405, label: 'Turn: Moon Dial', dial: 0 },
    { id: 'dial-star', x: 565, y: 230, w: 150, h: 150, walkX: 640, label: 'Turn: Star Dial', dial: 1 },
    { id: 'dial-bell', x: 800, y: 230, w: 150, h: 150, walkX: 875, label: 'Turn: Bell Dial', dial: 2 },
  ];
  return dials.map(function (d) {
    return {
      id: d.id, x: d.x, y: d.y, w: d.w, h: d.h, walkX: d.walkX,
      label: d.label, verb: 'use',
      when: function () { return !S.flags.chimeSet; },
      act: function () {
        S.dials[d.dial] = (S.dials[d.dial] % 12) + 1;
        chimeSound('tick');
        var names = ['Moon', 'Star', 'Bell'];
        say('NADIA', 'The ' + names[d.dial] + ' dial clicks to ' + S.dials[d.dial] + '.');
        if (S.dials[0] === RHYME.moon && S.dials[1] === RHYME.star && S.dials[2] === RHYME.bell) {
          S.flags.chimeSet = true;
          chimeSound('chime');
          say('NADIA', 'Three… seven… twelve — the chime mechanism sings! The rhyme was right. The clock is ready for midnight.');
        }
      },
    };
  }).concat([
    {
      id: 'chime-back', x: 60, y: 60, w: 120, h: 50, walkX: 120,
      label: 'Step Back: Workshop', verb: 'walk',
      when: function () { return true; },
      act: function () {
        S.scene = 'workshop';
        S.nadia.x = 900; S.nadia.y = 540; S.nadia.walkTarget = null; S.nadia.pending = null;
      },
    },
  ]);
}

// Hotspots for the current scene, filtered to the ones that apply now.
function currentHotspots() {
  var all;
  if (S.scene === 'workshop') all = workshopHotspots();
  else if (S.scene === 'tower') all = towerHotspots();
  else if (S.scene === 'chime') all = chimeHotspots();
  else all = [];
  return all.filter(function (h) { return h.when(); });
}

// The bell rope pull: midnight strikes, the cuckoo flies out, we win.
function ringMidnight() {
  S.flags.bellRung = true;
  S.won = true;
  S.scene = 'win';
  S.cuckoo = 1;
  chimeSound('midnight');
  S.dialogue = {
    speaker: 'ANSELM',
    text: 'Listen, Nadia — twelve strokes, true as sunrise. The town clock strikes midnight, and the festival begins. You did it, apprentice.',
  };
}

// Anselm remembers: his line is chosen from the highest beat Nadia has
// reached, so talking to him again is never the same twice.
function talkToAnselm() {
  var line;
  if (S.flags.chimeSet) {
    line = 'The chime is set, the spring is wound — I taught you well, girl. Climb the tower and ring our midnight in. I will be listening from down here, proud as a peacock.';
  } else if (S.flags.springWound) {
    line = 'You wound the mainspring like a master, Nadia. Now the chime — my rhyme, remember? ' + RHYME.text;
  } else if (S.flags.handFitted) {
    line = 'The minute hand home again — you have a steady hand, child. The mainspring is next: the brass key, a firm turn, and do not be shy of it.';
  } else if (S.flags.gearFitted) {
    line = 'You oiled my gears, Nadia — I do not forget a kindness, and neither does this old wall. Now the clock itself: its minute hand is still missing.';
  } else if (S.flags.gearOiled) {
    line = 'Ah, the wall turns sweet again! My spare gear waits in the brass box on the shelf — fit it, and the clock will have its heartbeat back.';
  } else if (S.flags.handFound) {
    line = 'You found the minute hand! Sharp eyes. But the gear wall is rusted stiff — oil it before you fit anything, or you will strip the teeth.';
  } else {
    line = 'Nadia, my girl — the town clock must strike midnight for the Starlight Festival, and it has lost its minute hand. Find it, and mind Pip: he sits on everything important.';
  }
  say('ANSELM', line);
}
