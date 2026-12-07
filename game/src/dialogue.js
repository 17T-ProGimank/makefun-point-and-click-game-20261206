// dialogue.js — every spoken line in THE ASTRONOMER'S LAST COMET,
// plus Master Ivo's memory: what he says depends on what Lyra has done.
(function (global) {
  'use strict';

  var LINES = {
    intro: 'Lyra: Tonight the comet returns — once in seventy years. Before dawn, I must chart it.',
    chartRead: 'Lyra: "The comet of 1856 returns tonight, and only tonight." Seventy years — and it chose my watch.',
    chartAgain: 'Lyra: The old chart marks the comet\'s path across the Swan. Tonight it flies true.',
    drawerClosed: 'Lyra: The telescope drawer is stuck fast. Something inside rattles when I shake it.',
    drawerOpen: 'Lyra: The drawer gives way — an oil can, still half full. Master Ivo will want this.',
    keyTake: 'Lyra: A brass key, warm from the lamp. It fits the orrery, I would bet my satchel on it.',
    shardTake: 'Lyra: A shard of the comet itself, cool as river water. It hums against my palm.',
    telescopeEmpty: 'Lyra: The telescope points at empty sky. The comet is out there — the gears just won\'t turn.',
    telescopeSwung: 'Lyra: There it is! The comet, bright as a struck match, sliding past the Swan.',
    orreryLocked: 'Lyra: The orrery is locked. Its keyhole is shaped like a tiny crescent moon.',
    orreryUnlock: 'Lyra: The brass key turns. The orrery wakes, rings trembling like held breath.',
    ringTurn: 'Lyra: The ring clicks into place.',
    ringsAligned: 'Lyra: The rings lock — and the comet\'s path burns bright across the brass!',
    chartCometEarly: 'Lyra: Not yet. The rings must point true before I can chart anything.',
    win: 'Lyra: The comet is charted. Seventy years from now, someone will read my name under it.',
    sableIdle: 'Sable the starling ticks softly, wings folded, waiting for a reason to fly.',
    sableFetch: 'Sable bursts into the night — and returns with the fallen star-map in her beak!',
    cometLook: 'Lyra: The comet hangs over the terrace like a lantern someone forgot to put out.',
    wrongItem: 'Lyra: That won\'t work here. The story has to be followed, not forced.',
    oilGiven: 'Master Ivo: "Oil! Bless your sharp eyes, child. Watch now — the old clockwork still remembers."',
    shardShown: 'Master Ivo: "A comet shard... then the last chart fragment fell where the star-map says: by the Swan\'s wing."',
  };

  // Ivo remembers: his greeting changes as Lyra's work advances.
  function ivoGreeting(state) {
    if (state.flags.charted) return 'Master Ivo: "You did it, Lyra. The comet is charted — and your name rides with it."';
    if (state.flags.ringsAligned) return 'Master Ivo: "The orrery sings! Go — chart the comet before the light takes it."';
    if (state.flags.telescopeSwung) return 'Master Ivo: "The telescope found it, thanks to you. Now the orrery — three, seven, twelve. Mind the rhyme."';
    if (state.flags.ivoOiled) return 'Master Ivo: "The clockwork hums again. Ask me about the rings, child — I wrote the rhyme myself."';
    if (state.inventory.indexOf('oil') !== -1) return 'Master Ivo: "Is that oil in your hand? The clockwork has been dry for a decade — give it here, and watch."';
    if (state.flags.chartRead) return 'Master Ivo: "So you read the old chart. Seventy years, Lyra — the sky does not wait for slow apprentices."';
    return 'Master Ivo: "Lyra. The comet comes tonight, and the telescope gears are dry as bone. Find me oil, child."';
  }

  // The rhyme Ivo teaches — his own words, the orrery's secret.
  var RHYME = 'Master Ivo: "Three turns for the moon, seven for the stars, twelve for the midnight bell — that is how the comet is caught."';

  global.DIALOGUE = { LINES: LINES, ivoGreeting: ivoGreeting, RHYME: RHYME };
})(window);
