// THE CLOCKMAKER'S LAST CUCKOO — inventory (the Clockmaker's Satchel).
// The satchel strip along the bottom always shows what Nadia carries.
// Click an item to arm it ("Using: Brass Key"); click it again, or press
// Esc, to put it away. Using an item on a hotspot is how the puzzles work.

function selectItem(id) {
  if (S.selected === id) S.selected = null;
  else S.selected = id;
  chimeSound('select');
}

function clearSelection() { S.selected = null; }

// Where each carried item sits in the satchel strip, left to right.
function satchelSlots() {
  var slots = [];
  var x = 250;
  for (var i = 0; i < S.inventory.length; i++) {
    slots.push({ id: S.inventory[i], x: x, y: SATCHEL_TOP + 8, w: 112, h: 48 });
    x += 120;
  }
  return slots;
}

// The item under a click in the satchel strip, or null.
function itemAt(px, py) {
  var slots = satchelSlots();
  for (var i = 0; i < slots.length; i++) {
    var s = slots[i];
    if (px >= s.x && px <= s.x + s.w && py >= s.y && py <= s.y + s.h) return s.id;
  }
  return null;
}
