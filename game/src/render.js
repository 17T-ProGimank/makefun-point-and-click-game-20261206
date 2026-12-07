// THE CLOCKMAKER'S LAST CUCKOO — rendering.
// Everything is drawn in canvas code: layered painted scenes, big readable
// characters, glowing labelled hotspots, the dialogue bar and the satchel.
// One warm amber light (the great clock's face) is the focal point of the
// navy/teal night. drawGame(ctx, t) draws the whole frame from state S.

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxW) {
  var words = text.split(' ');
  var lines = [];
  var line = '';
  for (var i = 0; i < words.length; i++) {
    var test = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = words[i]; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function drawLabel(ctx, x, y, text) {
  ctx.font = 'bold 13px Georgia, serif';
  var w = ctx.measureText(text).width + 16;
  ctx.fillStyle = 'rgba(8,16,32,0.85)';
  rr(ctx, x - w / 2, y - 11, w, 22, 11);
  ctx.fill();
  ctx.strokeStyle = PALETTE.amber;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = PALETTE.amberGlow;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
}

// ---- Characters ---------------------------------------------------------

function drawNadia(ctx, x, y, facing, t, walking) {
  var bob = walking ? Math.sin(t * 12) * 3 : Math.sin(t * 2) * 1.5;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(facing, 1);
  // Dress: teal, flared, apron over it.
  ctx.fillStyle = PALETTE.nadiaDress;
  ctx.beginPath();
  ctx.moveTo(-26, 0); ctx.lineTo(-16, -95); ctx.lineTo(16, -95); ctx.lineTo(26, 0);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALETTE.nadiaApron;
  ctx.beginPath();
  ctx.moveTo(-14, -8); ctx.lineTo(-10, -88); ctx.lineTo(10, -88); ctx.lineTo(14, -8);
  ctx.closePath(); ctx.fill();
  // Arms.
  ctx.strokeStyle = '#e8b98f';
  ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-12, -82); ctx.lineTo(-26, -52); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(12, -82); ctx.lineTo(26, -52); ctx.stroke();
  // Head, hair bun, face.
  ctx.fillStyle = '#e8b98f';
  ctx.beginPath(); ctx.arc(0, -112, 17, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5a3d24';
  ctx.beginPath(); ctx.arc(0, -116, 17, Math.PI, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-13, -128, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1c2433';
  ctx.beginPath(); ctx.arc(6, -114, 2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(13, -114, 2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#a34a3a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(9, -105, 4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // Brass key on a ribbon at her waist.
  ctx.fillStyle = PALETTE.brassBright;
  ctx.fillRect(-2, -60, 4, 12);
  ctx.beginPath(); ctx.arc(0, -64, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawAnselm(ctx, x, y, facing, t) {
  var bob = Math.sin(t * 1.5 + 2) * 1.5;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(facing, 1);
  // Long violet coat.
  ctx.fillStyle = PALETTE.anselmCoat;
  ctx.beginPath();
  ctx.moveTo(-30, 0); ctx.lineTo(-20, -110); ctx.lineTo(20, -110); ctx.lineTo(30, 0);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(-20, -110, 40, 6);
  // Arms, one hand stroking his beard.
  ctx.strokeStyle = '#e8cfa8';
  ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-16, -96); ctx.lineTo(-28, -60); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(16, -96); ctx.lineTo(8, -78); ctx.stroke();
  // Head, tall hat, spectacles, white beard.
  ctx.fillStyle = '#e8cfa8';
  ctx.beginPath(); ctx.arc(0, -128, 18, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2e2438';
  ctx.fillRect(-20, -152, 40, 12);
  ctx.fillRect(-14, -178, 28, 28);
  ctx.fillStyle = PALETTE.brassBright;
  ctx.fillRect(-14, -152, 28, 3);
  // Beard.
  ctx.fillStyle = '#f0ead8';
  ctx.beginPath();
  ctx.moveTo(-15, -120); ctx.quadraticCurveTo(0, -82, 15, -120);
  ctx.quadraticCurveTo(0, -108, -15, -120);
  ctx.fill();
  // Spectacles.
  ctx.strokeStyle = PALETTE.brassBright; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(-7, -130, 6, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(8, -130, 6, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-1, -130); ctx.lineTo(2, -130); ctx.stroke();
  ctx.fillStyle = '#1c2433';
  ctx.beginPath(); ctx.arc(-7, -130, 2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(8, -130, 2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawPip(ctx, x, y, facing, t) {
  var tail = Math.sin(t * 3) * 8;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);
  // Tail.
  ctx.strokeStyle = PALETTE.catOrange; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-26, -8); ctx.quadraticCurveTo(-40, -26, -34, -40 + tail * 0.3); ctx.stroke();
  // Body, sitting.
  ctx.fillStyle = PALETTE.catOrange;
  ctx.beginPath(); ctx.ellipse(0, -14, 26, 16, 0, 0, Math.PI * 2); ctx.fill();
  // Head and ears.
  ctx.beginPath(); ctx.arc(22, -30, 13, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(12, -40); ctx.lineTo(15, -52); ctx.lineTo(21, -41); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(24, -42); ctx.lineTo(30, -53); ctx.lineTo(33, -41); ctx.closePath(); ctx.fill();
  // Face, closed happy eyes.
  ctx.strokeStyle = '#1c2433'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(18, -31, 3, Math.PI, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(27, -31, 3, Math.PI, Math.PI * 2); ctx.stroke();
  // Cream chest and stripes.
  ctx.fillStyle = PALETTE.cream;
  ctx.beginPath(); ctx.ellipse(14, -12, 10, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#a34a2a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-8, -26); ctx.lineTo(-8, -6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2, -28); ctx.lineTo(2, -8); ctx.stroke();
  ctx.restore();
}

// ---- Item icons (drawn, never images) ------------------------------------

function drawItemIcon(ctx, id, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.lineWidth = 2.5;
  if (id === 'key') {
    ctx.strokeStyle = PALETTE.brassBright; ctx.fillStyle = PALETTE.brassBright;
    ctx.beginPath(); ctx.arc(0, -6, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -6, 3, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.nightDeep; ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 1); ctx.lineTo(0, 16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(7, 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 15); ctx.lineTo(7, 15); ctx.stroke();
  } else if (id === 'oilcan') {
    ctx.fillStyle = PALETTE.brass; ctx.strokeStyle = PALETTE.brassBright;
    rr(ctx, -12, -6, 22, 18, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, -2); ctx.lineTo(18, -12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, -6); ctx.lineTo(-6, -12); ctx.stroke();
    ctx.fillStyle = PALETTE.amberGlow;
    ctx.beginPath(); ctx.arc(19, -13, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'gear') {
    ctx.fillStyle = PALETTE.brassBright; ctx.strokeStyle = PALETTE.brass;
    for (var i = 0; i < 8; i++) {
      var a = (i / 8) * Math.PI * 2;
      ctx.save(); ctx.rotate(a); ctx.fillRect(-2.5, -18, 5, 7); ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.nightDeep; ctx.fill();
  } else if (id === 'hand') {
    ctx.strokeStyle = PALETTE.brassBright; ctx.fillStyle = PALETTE.brassBright;
    ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(-3, -14); ctx.lineTo(0, -19); ctx.lineTo(3, -14); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(0, 14, 5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

// ---- Scenes ---------------------------------------------------------------

function drawStars(ctx, t, count, top) {
  ctx.fillStyle = '#f4ead0';
  for (var i = 0; i < count; i++) {
    var x = ((i * 173) % 1280);
    var y = ((i * 97) % top) + 48;
    var tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 0.8 + i));
    ctx.globalAlpha = tw;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
}

function drawGreatClock(ctx, cx, cy, r, t, fitted, wound) {
  // Amber glow behind the clock: the room's one warm light.
  var glow = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * 2.1);
  glow.addColorStop(0, 'rgba(242,181,68,0.45)');
  glow.addColorStop(1, 'rgba(242,181,68,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(cx - r * 2.1, cy - r * 2.1, r * 4.2, r * 4.2);
  // Case and face.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.beginPath(); ctx.arc(cx, cy, r + 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath(); ctx.arc(cx, cy, r + 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f8ecd0';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  // Numerals.
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (var i = 1; i <= 12; i++) {
    var a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(String(i), cx + Math.cos(a) * (r - 22), cy + Math.sin(a) * (r - 22));
  }
  // Hands: hour hand near twelve, minute hand only once fitted.
  var hourA = (-Math.PI / 2) - 0.12;
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(hourA) * r * 0.45, cy + Math.sin(hourA) * r * 0.45); ctx.stroke();
  if (fitted) {
    var minA = -Math.PI / 2 + (wound ? 0.05 : -0.35);
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(minA) * r * 0.72, cy + Math.sin(minA) * r * 0.72); ctx.stroke();
  } else {
    // The empty socket where the minute hand belongs.
    ctx.fillStyle = PALETTE.danger;
    ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
  // Cuckoo door under the face.
  ctx.fillStyle = PALETTE.wood;
  rr(ctx, cx - 26, cy + r + 16, 52, 40, 6); ctx.fill();
  ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 2; ctx.stroke();
  if (S.cuckoo > 0) {
    ctx.fillStyle = '#7a9cc6';
    ctx.beginPath(); ctx.arc(cx, cy + r + 26, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PALETTE.amber;
    ctx.beginPath(); ctx.moveTo(cx - 10, cy + r + 18); ctx.lineTo(cx - 16, cy + r + 8); ctx.lineTo(cx - 6, cy + r + 16); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 10, cy + r + 18); ctx.lineTo(cx + 16, cy + r + 8); ctx.lineTo(cx + 6, cy + r + 16); ctx.closePath(); ctx.fill();
  }
}

function drawGearWall(ctx, t) {
  // Three meshed gears on the left wall, turning once oiled.
  var gears = [
    { x: 130, y: 220, r: 52, teeth: 10, speed: 0.25 },
    { x: 205, y: 300, r: 38, teeth: 8, speed: -0.34 },
    { x: 120, y: 370, r: 30, teeth: 8, speed: 0.42 },
  ];
  for (var i = 0; i < gears.length; i++) {
    var g = gears[i];
    var missing = (i === 1 && !S.flags.gearFitted);
    ctx.save();
    ctx.translate(g.x, g.y);
    if (missing) { ctx.globalAlpha = 0.25; }
    else if (S.flags.gearOiled) ctx.rotate(t * g.speed);
    ctx.fillStyle = S.flags.gearOiled ? PALETTE.brassBright : '#8a6a3a';
    for (var k = 0; k < g.teeth; k++) {
      ctx.save(); ctx.rotate((k / g.teeth) * Math.PI * 2); ctx.fillRect(-4, -g.r - 8, 8, 10); ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, g.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PALETTE.tealDark;
    ctx.beginPath(); ctx.arc(0, 0, g.r * 0.35, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  if (!S.flags.gearFitted) {
    // The empty socket, dashed-free: a dark ring with a small amber label.
    ctx.strokeStyle = PALETTE.amber; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(205, 300, 40, 0, Math.PI * 2); ctx.stroke();
    drawLabel(ctx, 205, 258, 'missing gear');
  }
}

function drawWorkshop(ctx, t) {
  // Wall, floor, moon window.
  ctx.fillStyle = PALETTE.tealWall;
  ctx.fillRect(0, SCENE_TOP, CANVAS_W, SCENE_BOTTOM - SCENE_TOP);
  ctx.fillStyle = PALETTE.tealDark;
  for (var i = 0; i < 6; i++) ctx.fillRect(0, SCENE_TOP + 60 + i * 80, CANVAS_W, 3);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(0, 540, CANVAS_W, SCENE_BOTTOM - 540);
  ctx.fillStyle = PALETTE.wood;
  for (var f = 0; f < 12; f++) ctx.fillRect(f * 110, 540, 3, SCENE_BOTTOM - 540);
  // Moon window.
  ctx.fillStyle = PALETTE.nightDeep;
  ctx.beginPath(); ctx.arc(125, 125, 62, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = PALETTE.moon;
  ctx.beginPath(); ctx.arc(125, 125, 40, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e0d3ae';
  ctx.beginPath(); ctx.arc(112, 115, 8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(138, 135, 5, 0, Math.PI * 2); ctx.fill();
  // Shelves with jars, books and the brass spare box.
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(560, 270, 260, 10);
  ctx.fillRect(560, 190, 260, 10);
  var jarColors = ['#7a9cc6', '#c67a7a', '#8fbf8a', '#d9b45a'];
  for (var j = 0; j < 4; j++) {
    ctx.fillStyle = jarColors[j];
    rr(ctx, 575 + j * 52, 232, 34, 38, 6); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.fillRect(580 + j * 52, 236, 6, 28);
  }
  ctx.fillStyle = '#6a4a7a'; ctx.fillRect(600, 150, 14, 40);
  ctx.fillStyle = '#7a5a3a'; ctx.fillRect(618, 150, 14, 40);
  ctx.fillStyle = '#3a6a5a'; ctx.fillRect(636, 150, 14, 40);
  // Brass spare box (glows when the gear is still inside).
  ctx.fillStyle = S.flags.gearFound ? PALETTE.woodLight : PALETTE.brassBright;
  rr(ctx, 700, 150, 70, 40, 5); ctx.fill();
  ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 2; ctx.stroke();
  // Gear wall, workbench, great clock.
  drawGearWall(ctx, t);
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(210, 470, 320, 18);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(225, 488, 14, 52);
  ctx.fillRect(500, 488, 14, 52);
  // Workbench drawer (open once the hand is found).
  ctx.fillStyle = PALETTE.woodLight;
  ctx.fillRect(300, 488, 190, 44);
  ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 2; ctx.strokeRect(300, 488, 190, 44);
  if (S.flags.handFound) {
    ctx.fillStyle = PALETTE.tealDark;
    ctx.fillRect(310, 492, 170, 36);
    ctx.fillStyle = PALETTE.cream;
    ctx.font = '13px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('empty — the hand is found', 395, 514);
  } else {
    ctx.fillStyle = PALETTE.brassBright;
    ctx.beginPath(); ctx.arc(395, 510, 6, 0, Math.PI * 2); ctx.fill();
  }
  // Tools and springs scattered on the bench.
  ctx.strokeStyle = PALETTE.brassBright; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(240, 462); ctx.lineTo(280, 462); ctx.stroke();
  ctx.beginPath(); ctx.arc(470, 460, 8, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(490, 462, 6, 0, Math.PI * 2); ctx.stroke();
  // The great clock: the room's warm focal point.
  drawGreatClock(ctx, 1000, 300, 105, t, S.flags.handFitted, S.flags.springWound);
  // Stairs to the tower (appear once the chime is set).
  if (S.flags.chimeSet) {
    ctx.fillStyle = PALETTE.wood;
    for (var s = 0; s < 4; s++) ctx.fillRect(1180 - s * 4, 540 - s * 22, 100, 16);
    ctx.fillStyle = PALETTE.amberGlow;
    ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('▲ tower', 1230, 420);
  }
  // Characters.
  drawPip(ctx, S.pip.x, S.pip.y, S.pip.facing, t);
  drawAnselm(ctx, S.anselm.x, S.anselm.y, S.anselm.facing, t);
  var walking = S.nadia.walkTarget !== null;
  drawNadia(ctx, S.nadia.x, S.nadia.y, S.nadia.facing, t, walking);
}

function drawTower(ctx, t) {
  // Midnight rooftop: navy sky, moon, town lights below.
  ctx.fillStyle = PALETTE.night;
  ctx.fillRect(0, SCENE_TOP, CANVAS_W, SCENE_BOTTOM - SCENE_TOP);
  drawStars(ctx, t, 60, 300);
  ctx.fillStyle = PALETTE.moon;
  ctx.beginPath(); ctx.arc(1080, 130, 46, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e0d3ae';
  ctx.beginPath(); ctx.arc(1065, 120, 9, 0, Math.PI * 2); ctx.fill();
  // Rooftops and festival lights below.
  ctx.fillStyle = '#0a1220';
  for (var r = 0; r < 8; r++) {
    var rx = r * 165;
    ctx.beginPath();
    ctx.moveTo(rx, 592); ctx.lineTo(rx, 500); ctx.lineTo(rx + 80, 460); ctx.lineTo(rx + 165, 500); ctx.lineTo(rx + 165, 592);
    ctx.closePath(); ctx.fill();
  }
  var lightColors = ['#f2b544', '#e86a6a', '#7ac6a6', '#8aa8e8'];
  for (var l = 0; l < 40; l++) {
    ctx.fillStyle = lightColors[l % 4];
    ctx.globalAlpha = 0.6 + 0.4 * Math.abs(Math.sin(t * 2 + l));
    ctx.beginPath(); ctx.arc(40 + l * 31, 520 + ((l * 37) % 60), 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Bell frame and the great bell.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(500, 120, 280, 18);
  ctx.fillRect(520, 120, 16, 240);
  ctx.fillRect(744, 120, 16, 240);
  var swing = S.bellSwing * Math.sin(t * 2.2) * 0.12;
  ctx.save();
  ctx.translate(640, 138);
  ctx.rotate(swing);
  ctx.fillStyle = PALETTE.bellGold;
  ctx.beginPath();
  ctx.moveTo(-70, 0); ctx.quadraticCurveTo(-85, 110, -95, 130);
  ctx.lineTo(95, 130); ctx.quadraticCurveTo(85, 110, 70, 0);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a87c2e';
  ctx.fillRect(-95, 122, 190, 12);
  ctx.fillStyle = PALETTE.brassBright;
  ctx.beginPath(); ctx.arc(0, 146, 12, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // The rope, hanging to the floor.
  ctx.strokeStyle = '#d9c9a0'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(640, 150); ctx.lineTo(640, 520); ctx.stroke();
  ctx.fillStyle = '#d9c9a0';
  ctx.beginPath(); ctx.arc(640, 528, 10, 0, Math.PI * 2); ctx.fill();
  // Nadia on the rooftop.
  var walking = S.nadia.walkTarget !== null;
  drawNadia(ctx, S.nadia.x, S.nadia.y, S.nadia.facing, t, walking);
}

function drawChime(ctx, t) {
  // Close-up: the chime mechanism's brass plate and three rotary dials.
  ctx.fillStyle = PALETTE.tealDark;
  ctx.fillRect(0, SCENE_TOP, CANVAS_W, SCENE_BOTTOM - SCENE_TOP);
  ctx.fillStyle = PALETTE.woodDark;
  rr(ctx, 180, 90, 920, 440, 18); ctx.fill();
  ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 4; ctx.stroke();
  // The step-back button: a real painted button, not an empty box.
  ctx.fillStyle = PALETTE.wood;
  rr(ctx, 60, 60, 120, 50, 8); ctx.fill();
  ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = PALETTE.amberGlow;
  ctx.font = 'bold 20px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('← Back', 120, 92);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 26px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('THE CHIME MECHANISM', 640, 140);
  ctx.font = 'italic 18px Georgia, serif';
  ctx.fillStyle = PALETTE.amberGlow;
  ctx.fillText('Anselm\'s rhyme: “Three for the moon, seven for the stars, twelve for the midnight bell.”', 640, 172);
  var names = ['MOON', 'STAR', 'BELL'];
  var icons = ['☾', '★', '♪'];
  for (var i = 0; i < 3; i++) {
    var cx = 405 + i * 235;
    var cy = 310;
    // Dial plate.
    ctx.fillStyle = '#f8ecd0';
    ctx.beginPath(); ctx.arc(cx, cy, 78, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 5; ctx.stroke();
    var correct = S.dials[i] === [RHYME.moon, RHYME.star, RHYME.bell][i];
    if (correct) {
      ctx.strokeStyle = PALETTE.amber; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx, cy, 88, 0, Math.PI * 2); ctx.stroke();
    }
    // Number and icon.
    ctx.fillStyle = PALETTE.ink;
    ctx.font = 'bold 44px Georgia, serif';
    ctx.fillText(String(S.dials[i]), cx, cy - 4);
    ctx.font = '26px Georgia, serif';
    ctx.fillText(icons[i], cx, cy + 40);
    ctx.fillStyle = PALETTE.cream;
    ctx.font = 'bold 18px Georgia, serif';
    ctx.fillText(names[i] + ' DIAL', cx, cy + 112);
    ctx.font = '14px Georgia, serif';
    ctx.fillStyle = PALETTE.amberGlow;
    ctx.fillText('click to turn', cx, cy + 134);
  }
  if (S.flags.chimeSet) {
    ctx.fillStyle = PALETTE.amberGlow;
    ctx.font = 'bold 22px Georgia, serif';
    ctx.fillText('The chime sings true — three, seven, twelve!', 640, 500);
  }
}

function drawWin(ctx, t) {
  // Midnight: the clock strikes, the cuckoo is out, festival lights blaze.
  ctx.fillStyle = PALETTE.night;
  ctx.fillRect(0, SCENE_TOP, CANVAS_W, SCENE_BOTTOM - SCENE_TOP);
  drawStars(ctx, t, 80, 320);
  // Firework bursts.
  var bursts = [[300, 180, '#f2b544'], [950, 150, '#e86a6a'], [640, 120, '#7ac6a6']];
  for (var b = 0; b < bursts.length; b++) {
    var bx = bursts[b][0], by = bursts[b][1];
    ctx.strokeStyle = bursts[b][2];
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = 2;
    for (var k = 0; k < 10; k++) {
      var a = (k / 10) * Math.PI * 2 + t * 0.4;
      var rr2 = 26 + 10 * Math.sin(t * 2 + k);
      ctx.beginPath();
      ctx.moveTo(bx + Math.cos(a) * rr2 * 0.4, by + Math.sin(a) * rr2 * 0.4);
      ctx.lineTo(bx + Math.cos(a) * rr2, by + Math.sin(a) * rr2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  // Festival light strings across the rooftops.
  ctx.fillStyle = '#0a1220';
  ctx.fillRect(0, 500, CANVAS_W, 92);
  var lightColors = ['#f2b544', '#e86a6a', '#7ac6a6', '#8aa8e8'];
  for (var l = 0; l < 48; l++) {
    ctx.fillStyle = lightColors[l % 4];
    ctx.globalAlpha = 0.6 + 0.4 * Math.abs(Math.sin(t * 2 + l));
    ctx.beginPath(); ctx.arc(20 + l * 26, 516 + ((l * 29) % 40), 4.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // The great clock at midnight, cuckoo out, hands at twelve.
  drawGreatClock(ctx, 640, 300, 110, t, true, true);
  ctx.fillStyle = PALETTE.amberGlow;
  ctx.font = 'bold 30px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('MIDNIGHT — the town clock strikes twelve!', 640, 130);
  // Nadia and Anselm together under the clock.
  drawAnselm(ctx, 880, 540, -1, t);
  drawNadia(ctx, 400, 540, 1, t, false);
  drawPip(ctx, 520, 560, 1, t);
}

// ---- Chrome: top bar, hotspots, dialogue, satchel, tooltip ---------------

function drawTopBar(ctx) {
  ctx.fillStyle = PALETTE.nightDeep;
  ctx.fillRect(0, 0, CANVAS_W, TOP_BAR_H);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(0, TOP_BAR_H - 3, CANVAS_W, 3);
  ctx.fillStyle = PALETTE.amber;
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(currentAct(), 20, TOP_BAR_H / 2 + 1);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '16px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(currentObjective(), CANVAS_W - 20, TOP_BAR_H / 2 + 1);
}

function drawHotspotLabels(ctx, t) {
  var list = currentHotspots();
  var pulse = 0.55 + 0.35 * Math.sin(t * 3);
  for (var i = 0; i < list.length; i++) {
    var h = list[i];
    ctx.save();
    ctx.globalAlpha = pulse;
    ctx.strokeStyle = PALETTE.amberGlow;
    ctx.lineWidth = 2;
    rr(ctx, h.x, h.y, h.w, h.h, 12);
    ctx.stroke();
    ctx.restore();
    drawLabel(ctx, h.x + h.w / 2, h.y - 8, h.label);
  }
}

function drawDialogueBar(ctx) {
  if (!S.dialogue) return;
  ctx.fillStyle = 'rgba(8,16,32,0.94)';
  ctx.fillRect(0, DIALOGUE_TOP, CANVAS_W, DIALOGUE_H);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(0, DIALOGUE_TOP, CANVAS_W, 2);
  // Circular portrait.
  var colors = portraitColors(S.dialogue.speaker);
  ctx.fillStyle = colors.bg;
  ctx.beginPath(); ctx.arc(52, DIALOGUE_TOP + DIALOGUE_H / 2, 26, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = colors.trim; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = colors.face;
  ctx.beginPath(); ctx.arc(52, DIALOGUE_TOP + 30, 11, 0, Math.PI * 2); ctx.fill();
  if (S.dialogue.speaker === 'ANSELM') {
    ctx.fillStyle = colors.beard;
    ctx.beginPath(); ctx.moveTo(42, DIALOGUE_TOP + 34); ctx.quadraticCurveTo(52, DIALOGUE_TOP + 52, 62, DIALOGUE_TOP + 34); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2e2438';
    ctx.fillRect(40, DIALOGUE_TOP + 12, 24, 6);
  } else if (S.dialogue.speaker === 'PIP') {
    ctx.fillStyle = colors.bg;
    ctx.beginPath(); ctx.moveTo(44, DIALOGUE_TOP + 22); ctx.lineTo(46, DIALOGUE_TOP + 12); ctx.lineTo(51, DIALOGUE_TOP + 20); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(54, DIALOGUE_TOP + 20); ctx.lineTo(59, DIALOGUE_TOP + 12); ctx.lineTo(61, DIALOGUE_TOP + 22); ctx.closePath(); ctx.fill();
  } else {
    ctx.fillStyle = colors.beard;
    ctx.beginPath(); ctx.arc(52, DIALOGUE_TOP + 20, 11, Math.PI, Math.PI * 2); ctx.fill();
  }
  // Speaker in caps, then the line.
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PALETTE.amber;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText(S.dialogue.speaker, 92, DIALOGUE_TOP + 24);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '17px Georgia, serif';
  var lines = wrapText(ctx, S.dialogue.text, 1060);
  if (lines.length > 2) lines = lines.slice(0, 2);
  for (var i = 0; i < lines.length; i++) {
    ctx.fillText(lines[i], 92, DIALOGUE_TOP + 42 + i * 19);
  }
  ctx.fillStyle = PALETTE.amberGlow;
  ctx.font = 'italic 13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('click to continue ▸', CANVAS_W - 18, DIALOGUE_TOP + DIALOGUE_H - 10);
}

function drawSatchel(ctx) {
  ctx.fillStyle = '#0a1424';
  ctx.fillRect(0, SATCHEL_TOP, CANVAS_W, SATCHEL_H);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(0, SATCHEL_TOP, CANVAS_W, 2);
  ctx.fillStyle = PALETTE.amber;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('CLOCKMAKER\'S SATCHEL', 20, SATCHEL_TOP + SATCHEL_H / 2);
  var slots = satchelSlots();
  for (var i = 0; i < slots.length; i++) {
    var s = slots[i];
    var selected = S.selected === s.id;
    ctx.fillStyle = selected ? 'rgba(242,181,68,0.25)' : 'rgba(255,255,255,0.06)';
    rr(ctx, s.x, s.y, s.w, s.h, 8); ctx.fill();
    ctx.strokeStyle = selected ? PALETTE.amberGlow : PALETTE.brass;
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.stroke();
    drawItemIcon(ctx, s.id, s.x + 22, s.y + s.h / 2, 1);
    ctx.fillStyle = selected ? PALETTE.amberGlow : PALETTE.cream;
    ctx.font = (selected ? 'bold ' : '') + '13px Georgia, serif';
    ctx.fillText(ITEMS[s.id].name, s.x + 44, s.y + s.h / 2);
  }
  // The "Using: …" state, always visible when an item is armed.
  ctx.textAlign = 'right';
  if (S.selected) {
    ctx.fillStyle = PALETTE.amberGlow;
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText('Using: ' + ITEMS[S.selected].name, CANVAS_W - 20, SATCHEL_TOP + SATCHEL_H / 2);
  } else {
    ctx.fillStyle = 'rgba(245,233,200,0.55)';
    ctx.font = 'italic 14px Georgia, serif';
    ctx.fillText('Click an item, then click something to use it on.', CANVAS_W - 20, SATCHEL_TOP + SATCHEL_H / 2);
  }
}

function drawTooltip(ctx) {
  if (!S.tooltip || mouseX < 0) return;
  ctx.font = 'bold 13px Georgia, serif';
  var w = ctx.measureText(S.tooltip).width + 20;
  var x = Math.max(10, Math.min(CANVAS_W - w - 10, mouseX + 16));
  var y = Math.max(SCENE_TOP + 10, mouseY - 34);
  ctx.fillStyle = 'rgba(8,16,32,0.92)';
  rr(ctx, x, y, w, 26, 13); ctx.fill();
  ctx.strokeStyle = PALETTE.amber; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = PALETTE.amberGlow;
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(S.tooltip, x + 10, y + 14);
}

// ---- Frame ----------------------------------------------------------------

function drawGame(ctx, t) {
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  ctx.fillStyle = PALETTE.night;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  if (S.scene === 'workshop') drawWorkshop(ctx, t);
  else if (S.scene === 'tower') drawTower(ctx, t);
  else if (S.scene === 'chime') drawChime(ctx, t);
  else drawWin(ctx, t);
  if (S.scene !== 'win') drawHotspotLabels(ctx, t);
  drawTopBar(ctx);
  drawDialogueBar(ctx);
  drawSatchel(ctx);
  drawTooltip(ctx);
}
