// LOWTIDE — canvas painting: both scenes, the characters, the HUD.
// Everything is drawn in code (canvas 2D, no external assets). Each
// scene has one clear focal point: the map desk in the hut, the ferry
// bell on the flats. Characters read by silhouette: Mara's wide-brim
// hat and satchel, Finn's long coat and beard.

function drawGame(ctx, t) {
  if (S.scene === 'win') { drawWinScreen(ctx, t); return; }
  if (S.scene === 'hut') drawHut(ctx, t);
  else drawFlats(ctx, t);
  drawMara(ctx, t);
  drawHotspotGlows(ctx, t);
  drawTopBar(ctx);
  drawDialogueBox(ctx);
  drawInventory(ctx);
  drawCursorLabel(ctx);
}

// ---------- the hut ----------

function drawHut(ctx, t) {
  var wall = ctx.createLinearGradient(0, 0, 0, 640);
  wall.addColorStop(0, PALETTE.wallLight);
  wall.addColorStop(1, PALETTE.wallDark);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, CANVAS_W, 640);

  // Window: the dusk sea outside, Mara's reason for being here.
  ctx.fillStyle = '#0e2430';
  ctx.fillRect(70, 90, 170, 200);
  var sky = ctx.createLinearGradient(0, 90, 0, 290);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(1, PALETTE.skyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(80, 100, 150, 180);
  ctx.fillStyle = PALETTE.sea;
  ctx.fillRect(80, 220, 150, 60);
  ctx.fillStyle = '#f5ecd7';
  ctx.beginPath(); ctx.arc(195, 130, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5a4028'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(155, 100); ctx.lineTo(155, 280); ctx.moveTo(80, 190); ctx.lineTo(230, 190); ctx.stroke();
  ctx.strokeStyle = PALETTE.woodDark; ctx.lineWidth = 8;
  ctx.strokeRect(70, 90, 170, 200);

  // Tide chart on the wall — a poster with wavy tide lines.
  ctx.fillStyle = PALETTE.parchment;
  ctx.fillRect(250, 150, 150, 170);
  ctx.strokeStyle = PALETTE.woodDark; ctx.lineWidth = 4;
  ctx.strokeRect(250, 150, 150, 170);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 16px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('TIDE CHART', 325, 178);
  ctx.strokeStyle = PALETTE.teal; ctx.lineWidth = 3;
  ctx.beginPath();
  for (var x = 0; x <= 130; x += 4) {
    var y = 230 + Math.sin(x / 18) * 22;
    if (x === 0) ctx.moveTo(260 + x, y); else ctx.lineTo(260 + x, y);
  }
  ctx.stroke();
  ctx.font = '12px Georgia, serif'; ctx.fillStyle = PALETTE.ink;
  ctx.fillText('low 06:12', 295, 285);
  ctx.fillText('HIGH AT DUSK', 330, 305);

  // Shelf with the brass compass, top right.
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(990, 230, 150, 14);
  if (!S.flags.compassTaken) {
    ctx.fillStyle = '#c9973f';
    ctx.beginPath(); ctx.arc(1065, 200, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f5ecd7';
    ctx.beginPath(); ctx.arc(1065, 200, 20, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#b03a2a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(1065, 200); ctx.lineTo(1078, 188); ctx.stroke();
    ctx.strokeStyle = '#2b2620';
    ctx.beginPath(); ctx.moveTo(1065, 200); ctx.lineTo(1055, 210); ctx.stroke();
  }

  // Door to the flats, right wall.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(1120, 240, 110, 300);
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(1130, 250, 90, 290);
  ctx.fillStyle = '#c9973f';
  ctx.beginPath(); ctx.arc(1205, 400, 7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark; ctx.lineWidth = 3;
  ctx.strokeRect(1130, 250, 90, 290);

  // Hanging lantern: the warm light of the hut.
  var flick = 0.85 + Math.sin(t * 3) * 0.06;
  var glow = ctx.createRadialGradient(640, 120, 10, 640, 120, 260);
  glow.addColorStop(0, 'rgba(255, 179, 71, ' + (0.35 * flick) + ')');
  glow.addColorStop(1, 'rgba(255, 179, 71, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(380, 0, 520, 380);
  ctx.strokeStyle = '#2b2620'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(640, 0); ctx.lineTo(640, 80); ctx.stroke();
  ctx.fillStyle = '#2b2620';
  ctx.fillRect(622, 80, 36, 44);
  ctx.fillStyle = PALETTE.amber;
  ctx.fillRect(628, 88, 24, 28);

  // Floorboards.
  ctx.fillStyle = PALETTE.floorDark;
  ctx.fillRect(0, 540, CANVAS_W, 100);
  ctx.strokeStyle = PALETTE.floorLight; ctx.lineWidth = 2;
  for (var fx = 0; fx < CANVAS_W; fx += 90) {
    ctx.beginPath(); ctx.moveTo(fx, 540); ctx.lineTo(fx, 640); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(0, 590); ctx.lineTo(CANVAS_W, 590); ctx.stroke();

  // The map desk — the focal point. The unfinished map, the inkwell.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(540, 500, 300, 18);
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(550, 518, 16, 90);
  ctx.fillRect(814, 518, 16, 90);
  ctx.fillStyle = PALETTE.parchment;
  ctx.beginPath();
  ctx.moveTo(570, 440); ctx.lineTo(820, 440); ctx.lineTo(810, 505); ctx.lineTo(580, 505);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PALETTE.parchmentDark; ctx.lineWidth = 2;
  ctx.stroke();
  // Coastline drawn so far — and the blank stretch waiting for the fragment.
  ctx.strokeStyle = PALETTE.teal; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(585, 495); ctx.quadraticCurveTo(640, 450, 690, 480);
  ctx.quadraticCurveTo(720, 495, 745, 470);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'italic 13px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText('the disappearing coast', 600, 462);
  if (S.flags.fragmentGot) {
    ctx.strokeStyle = PALETTE.teal;
    ctx.beginPath();
    ctx.moveTo(745, 470); ctx.quadraticCurveTo(780, 450, 800, 478);
    ctx.stroke();
    ctx.fillStyle = PALETTE.danger;
    ctx.font = 'bold 12px Georgia, serif';
    ctx.fillText('✦ last fragment fits here', 700, 500);
  } else {
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = PALETTE.danger; ctx.lineWidth = 2;
    ctx.strokeRect(748, 448, 58, 40);
    ctx.setLineDash([]);
    ctx.fillStyle = PALETTE.danger;
    ctx.font = 'bold 12px Georgia, serif';
    ctx.fillText('? blank', 752, 500);
  }
  // Inkwell on the desk.
  if (!S.flags.inkTaken) {
    ctx.fillStyle = '#2b2620';
    ctx.beginPath(); ctx.moveTo(700, 505); ctx.lineTo(704, 482); ctx.lineTo(726, 482); ctx.lineTo(730, 505); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7fc9d9';
    ctx.beginPath(); ctx.ellipse(715, 482, 11, 3, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Quill.
  ctx.strokeStyle = '#f5ecd7'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(760, 500); ctx.quadraticCurveTo(780, 470, 775, 455); ctx.stroke();
}

// ---------- the tidal flats ----------

function drawFlats(ctx, t) {
  var sky = ctx.createLinearGradient(0, 0, 0, 420);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(0.6, '#7a6a7d');
  sky.addColorStop(1, PALETTE.skyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_W, 420);
  // Low sun.
  ctx.fillStyle = '#ffd9a0';
  ctx.beginPath(); ctx.arc(1050, 330, 46, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255, 217, 160, 0.35)';
  ctx.beginPath(); ctx.arc(1050, 330, 80, 0, Math.PI * 2); ctx.fill();
  // Sea band with slow tide lines.
  ctx.fillStyle = PALETTE.sea;
  ctx.fillRect(0, 360, CANVAS_W, 90);
  ctx.strokeStyle = PALETTE.seaLight; ctx.lineWidth = 3;
  for (var i = 0; i < 3; i++) {
    var wy = 380 + i * 22;
    ctx.beginPath();
    for (var x = 0; x <= CANVAS_W; x += 20) {
      var y = wy + Math.sin(x / 90 + t * 0.8 + i) * 4;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // Wet sand.
  ctx.fillStyle = PALETTE.sand;
  ctx.fillRect(0, 450, CANVAS_W, 190);
  ctx.fillStyle = PALETTE.sandWet;
  ctx.beginPath(); ctx.ellipse(640, 560, 560, 60, 0, 0, Math.PI * 2); ctx.fill();

  // Stranded rowboat, left.
  ctx.fillStyle = '#7a4a2c';
  ctx.beginPath();
  ctx.moveTo(120, 520); ctx.lineTo(350, 520); ctx.lineTo(320, 580); ctx.lineTo(150, 580);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5a3420';
  ctx.fillRect(150, 545, 170, 10);
  ctx.fillStyle = '#8a5a34';
  ctx.fillRect(210, 505, 50, 14);
  if (!S.flags.oilFound) {
    ctx.fillStyle = '#5a6b52';
    ctx.fillRect(255, 500, 26, 20);
    ctx.fillStyle = PALETTE.amber;
    ctx.fillRect(262, 492, 10, 8);
  }

  // Tide pool with the chest, centre.
  var pool = ctx.createRadialGradient(625, 520, 10, 625, 520, 90);
  pool.addColorStop(0, '#7fd4de');
  pool.addColorStop(1, '#2e7f8c');
  ctx.fillStyle = pool;
  ctx.beginPath(); ctx.ellipse(625, 520, 110, 42, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#f5ecd7'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(625, 520, 110, 42, 0, 0, Math.PI * 2); ctx.stroke();
  // The chest.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(585, 470, 80, 46);
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(585, 470, 80, 14);
  ctx.fillStyle = '#c9973f';
  ctx.fillRect(620, 486, 10, 16);
  if (S.flags.chestOpen) {
    ctx.fillStyle = '#3a2a1c';
    ctx.fillRect(585, 448, 80, 14);
    ctx.fillStyle = 'rgba(255, 233, 168, 0.9)';
    ctx.beginPath(); ctx.moveTo(600, 470); ctx.lineTo(650, 470); ctx.lineTo(640, 440); ctx.lineTo(610, 440); ctx.closePath(); ctx.fill();
  }

  // Gull's nest on a rock, left.
  ctx.fillStyle = '#6b6b66';
  ctx.beginPath(); ctx.ellipse(215, 300, 70, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a7a4d'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(215, 292, 55, 14, 0, 0, Math.PI * 2); ctx.stroke();
  // The gull, circling — it carries the key until the bell rings.
  var gx = S.gull.x + Math.sin(t * 0.7) * 120;
  var gy = S.gull.y + Math.cos(t * 0.5) * 24;
  ctx.fillStyle = '#f5f5f0';
  ctx.beginPath(); ctx.ellipse(gx, gy, 22, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(gx - 18, gy - 6, 14, 5, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(gx + 18, gy - 6, 14, 5, 0.5, 0, Math.PI * 2); ctx.fill();
  if (S.gull.hasKey) {
    ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(gx - 4, gy + 8); ctx.lineTo(gx + 8, gy + 16); ctx.stroke();
    ctx.beginPath(); ctx.arc(gx - 5, gy + 9, 3, 0, Math.PI * 2); ctx.stroke();
  }

  // Ferry bell post — the focal point of the flats.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(1045, 240, 14, 220);
  ctx.fillRect(1005, 240, 94, 12);
  var bellGlow = ctx.createRadialGradient(1052, 300, 8, 1052, 300, 90);
  bellGlow.addColorStop(0, S.flags.bellRung ? 'rgba(255, 179, 71, 0.5)' : 'rgba(255, 179, 71, 0.12)');
  bellGlow.addColorStop(1, 'rgba(255, 179, 71, 0)');
  ctx.fillStyle = bellGlow;
  ctx.fillRect(962, 210, 180, 180);
  ctx.fillStyle = '#c9973f';
  ctx.beginPath();
  ctx.moveTo(1022, 252); ctx.lineTo(1082, 252); ctx.lineTo(1074, 300); ctx.lineTo(1030, 300);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a6a25';
  ctx.beginPath(); ctx.arc(1052, 306, 5, 0, Math.PI * 2); ctx.fill();
  // Rusty rope.
  ctx.strokeStyle = S.flags.oilGiven ? '#c9973f' : '#7a5a3a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(1082, 260); ctx.lineTo(1096, 330); ctx.stroke();

  // Old Finn by the bell.
  drawFinn(ctx, 880, 560, t);
}

// ---------- characters ----------

function drawMara(ctx, t) {
  var m = S.mara;
  var bob = m.walking ? Math.abs(Math.sin(t * 10)) * 3 : Math.sin(t * 2) * 1.5;
  var x = m.x, y = m.y - bob;
  ctx.save();
  ctx.translate(x, y);
  // Shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath(); ctx.ellipse(0, 6, 30, 7, 0, 0, Math.PI * 2); ctx.fill();
  // Coat — a long silhouette.
  ctx.fillStyle = '#274b52';
  ctx.beginPath();
  ctx.moveTo(-14, -58); ctx.lineTo(14, -58); ctx.lineTo(20, 0); ctx.lineTo(-20, 0);
  ctx.closePath(); ctx.fill();
  // Satchel on her hip.
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(m.facing === 1 ? 8 : -24, -34, 16, 20);
  ctx.fillStyle = '#c9973f';
  ctx.fillRect(m.facing === 1 ? 8 : -24, -34, 16, 4);
  // Head.
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath(); ctx.arc(0, -68, 11, 0, Math.PI * 2); ctx.fill();
  // Wide-brim hat — her silhouette.
  ctx.fillStyle = '#1d2f33';
  ctx.beginPath(); ctx.ellipse(0, -76, 30, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-12, -76); ctx.lineTo(-9, -94); ctx.lineTo(9, -94); ctx.lineTo(12, -76);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALETTE.amber;
  ctx.fillRect(-12, -80, 24, 3);
  // Legs while walking.
  if (m.walking) {
    var swing = Math.sin(t * 10) * 8;
    ctx.strokeStyle = '#1d2f33'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(-6 + swing, 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(6 - swing, 8); ctx.stroke();
  }
  ctx.restore();
}

function drawFinn(ctx, x, y, t) {
  var bob = Math.sin(t * 1.4) * 1.5;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath(); ctx.ellipse(0, 6, 34, 8, 0, 0, Math.PI * 2); ctx.fill();
  // Long coat — Finn's silhouette.
  ctx.fillStyle = '#3a2f28';
  ctx.beginPath();
  ctx.moveTo(-18, -84); ctx.lineTo(18, -84); ctx.lineTo(26, 0); ctx.lineTo(-26, 0);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5a4028';
  ctx.fillRect(-4, -84, 8, 84);
  // Head + beard.
  ctx.fillStyle = '#d9a986';
  ctx.beginPath(); ctx.arc(0, -96, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.moveTo(-10, -92); ctx.lineTo(10, -92); ctx.lineTo(4, -66); ctx.lineTo(-4, -66);
  ctx.closePath(); ctx.fill();
  // Flat cap.
  ctx.fillStyle = '#2b2620';
  ctx.beginPath(); ctx.ellipse(0, -104, 18, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -106, 11, Math.PI, 0); ctx.fill();
  // Walking stick.
  ctx.strokeStyle = '#6b4a2f'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(28, -60); ctx.lineTo(32, 4); ctx.stroke();
  ctx.restore();
  // Name tag.
  ctx.fillStyle = 'rgba(16, 29, 34, 0.85)';
  roundRect(ctx, x - 44, y - 140, 88, 24, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.text;
  ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('Old Finn', x, y - 124);
  ctx.textAlign = 'left';
}

// ---------- hotspots, HUD, dialogue ----------

function drawHotspotGlows(ctx, t) {
  var list = HOTSPOTS[S.scene] || [];
  var pulse = 0.55 + Math.sin(t * 2.4) * 0.25;
  for (var i = 0; i < list.length; i++) {
    var h = list[i];
    if (S.scene === 'hut' && h.id === 'inkwell' && S.flags.inkTaken) continue;
    if (S.scene === 'hut' && h.id === 'compass' && S.flags.compassTaken) continue;
    var cx = h.x + h.w / 2, cy = h.y + h.h / 2;
    var isHover = hover.hotspot === h;
    ctx.strokeStyle = isHover ? PALETTE.amber : 'rgba(255, 179, 71, ' + pulse + ')';
    ctx.lineWidth = isHover ? 3.5 : 2;
    ctx.setLineDash([7, 6]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, h.w / 2 + 8, h.h / 2 + 8, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // Label chip: the hotspot must read as usable at a glance.
    ctx.font = 'bold 13px Georgia, serif';
    var label = VERBS[h.verb].icon + ' ' + VERBS[h.verb].word + ' ' + h.label;
    var tw = ctx.measureText(label).width;
    var lx = Math.max(8, Math.min(CANVAS_W - tw - 28, cx - tw / 2 - 8));
    var ly = h.y + h.h + 10;
    // Keep the chip clear of the dialogue box: low hotspots label above.
    var dialogueTop = CANVAS_H - 66 - 8 - 74 - 10;
    if (ly + 24 > dialogueTop && h.y - 34 > 48) ly = h.y - 34;
    ctx.fillStyle = 'rgba(16, 29, 34, 0.88)';
    roundRect(ctx, lx, ly, tw + 16, 24, 6);
    ctx.fill();
    ctx.fillStyle = isHover ? PALETTE.amber : PALETTE.text;
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(label, lx + 8, ly + 13);
  }
}

function drawTopBar(ctx) {
  ctx.fillStyle = 'rgba(16, 29, 34, 0.92)';
  ctx.fillRect(0, 0, CANVAS_W, 44);
  ctx.fillStyle = PALETTE.amber;
  ctx.font = 'bold 19px Georgia, serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('LOWTIDE — The Cartographer’s Last Map', 16, 23);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = 'italic 14px Georgia, serif'; ctx.textAlign = 'right';
  ctx.fillText(objectiveLine(S), CANVAS_W - 16, 23);
  ctx.textAlign = 'left';
}

function drawDialogueBox(ctx) {
  if (!S.dialogue) return;
  var boxW = 940, boxH = 74;
  var bx = (CANVAS_W - boxW) / 2, by = CANVAS_H - 66 - 8 - boxH - 10;
  ctx.fillStyle = 'rgba(242, 227, 194, 0.97)';
  roundRect(ctx, bx, by, boxW, boxH, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark; ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#7a4a2c';
  ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillText(S.dialogue.speaker, bx + 18, by + 24);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '16px Georgia, serif';
  wrapText(ctx, S.dialogue.text, bx + 18, by + 46, boxW - 36, 20);
}

function wrapText(ctx, text, x, y, maxW, lineH) {
  var words = text.split(' ');
  var line = '';
  var yy = y;
  for (var i = 0; i < words.length; i++) {
    var test = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy);
      line = words[i];
      yy += lineH;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, yy);
}

function drawCursorLabel(ctx) {
  var h = hover.hotspot;
  if (!h || S.scene === 'win') return;
  var label = VERBS[h.verb].word + ' ' + h.label;
  ctx.font = 'bold 14px Georgia, serif';
  var tw = ctx.measureText(label).width;
  var lx = Math.max(8, Math.min(CANVAS_W - tw - 20, hover.x + 18));
  var ly = Math.max(48, hover.y - 14);
  ctx.fillStyle = 'rgba(16, 29, 34, 0.92)';
  roundRect(ctx, lx, ly, tw + 16, 26, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.amber;
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(label, lx + 8, ly + 14);
}

// ---------- win screen ----------

function drawWinScreen(ctx, t) {
  var g = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
  g.addColorStop(0, '#123a44');
  g.addColorStop(1, '#1f4a52');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  // The completed map, large — the reward for finishing.
  ctx.fillStyle = PALETTE.parchment;
  ctx.save();
  ctx.translate(CANVAS_W / 2, 330);
  ctx.rotate(-0.02);
  ctx.fillRect(-330, -190, 660, 380);
  ctx.strokeStyle = PALETTE.woodDark; ctx.lineWidth = 4;
  ctx.strokeRect(-330, -190, 660, 380);
  ctx.strokeStyle = PALETTE.teal; ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-300, 120);
  ctx.quadraticCurveTo(-180, -40, -60, 60);
  ctx.quadraticCurveTo(40, 130, 140, 20);
  ctx.quadraticCurveTo(230, -70, 300, 40);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 26px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('THE COAST, CHARTED', 0, -140);
  ctx.font = 'italic 16px Georgia, serif';
  ctx.fillText('every cove · every sandbar · before the tide came home', 0, -110);
  // Compass rose.
  ctx.strokeStyle = '#b03a2a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(240, -140); ctx.lineTo(240, -80); ctx.moveTo(210, -110); ctx.lineTo(270, -110); ctx.stroke();
  ctx.fillStyle = PALETTE.ink; ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('N', 240, -152);
  // Small marks: boat, gull, bell.
  ctx.font = '22px Georgia, serif';
  ctx.fillText('⛵', -240, 60);
  ctx.fillText('🕊', 60, -40);
  ctx.fillText('🔔', 250, 90);
  ctx.restore();

  ctx.fillStyle = PALETTE.text;
  ctx.font = 'bold 44px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('The coast is charted.', CANVAS_W / 2, 580);
  ctx.fillStyle = PALETTE.amber;
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText('LOWTIDE — The Cartographer’s Last Map · click to play again', CANVAS_W / 2, 620);
  ctx.textAlign = 'left';
  drawInventory(ctx);
}
