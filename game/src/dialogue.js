// LOWTIDE — dialogue lines and Finn's memory.
// Every line the game can say lives here, so the story is re-readable
// from one file. Finn remembers what Mara did for him: his lines branch
// on the flags in the world state, never on a random roll.

var DIALOGUE = {
  intro: {
    speaker: 'Mara',
    text: 'The tide returns at dusk. One map, one coast — and it is disappearing under my feet.',
  },
  chartRead: {
    speaker: 'Tide chart',
    text: '"Low water 06:12. High water at dusk. The flats are walkable till the bell rings twice."',
  },
  chartAgain: {
    speaker: 'Mara',
    text: 'Dusk. That is when the sea takes the flats back. I must be quick — and I must be finished.',
  },
  inkwellTaken: {
    speaker: 'Mara',
    text: 'Ink, at last. A map is only a rumour without ink.',
  },
  compassTaken: {
    speaker: 'Mara',
    text: 'The brass compass — my grandfather’s. North is wherever this needle says it is.',
  },
  doorLocked: {
    speaker: 'Mara',
    text: 'The door sticks in the damp. One good shove… there. The flats are waiting.',
  },
  mapTooSoon: {
    speaker: 'Mara',
    text: 'The map is unfinished — a whole stretch of coast is still blank. I need the last fragment.',
  },
  rowboat: {
    speaker: 'Mara',
    text: 'Finn’s rowboat, high and dry. There’s an oil can wedged under the thwart — he’ll want this back.',
  },
  rowboatEmpty: {
    speaker: 'Mara',
    text: 'Nothing left in the boat but salt and a gull feather.',
  },
  nest: {
    speaker: 'Mara',
    text: 'A gull’s nest, lined with stolen shiny things. Something glints — but the gull is watching me.',
  },
  bellSilent: {
    speaker: 'Mara',
    text: 'The ferry bell. Its rope is stiff with rust — it will not ring until it is oiled.',
  },
  bellRings: {
    speaker: 'Old Finn',
    text: 'There she sings! The gulls always answer a bell — watch the sky, Mara.',
  },
  gullDropsKey: {
    speaker: 'Mara',
    text: 'A brass key, dropped from the sky! The gull must have stolen it from the tide-pool chest.',
  },
  chestLocked: {
    speaker: 'Mara',
    text: 'Locked tight, and the keyhole is shaped like a gull’s wing. I need the brass key.',
  },
  chestOpens: {
    speaker: 'Mara',
    text: 'The brass key turns. Inside: the last chart fragment, wrapped in oilcloth. The coast is almost whole.',
  },
  win: {
    speaker: 'Mara',
    text: 'The coast is charted. Every cove, every sandbar — drawn before the tide came home.',
  },
};

// Finn's greeting branches on what Mara has done for him. He remembers.
function finnLine(state) {
  if (state.flags.fragmentGot) {
    return {
      speaker: 'Old Finn',
      text: 'You found the fragment, then. Go on — finish that map, Mara. The tide waits for no cartographer.',
    };
  }
  if (state.flags.keyDropped) {
    return {
      speaker: 'Old Finn',
      text: 'The gull dropped your key, did it? That bird owes me three buttons and a wedding ring. Take it — the chest is yours.',
    };
  }
  if (state.flags.oilGiven) {
    return {
      speaker: 'Old Finn',
      text: 'You oiled my bell, Mara, and I do not forget a kindness. Ring it when you are ready — the gulls will answer.',
    };
  }
  if (state.flags.lanternNoted) {
    return {
      speaker: 'Old Finn',
      text: 'My lantern’s wick is drowned and my bell is rusted stiff. Oil the bell, Mara, and the flats will tell you their secrets.',
    };
  }
  return {
    speaker: 'Old Finn',
    text: 'Mara. The tide’s out and my boat’s stuck till it comes back. If you’re charting, mind the pools — the sea hides things in them.',
  };
}

// The one-line objective shown in the top bar; it follows the puzzle chain.
function objectiveLine(state) {
  if (state.won) return 'The coast is charted.';
  if (state.flags.fragmentGot) return 'Finish the map: use the fragment on the map in the hut.';
  if (state.flags.keyDropped) return 'Use the brass key on the tide-pool chest.';
  if (state.flags.oilGiven) return 'Ring the ferry bell — the gulls will answer.';
  if (state.flags.oilFound) return 'Give the oil can to Old Finn.';
  if (state.flags.inkTaken && state.flags.compassTaken) return 'Find oil for Finn’s bell — search the rowboat.';
  return 'Take the inkwell and the brass compass, then read the tide chart.';
}
