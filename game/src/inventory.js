// LOWTIDE — the inventory strip and take/use/combine rules.
// The strip is always visible along the bottom of the screen. Clicking
// an item arms it ("use on" mode); clicking a hotspot while armed tries
// the item on that hotspot. Nothing combines with anything: every item
// has exactly one honest use, from the story.

var INV = {
  x: 16, y: CANVAS_H - 66, slot: 62, gap: 10, height: 56,
};

function inventorySlots() {
  return S.inventory.map(function (id, i) {
    return { id: id, x: INV.x + 150 + i * (INV.slot + INV.gap), y: INV.y, size: INV.slot };
  });
}

function slotAt(px, py) {
  var slots = inventorySlots();
  for (var i = 0; i < slots.length; i++) {
    var s = slots[i];
    if (px >= s.x && px <= s.x + s.size && py >= s.y && py <= s.y + s.size) return s;
  }
  return null;
}

function armItem(id) {
  S.selected = (S.selected === id) ? null : id;
  blipSoft();
}

// Draw one item's icon inside a slot: a small painted glyph per item.
function drawItemIcon(ctx, id, x, y, size) {
  var def = ITEM_DEFS[id];
  var c = size / 2;
  ctx.save();
  ctx.translate(x + c, y + c);
  if (id === 'inkwell') {
    ctx.fillStyle = def.color;
    ctx.beginPath(); ctx.moveTo(-12, 8); ctx.lineTo(-9, -8); ctx.lineTo(9, -8); ctx.lineTo(12, 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = def.accent;
    ctx.beginPath(); ctx.ellipse(0, -8, 10, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#f5ecd7'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(10, -6); ctx.quadraticCurveTo(18, -14, 14, -20); ctx.stroke();
  } else if (id === 'compass') {
    ctx.fillStyle = def.color;
    ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = def.accent;
    ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#b03a2a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(6, -7); ctx.stroke();
    ctx.strokeStyle = '#2b2620';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-5, 6); ctx.stroke();
  } else if (id === 'oilcan') {
    ctx.fillStyle = def.color;
    ctx.fillRect(-11, -4, 20, 15);
    ctx.beginPath(); ctx.moveTo(9, -2); ctx.lineTo(16, -10); ctx.lineTo(18, -6); ctx.lineTo(11, 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = def.accent;
    ctx.fillRect(-6, -10, 8, 6);
  } else if (id === 'key') {
    ctx.strokeStyle = def.color; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(-6, 0, 6, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(14, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(10, 5); ctx.moveTo(14, 0); ctx.lineTo(14, 5); ctx.stroke();
    ctx.fillStyle = def.accent;
    ctx.beginPath(); ctx.arc(-6, 0, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'fragment') {
    ctx.fillStyle = def.color;
    ctx.beginPath(); ctx.moveTo(-11, -9); ctx.lineTo(9, -11); ctx.lineTo(12, 8); ctx.lineTo(-8, 11); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = def.accent; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-7, 2); ctx.quadraticCurveTo(0, -4, 8, 3); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-4, 7); ctx.quadraticCurveTo(2, 4, 7, 7); ctx.stroke();
  }
  ctx.restore();
}

// The strip itself: label, slots, and the armed-item hint.
function drawInventory(ctx) {
  ctx.fillStyle = PALETTE.hud;
  ctx.fillRect(0, INV.y - 8, CANVAS_W, INV.height + 18);
  ctx.fillStyle = PALETTE.hudLine;
  ctx.fillRect(0, INV.y - 8, CANVAS_W, 2);
  ctx.fillStyle = PALETTE.text;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('Satchel', INV.x, INV.y + INV.height / 2);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = PALETTE.muted;
  ctx.fillText(S.inventory.length === 0 ? 'empty — take something' : S.inventory.length + (S.inventory.length === 1 ? ' item' : ' items'), INV.x, INV.y + INV.height / 2 + 20);

  var slots = inventorySlots();
  for (var i = 0; i < slots.length; i++) {
    var s = slots[i];
    var armed = S.selected === s.id;
    ctx.fillStyle = armed ? '#3d5a4a' : '#1d2f33';
    ctx.strokeStyle = armed ? PALETTE.amber : PALETTE.hudLine;
    ctx.lineWidth = armed ? 3 : 1.5;
    roundRect(ctx, s.x, s.y, s.size, s.size, 8);
    ctx.fill(); ctx.stroke();
    drawItemIcon(ctx, s.id, s.x + 5, s.y + 5, s.size - 10);
    ctx.fillStyle = PALETTE.text;
    ctx.font = '11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(ITEM_DEFS[s.id].name, s.x + s.size / 2, s.y + s.size + 12);
  }
  if (S.selected) {
    ctx.fillStyle = PALETTE.amber;
    ctx.font = 'italic 14px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('Using ' + ITEM_DEFS[S.selected].name + ' — click something to use it on (click again to put away)', CANVAS_W - 16, INV.y + INV.height / 2);
  } else {
    ctx.fillStyle = PALETTE.muted;
    ctx.font = 'italic 13px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('Click an object to pick it up · click it in your satchel to use it', CANVAS_W - 16, INV.y + INV.height / 2);
  }
  ctx.textAlign = 'left';
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
