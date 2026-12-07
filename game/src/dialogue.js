// THE CLOCKMAKER'S LAST CUCKOO — dialogue.
// One line at a time in a full-width bottom bar: speaker name in caps,
// a circular portrait, and "click to continue". The game never queues
// dialogue: a new line replaces the old one, and any click moves on.

var DIALOGUE = {
  intro: {
    speaker: 'ANSELM',
    text: 'Nadia, my girl — the town clock must strike midnight for the Starlight Festival, and it has lost its minute hand. Find it, and mind Pip: he sits on everything important.',
  },
  gearWallRemembered: {
    speaker: 'ANSELM',
    text: 'You oiled my gears, Nadia — I do not forget a kindness, and neither does this old wall. Now the clock itself: its minute hand is still missing.',
  },
  rhymeTaught: {
    speaker: 'ANSELM',
    text: 'Now the chime, girl. Remember my rhyme: Three for the moon, seven for the stars, twelve for the midnight bell.',
  },
  chimeSet: {
    speaker: 'NADIA',
    text: 'Three… seven… twelve — the chime mechanism sings! The rhyme was right. The clock is ready for midnight.',
  },
  win: {
    speaker: 'ANSELM',
    text: 'Listen, Nadia — twelve strokes, true as sunrise. The town clock strikes midnight, and the festival begins. You did it, apprentice.',
  },
  pipPurr: {
    speaker: 'PIP',
    text: 'Pip purrs, tail high, and bats a loose screw across the bench — moral support, clockmaker style.',
  },
};

// Show a dialogue line. speaker is shown in caps; text is the line.
function say(speaker, text) {
  S.dialogue = { speaker: speaker, text: text };
}

// Advance (and clear) the current line. Returns true when a line was showing.
function advanceDialogue() {
  if (!S.dialogue) return false;
  S.dialogue = null;
  return true;
}

// Portrait colours per speaker, for the circular portrait in the bar.
function portraitColors(speaker) {
  if (speaker === 'ANSELM') return { bg: '#4a3a5e', face: '#e8cfa8', beard: '#f0ead8', trim: '#c9973f' };
  if (speaker === 'PIP') return { bg: '#d98a3d', face: '#d98a3d', beard: '#f5e9c8', trim: '#5a3d24' };
  return { bg: '#2e6f6a', face: '#e8b98f', beard: '#5a3d24', trim: '#f2b544' };
}
