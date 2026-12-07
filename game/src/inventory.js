// inventory.js — the inventory strip: what Lyra carries, arming an item,
// and the take/use rules that keep puzzles story-chained.
(function (global) {
  'use strict';

  var MAX_SLOTS = 6;

  function createInventory() {
    return { items: [], armed: null };
  }

  function has(inv, id) {
    return inv.items.indexOf(id) !== -1;
  }

  function add(inv, id) {
    if (has(inv, id) || inv.items.length >= MAX_SLOTS) return false;
    inv.items.push(id);
    return true;
  }

  function remove(inv, id) {
    var i = inv.items.indexOf(id);
    if (i === -1) return false;
    inv.items.splice(i, 1);
    if (inv.armed === id) inv.armed = null;
    return true;
  }

  // Click an item in the strip: arm it ("Using: Brass Key"), click again to put it away.
  function toggleArm(inv, id) {
    if (!has(inv, id)) return;
    inv.armed = inv.armed === id ? null : id;
  }

  // Esc puts the armed item away.
  function disarm(inv) {
    inv.armed = null;
  }

  // Where each slot sits on the 1280x720 canvas (bottom strip).
  function slotRect(index) {
    var x = 150 + index * 108;
    var y = global.CONFIG.H - global.CONFIG.HUD_H + 14;
    return { x: x, y: y, w: 96, h: 68 };
  }

  function slotAt(inv, px, py) {
    for (var i = 0; i < inv.items.length; i++) {
      var r = slotRect(i);
      if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return inv.items[i];
    }
    return null;
  }

  global.INVENTORY = {
    createInventory: createInventory, has: has, add: add, remove: remove,
    toggleArm: toggleArm, disarm: disarm, slotRect: slotRect, slotAt: slotAt,
  };
})(window);
