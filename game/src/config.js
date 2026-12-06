// LOWTIDE: The Cartographer's Last Map — configuration.
// One place for every constant the game reads: canvas size, palette,
// scene geometry and the hotspot table. No logic lives here.

var CANVAS_W = 1280;
var CANVAS_H = 720;

// Dusk teal + lantern amber, the whole art voice of the game.
var PALETTE = {
  wallDark: '#16323a',
  wallLight: '#1f4a52',
  floorDark: '#3a2a1c',
  floorLight: '#5a4028',
  wood: '#6b4a2f',
  woodDark: '#4a3220',
  parchment: '#f2e3c2',
  parchmentDark: '#d9c49a',
  ink: '#2b2620',
  amber: '#ffb347',
  amberGlow: 'rgba(255, 179, 71, 0.55)',
  teal: '#2e7f8c',
  tealDeep: '#123a44',
  sea: '#1d5f6e',
  seaLight: '#3f9aa8',
  sand: '#c9a878',
  sandWet: '#8a6f4d',
  skyTop: '#2c4a6b',
  skyLow: '#e8905a',
  hud: '#101d22',
  hudLine: '#3d6b74',
  text: '#f5ecd7',
  muted: '#b9c9c4',
  danger: '#e2604d',
  ok: '#7fc98a',
};

// Hotspot verbs drive the cursor icon and the label chip.
var VERBS = {
  take: { icon: '✋', cursor: 'pointer', word: 'Take' },
  read: { icon: '👁', cursor: 'pointer', word: 'Read' },
  talk: { icon: '💬', cursor: 'pointer', word: 'Talk to' },
  walk: { icon: '🚶', cursor: 'pointer', word: 'Go to' },
  search: { icon: '🔍', cursor: 'pointer', word: 'Search' },
  use: { icon: '🔑', cursor: 'pointer', word: 'Use' },
};

// Hotspots per scene. x/y/w/h are canvas pixels; label is the chip text.
var HOTSPOTS = {
  hut: [
    { id: 'inkwell', x: 700, y: 470, w: 90, h: 70, label: 'Inkwell', verb: 'take' },
    { id: 'compass', x: 1010, y: 150, w: 110, h: 90, label: 'Brass compass', verb: 'take' },
    { id: 'chart', x: 250, y: 150, w: 150, h: 170, label: 'Tide chart', verb: 'read' },
    { id: 'door', x: 1120, y: 240, w: 110, h: 300, label: 'Door to the flats', verb: 'walk' },
    { id: 'map', x: 560, y: 430, w: 260, h: 130, label: 'Unfinished map', verb: 'use' },
  ],
  flats: [
    { id: 'finn', x: 830, y: 300, w: 120, h: 220, label: 'Old Finn', verb: 'talk' },
    { id: 'rowboat', x: 120, y: 470, w: 230, h: 130, label: 'Stranded rowboat', verb: 'search' },
    { id: 'chest', x: 560, y: 480, w: 130, h: 100, label: 'Tide-pool chest', verb: 'use' },
    { id: 'bell', x: 1010, y: 240, w: 90, h: 200, label: 'Ferry bell', verb: 'use' },
    { id: 'nest', x: 150, y: 240, w: 130, h: 90, label: "Gull's nest", verb: 'search' },
  ],
};

// Where Mara stands when a scene opens, and where she walks to use a hotspot.
var MARA_START = { hut: { x: 430, y: 560 }, flats: { x: 300, y: 560 } };
var MARA_USE_SPOT = {
  inkwell: { x: 690, y: 560 }, compass: { x: 1000, y: 560 },
  chart: { x: 330, y: 560 }, door: { x: 1130, y: 560 },
  map: { x: 690, y: 560 }, finn: { x: 800, y: 560 },
  rowboat: { x: 260, y: 560 }, chest: { x: 600, y: 560 },
  bell: { x: 990, y: 560 }, nest: { x: 220, y: 560 },
};

// Inventory item definitions: id, display name, and the colour its icon is drawn in.
var ITEM_DEFS = {
  inkwell: { name: 'Inkwell', color: '#2b2620', accent: '#7fc9d9' },
  compass: { name: 'Brass compass', color: '#c9973f', accent: '#f5ecd7' },
  oilcan: { name: 'Oil can', color: '#5a6b52', accent: '#ffb347' },
  key: { name: 'Brass key', color: '#c9973f', accent: '#ffe9a8' },
  fragment: { name: 'Chart fragment', color: '#f2e3c2', accent: '#2e7f8c' },
};
