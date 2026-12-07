// THE CLOCKMAKER'S LAST CUCKOO — configuration.
// One place for every number the rest of the game shares: canvas size,
// layout bands, palette and the chime rhyme's answer.
var CANVAS_W = 1280;
var CANVAS_H = 720;

// Layout bands (top to bottom): top bar, scene, dialogue, satchel.
var TOP_BAR_H = 44;
var SCENE_TOP = TOP_BAR_H;
var SCENE_BOTTOM = 592;
var DIALOGUE_TOP = 592;
var DIALOGUE_H = 64;
var SATCHEL_TOP = 656;
var SATCHEL_H = 64;

// Palette: deep navy/teal night, one warm amber light as the focal point.
var PALETTE = {
  night: '#0d1626',
  nightDeep: '#081020',
  tealWall: '#14333a',
  tealDark: '#0f2830',
  wood: '#5a3d24',
  woodDark: '#3e2a17',
  woodLight: '#7a5732',
  brass: '#c9973f',
  brassBright: '#e8b95a',
  amber: '#f2b544',
  amberGlow: '#ffd97a',
  cream: '#f5e9c8',
  ink: '#1c2433',
  paper: '#efe3c2',
  nadiaDress: '#2e6f6a',
  nadiaApron: '#e8dcc0',
  anselmCoat: '#4a3a5e',
  catOrange: '#d98a3d',
  moon: '#f4ead0',
  bellGold: '#d9a441',
  danger: '#c65a4a',
};

// The rhyme Anselm teaches Nadia, and the dial positions it means.
var RHYME = {
  moon: 3,
  star: 7,
  bell: 12,
  text: 'Three for the moon, seven for the stars, twelve for the midnight bell.',
};

// Puzzle order, as story beats. Each beat names the flag it sets.
var BEATS = [
  'handFound',   // minute hand from the workbench drawer
  'gearOiled',   // gear wall oiled with the oil can
  'gearFitted',  // replacement gear fitted to the wall
  'handFitted',  // minute hand fitted to the great clock
  'springWound', // mainspring wound with the brass key
  'chimeSet',    // chime dials set from Anselm's rhyme
  'bellRung',    // bell rope pulled at midnight
];

// Walk speed in pixels per second.
var WALK_SPEED = 260;
// How close Nadia must stand before she acts on a hotspot.
var ACT_REACH = 26;
