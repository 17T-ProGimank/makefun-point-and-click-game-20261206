// config.js — constants, palette, and the hotspot definitions for
// THE ASTRONOMER'S LAST COMET. One job: describe the game world.
(function (global) {
  'use strict';

  var W = 1280;
  var H = 720;
  var HUD_H = 96;          // inventory strip height
  var DIALOG_H = 84;       // dialogue box height above the inventory
  var PLAY_H = H - HUD_H;  // top of the inventory strip

  var PALETTE = {
    night: '#0b1030',
    nightDeep: '#060a20',
    wall: '#1b2450',
    wallDark: '#141a3d',
    wood: '#6b4a2f',
    woodDark: '#4a3220',
    woodLight: '#8a6238',
    brass: '#d9a441',
    brassLight: '#f2c96b',
    brassDark: '#8a6420',
    teal: '#35d0c5',
    tealDim: '#1d8f88',
    gold: '#ffd97a',
    goldDeep: '#e8b64c',
    star: '#fff6d8',
    parchment: '#f3e2b3',
    parchmentDark: '#d9c48d',
    ink: '#2a2118',
    lyraCoat: '#2c4a8f',
    lyraCoatDark: '#1d3266',
    ivoRobe: '#5d3a7a',
    ivoRobeDark: '#3f2760',
    dialogueBg: 'rgba(8, 12, 34, 0.92)',
    hotspotGlow: 'rgba(255, 217, 122, 0.85)',
  };

  // Hotspot: { id, label, verb, cursor, rect:[x,y,w,h], scene }
  // verb: 'look' | 'use' | 'talk' | 'take' | 'go'
  // cursor: 'eye' | 'hand' | 'talk' | 'walk'
  var HOTSPOTS = {
    observatory: [
      { id: 'telescope', label: 'The Great Telescope', verb: 'look', cursor: 'eye', rect: [700, 180, 330, 330] },
      { id: 'orrery', label: 'The Brass Orrery', verb: 'use', cursor: 'hand', rect: [120, 380, 260, 150] },
      { id: 'chart', label: 'Star Chart of 1856', verb: 'look', cursor: 'eye', rect: [470, 120, 190, 150] },
      { id: 'drawer', label: 'Telescope Drawer', verb: 'use', cursor: 'hand', rect: [940, 470, 130, 80] },
      { id: 'key', label: 'Brass Key', verb: 'take', cursor: 'hand', rect: [330, 470, 60, 60] },
      { id: 'shard', label: 'Comet Shard', verb: 'take', cursor: 'hand', rect: [660, 560, 60, 44] },
      { id: 'terraceDoor', label: 'To the Terrace', verb: 'go', cursor: 'walk', rect: [60, 240, 110, 240] },
    ],
    terrace: [
      { id: 'ivo', label: 'Master Ivo', verb: 'talk', cursor: 'talk', rect: [300, 220, 180, 300] },
      { id: 'sable', label: 'Sable, the Clockwork Starling', verb: 'look', cursor: 'eye', rect: [880, 380, 130, 110] },
      { id: 'comet', label: 'The Comet', verb: 'look', cursor: 'eye', rect: [560, 60, 320, 130] },
      { id: 'observatoryDoor', label: 'Back Inside', verb: 'go', cursor: 'walk', rect: [60, 240, 110, 240] },
    ],
    orrery: [
      { id: 'ringMoon', label: 'Moon Ring', verb: 'use', cursor: 'hand', rect: [440, 150, 400, 130] },
      { id: 'ringStars', label: 'Star Ring', verb: 'use', cursor: 'hand', rect: [440, 300, 400, 130] },
      { id: 'ringBell', label: 'Midnight Bell Ring', verb: 'use', cursor: 'hand', rect: [440, 450, 400, 110] },
      { id: 'chartComet', label: 'Chart the Comet', verb: 'use', cursor: 'hand', rect: [980, 180, 220, 120] },
      { id: 'leaveOrrery', label: 'Step Back', verb: 'go', cursor: 'walk', rect: [60, 240, 110, 240] },
    ],
  };

  // The rhyme Master Ivo teaches: the orrery's three answers.
  var ORRERY_ANSWER = { moon: 3, stars: 7, bell: 12 };

  var ITEMS = {
    key:    { id: 'key',    name: 'Brass Key',   blurb: 'Cold, heavy, and cut for one lock only.' },
    shard:  { id: 'shard',  name: 'Comet Shard', blurb: 'A sliver of sky that fell burning.' },
    oil:    { id: 'oil',    name: 'Oil Can',     blurb: 'Clockwork oil, thin as starlight.' },
    starmap:{ id: 'starmap',name: 'Star Map',    blurb: 'The fallen map Sable fetched from the roof.' },
  };

  global.CONFIG = {
    W: W, H: H, HUD_H: HUD_H, DIALOG_H: DIALOG_H, PLAY_H: PLAY_H,
    PALETTE: PALETTE, HOTSPOTS: HOTSPOTS, ORRERY_ANSWER: ORRERY_ANSWER, ITEMS: ITEMS,
  };
})(window);
