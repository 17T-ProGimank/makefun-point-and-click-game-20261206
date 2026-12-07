// render.js — canvas painting of every scene, character, hotspot, and the HUD.
// One job: make the game look like a painted night at the observatory.
(function (global) {
  'use strict';

  var C = global.CONFIG;
  var P = C.PALETTE;
  var W = C.W, H = C.H, PLAY_H = C.PLAY_H, HUD_H = C.HUD_H;

  // Deterministic starfield: same seed, same sky, every run.
  function starPoints(seed, n, w, h) {
    var s = seed;
    var pts = [];
    for (var i = 0; i < n; i++) {
      s = (s * 1103515245 + 12345) % 2147483648;
      var x = (s / 2147483648) * w;
      s = (s * 1103515245 + 12345) % 2147483648;
      var y = (s / 2147483648) * h;
      s = (s * 1103515245 + 12345) % 2147483648;
      var r = 0.6 + (s / 2147483648) * 1.8;
      pts.push([x, y, r]);
    }
    return pts;
  }
  var SKY_STARS = starPoints(1856, 160, W, 420);
  var DOME_STARS = starPoints(70, 60, 260, 190);

  function roundRect(ctx, x, y, w, h, r) {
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

  function drawSky(ctx, y0, y1) {
    var g = ctx.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, '#05081c');
    g.addColorStop(0.6, '#0b1030');
    g.addColorStop(1, '#1a2350');
    ctx.fillStyle = g;
    ctx.fillRect(0, y0, W, y1 - y0);
    ctx.fillStyle = P.star;
    for (var i = 0; i < SKY_STARS.length; i++) {
      var s = SKY_STARS[i];
      if (s[1] < y1) { ctx.globalAlpha = 0.4 + (s[2] / 2.4) * 0.6; ctx.beginPath(); ctx.arc(s[0], s[1], s[2], 0, 6.283); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
  }

  function drawComet(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    var tail = ctx.createLinearGradient(0, 0, -260, 60);
    tail.addColorStop(0, 'rgba(53, 208, 197, 0.9)');
    tail.addColorStop(1, 'rgba(53, 208, 197, 0)');
    ctx.fillStyle = tail;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-260, 28); ctx.lineTo(-250, 78); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#eafffb';
    ctx.beginPath(); ctx.arc(0, 0, 14, 0, 6.283); ctx.fill();
    ctx.fillStyle = P.teal;
    ctx.beginPath(); ctx.arc(0, 0, 9, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-2, -2, 4, 0, 6.283); ctx.fill();
    ctx.restore();
  }

  // ---- characters (read by silhouette) ----

  function drawLyra(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    // tall coat
    ctx.fillStyle = P.lyraCoat;
    ctx.beginPath(); ctx.moveTo(-16, -58); ctx.lineTo(16, -58); ctx.lineTo(24, 30); ctx.lineTo(-24, 30); ctx.closePath(); ctx.fill();
    ctx.fillStyle = P.lyraCoatDark;
    ctx.fillRect(-24, 24, 48, 6);
    // gold trim + star-chart satchel
    ctx.fillStyle = P.gold;
    ctx.fillRect(-16, -58, 32, 3);
    ctx.fillStyle = '#7a4a21';
    ctx.fillRect(14, -34, 16, 20);
    ctx.fillStyle = P.parchment;
    ctx.fillRect(16, -32, 12, 15);
    // head + hair bun
    ctx.fillStyle = '#e8b98d';
    ctx.beginPath(); ctx.arc(0, -72, 13, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#3a2415';
    ctx.beginPath(); ctx.arc(0, -76, 13, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -88, 6, 0, 6.283); ctx.fill();
    // brass spyglass in hand
    ctx.strokeStyle = P.brass;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(14, -40); ctx.lineTo(30, -52); ctx.stroke();
    ctx.restore();
  }

  function drawIvo(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    // long robe
    ctx.fillStyle = P.ivoRobe;
    ctx.beginPath(); ctx.moveTo(-22, -70); ctx.lineTo(22, -70); ctx.lineTo(30, 34); ctx.lineTo(-30, 34); ctx.closePath(); ctx.fill();
    ctx.fillStyle = P.ivoRobeDark;
    ctx.fillRect(-30, 26, 60, 8);
    // star embroidery
    ctx.fillStyle = P.gold;
    ctx.beginPath(); ctx.arc(-8, -40, 3, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(10, -18, 3, 0, 6.283); ctx.fill();
    // white beard
    ctx.fillStyle = '#f2ede0';
    ctx.beginPath(); ctx.moveTo(-12, -78); ctx.lineTo(12, -78); ctx.lineTo(6, -44); ctx.lineTo(-6, -44); ctx.closePath(); ctx.fill();
    // face + pointed hat
    ctx.fillStyle = '#e8b98d';
    ctx.beginPath(); ctx.arc(0, -84, 13, 0, 6.283); ctx.fill();
    ctx.fillStyle = P.ivoRobe;
    ctx.beginPath(); ctx.moveTo(-16, -90); ctx.lineTo(16, -90); ctx.lineTo(4, -126); ctx.closePath(); ctx.fill();
    ctx.fillStyle = P.gold;
    ctx.beginPath(); ctx.arc(4, -126, 4, 0, 6.283); ctx.fill();
    // staff with a star
    ctx.strokeStyle = P.woodLight;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(28, -60); ctx.lineTo(34, 30); ctx.stroke();
    ctx.fillStyle = P.gold;
    ctx.beginPath(); ctx.arc(28, -64, 7, 0, 6.283); ctx.fill();
    ctx.restore();
  }

  function drawSable(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = P.brassDark;
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 14, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = P.brass;
    ctx.beginPath(); ctx.arc(18, -8, 9, 0, 6.283); ctx.fill();
    ctx.fillStyle = P.teal;
    ctx.beginPath(); ctx.arc(21, -10, 3, 0, 6.283); ctx.fill();
    ctx.fillStyle = P.brassLight;
    ctx.beginPath(); ctx.moveTo(26, -8); ctx.lineTo(36, -5); ctx.lineTo(26, -4); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = P.brassLight;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-8, -8); ctx.quadraticCurveTo(-26, -22, -34, -10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-8, 2); ctx.quadraticCurveTo(-24, 12, -30, 2); ctx.stroke();
    ctx.restore();
  }

  // ---- scenes ----

  function drawObservatory(ctx, state) {
    // walls + floor
    var g = ctx.createLinearGradient(0, 0, 0, PLAY_H);
    g.addColorStop(0, P.wall);
    g.addColorStop(0.75, P.wallDark);
    g.addColorStop(0.75, P.woodDark);
    g.addColorStop(1, '#33220f');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, PLAY_H);
    ctx.fillStyle = P.wood;
    ctx.fillRect(0, 500, W, 8);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    for (var i = 0; i < 12; i++) ctx.fillRect(i * 110, 508, 3, 116);

    // dome slit: night sky + the comet (focal point, top right)
    ctx.save();
    ctx.beginPath(); ctx.rect(880, 30, 300, 200); ctx.clip();
    ctx.fillStyle = '#05081c';
    ctx.fillRect(880, 30, 300, 200);
    ctx.fillStyle = P.star;
    for (var j = 0; j < DOME_STARS.length; j++) {
      var st = DOME_STARS[j];
      ctx.beginPath(); ctx.arc(880 + st[0], 30 + st[1], st[2], 0, 6.283); ctx.fill();
    }
    drawComet(ctx, 1080, 90, 0.8);
    ctx.restore();
    ctx.strokeStyle = P.brass;
    ctx.lineWidth = 6;
    ctx.strokeRect(880, 30, 300, 200);
    ctx.fillStyle = P.gold;
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText('THE DOME SLIT — THE COMET', 890, 52);

    // bookshelves, left wall (dense)
    ctx.fillStyle = P.woodDark;
    ctx.fillRect(170, 60, 260, 420);
    var cols = ['#7a3b2e', '#2e5d4a', '#3d4a7a', '#8a6420', '#5d3a7a', '#274a6b'];
    for (var shelf = 0; shelf < 4; shelf++) {
      for (var b = 0; b < 8; b++) {
        ctx.fillStyle = cols[(shelf * 8 + b) % cols.length];
        ctx.fillRect(180 + b * 31, 78 + shelf * 100, 24, 78);
      }
      ctx.fillStyle = P.woodLight;
      ctx.fillRect(170, 162 + shelf * 100, 260, 8);
    }

    // star chart on the wall (framed parchment)
    ctx.fillStyle = P.brassDark;
    ctx.fillRect(464, 114, 202, 162);
    ctx.fillStyle = P.parchment;
    ctx.fillRect(472, 122, 186, 146);
    ctx.strokeStyle = P.ink;
    ctx.lineWidth = 1;
    for (var c = 0; c < 26; c++) {
      var px = 480 + (c * 37) % 170, py = 130 + (c * 53) % 130;
      ctx.fillStyle = '#3d2f1a';
      ctx.beginPath(); ctx.arc(px, py, c % 3 === 0 ? 2.5 : 1.5, 0, 6.283); ctx.fill();
    }
    ctx.strokeStyle = P.tealDim;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(490, 240); ctx.quadraticCurveTo(560, 170, 640, 140); ctx.stroke();
    drawComet(ctx, 640, 140, 0.22);
    ctx.fillStyle = P.ink;
    ctx.font = 'italic 13px Georgia, serif';
    ctx.fillText('Chart of the Comet, 1856', 486, 262);

    // door to the terrace
    ctx.fillStyle = P.woodDark;
    ctx.fillRect(56, 236, 112, 248);
    ctx.fillStyle = '#2c1c10';
    ctx.fillRect(66, 246, 92, 228);
    ctx.fillStyle = P.gold;
    ctx.beginPath(); ctx.arc(146, 360, 5, 0, 6.283); ctx.fill();
    ctx.fillStyle = P.gold;
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText('TERRACE', 78, 226);

    // orrery table (left, low)
    ctx.fillStyle = P.wood;
    ctx.fillRect(110, 470, 280, 16);
    ctx.fillStyle = P.woodDark;
    ctx.fillRect(120, 486, 14, 40);
    ctx.fillRect(366, 486, 14, 40);
    // little brass orrery on the table
    ctx.strokeStyle = P.brass;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(250, 430, 34, 0, 6.283); ctx.stroke();
    ctx.beginPath(); ctx.arc(250, 430, 20, 0, 6.283); ctx.stroke();
    ctx.fillStyle = P.gold;
    ctx.beginPath(); ctx.arc(250, 430, 8, 0, 6.283); ctx.fill();
    ctx.fillStyle = P.teal;
    ctx.beginPath(); ctx.arc(282, 418, 5, 0, 6.283); ctx.fill();
    if (!state.flags.keyTaken) {
      ctx.fillStyle = P.brassLight;
      ctx.fillRect(330, 458, 26, 10);
      ctx.beginPath(); ctx.arc(360, 463, 7, 0, 6.283); ctx.stroke();
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(360, 463, 7, 0, 6.283); ctx.stroke();
    }

    // THE GREAT TELESCOPE — warm-lit focal point, centre-right
    ctx.save();
    ctx.translate(820, 300);
    ctx.rotate(-0.5);
    var tg = ctx.createLinearGradient(-40, -30, 40, 30);
    tg.addColorStop(0, P.brassLight);
    tg.addColorStop(0.5, P.brass);
    tg.addColorStop(1, P.brassDark);
    ctx.fillStyle = tg;
    ctx.fillRect(-150, -26, 300, 52);
    ctx.fillStyle = P.brassDark;
    ctx.fillRect(-170, -32, 24, 64);
    ctx.fillStyle = '#0b1030';
    ctx.fillRect(150, -30, 18, 60);
    ctx.fillStyle = P.gold;
    ctx.fillRect(-40, -26, 10, 52);
    ctx.fillRect(60, -26, 10, 52);
    ctx.restore();
    // tripod + base
    ctx.strokeStyle = P.brassDark;
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(820, 330); ctx.lineTo(770, 500); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(820, 330); ctx.lineTo(870, 500); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(820, 330); ctx.lineTo(820, 500); ctx.stroke();
    ctx.fillStyle = P.brass;
    ctx.beginPath(); ctx.arc(820, 330, 14, 0, 6.283); ctx.fill();
    // lamp glow around the telescope
    var glow = ctx.createRadialGradient(820, 300, 10, 820, 300, 220);
    glow.addColorStop(0, 'rgba(255, 217, 122, 0.16)');
    glow.addColorStop(1, 'rgba(255, 217, 122, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(600, 80, 440, 440);

    // drawer cabinet under the chart
    ctx.fillStyle = P.wood;
    ctx.fillRect(930, 460, 150, 90);
    ctx.fillStyle = P.woodDark;
    ctx.fillRect(940, 470, 130, state.flags.drawerOpen ? 34 : 70);
    ctx.fillStyle = P.brass;
    ctx.beginPath(); ctx.arc(1005, 505, 6, 0, 6.283); ctx.fill();
    if (state.flags.drawerOpen) {
      ctx.fillStyle = '#1a1208';
      ctx.fillRect(940, 504, 130, 36);
    }

    // comet shard on the floor (if not taken)
    if (!state.flags.shardTaken) {
      ctx.fillStyle = P.teal;
      ctx.beginPath(); ctx.moveTo(668, 566); ctx.lineTo(692, 566); ctx.lineTo(680, 586); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#eafffb';
      ctx.beginPath(); ctx.arc(680, 572, 4, 0, 6.283); ctx.fill();
    }

    // Lyra, standing in the lamplight (feet just above the dialogue box)
    drawLyra(ctx, state.lyra.x, 488, 1.5);
  }

  function drawTerrace(ctx, state) {
    drawSky(ctx, 0, 470);
    // the comet, huge overhead
    drawComet(ctx, 720, 130, 1.6);
    ctx.fillStyle = P.gold;
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('THE COMET — ONCE IN SEVENTY YEARS', 60, 44);
    // moon
    ctx.fillStyle = '#f2ead0';
    ctx.beginPath(); ctx.arc(150, 110, 42, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#d9cfa8';
    ctx.beginPath(); ctx.arc(136, 100, 9, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(162, 122, 6, 0, 6.283); ctx.fill();
    // rooftops + chimneys
    ctx.fillStyle = '#0d1233';
    ctx.fillRect(0, 420, W, 90);
    for (var r = 0; r < 8; r++) {
      var rx = r * 165;
      ctx.beginPath(); ctx.moveTo(rx, 470); ctx.lineTo(rx + 80, 400); ctx.lineTo(rx + 165, 470); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#1a2350';
      ctx.fillRect(rx + 120, 400, 18, 40);
      ctx.fillStyle = '#ffd97a';
      ctx.fillRect(rx + 60, 440, 12, 14);
      ctx.fillStyle = '#0d1233';
    }
    // terrace floor + balustrade
    ctx.fillStyle = '#3a2c1e';
    ctx.fillRect(0, 510, W, 114);
    ctx.fillStyle = P.wood;
    ctx.fillRect(0, 500, W, 14);
    ctx.fillStyle = P.woodDark;
    for (var b = 0; b < 16; b++) ctx.fillRect(20 + b * 80, 514, 10, 60);
    // door back inside
    ctx.fillStyle = P.woodDark;
    ctx.fillRect(56, 236, 112, 248);
    ctx.fillStyle = '#2c1c10';
    ctx.fillRect(66, 246, 92, 228);
    ctx.fillStyle = P.gold;
    ctx.beginPath(); ctx.arc(146, 360, 5, 0, 6.283); ctx.fill();
    ctx.fillStyle = P.gold;
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText('INSIDE', 84, 226);

    drawIvo(ctx, 390, 485, 1.6);
    drawSable(ctx, 945, 430, 1.4);
    drawLyra(ctx, state.lyra.x, 488, 1.5);
  }

  function drawOrrery(ctx, state) {
    var g = ctx.createLinearGradient(0, 0, 0, PLAY_H);
    g.addColorStop(0, '#141a3d');
    g.addColorStop(1, '#060a20');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, PLAY_H);
    ctx.fillStyle = P.gold;
    ctx.font = 'bold 26px Georgia, serif';
    ctx.fillText('THE ORRERY CHAMBER', 60, 60);
    ctx.font = 'italic 17px Georgia, serif';
    ctx.fillStyle = P.parchment;
    ctx.fillText('"Three turns for the moon, seven for the stars, twelve for the midnight bell."', 60, 92);
    // door back
    ctx.fillStyle = P.woodDark;
    ctx.fillRect(56, 236, 112, 248);
    ctx.fillStyle = '#2c1c10';
    ctx.fillRect(66, 246, 92, 228);
    ctx.fillStyle = P.gold;
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText('STEP BACK', 66, 226);

    // three rotary rings with numbered dials
    var rings = [
      { key: 'moon', label: 'MOON RING', y: 170, color: '#cfd8ff' },
      { key: 'stars', label: 'STAR RING', y: 320, color: P.gold },
      { key: 'bell', label: 'MIDNIGHT BELL RING', y: 460, color: P.teal },
    ];
    for (var i = 0; i < rings.length; i++) {
      var rg = rings[i];
      var aligned = state.rings[rg.key] === global.CONFIG.ORRERY_ANSWER[rg.key];
      ctx.strokeStyle = aligned ? P.teal : P.brass;
      ctx.lineWidth = aligned ? 8 : 5;
      ctx.beginPath(); ctx.arc(640, rg.y, 62, 0, 6.283); ctx.stroke();
      ctx.fillStyle = '#0b1030';
      ctx.beginPath(); ctx.arc(640, rg.y, 52, 0, 6.283); ctx.fill();
      ctx.fillStyle = rg.color;
      ctx.font = 'bold 30px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(state.rings[rg.key]), 640, rg.y + 11);
      ctx.textAlign = 'left';
      ctx.fillStyle = P.parchment;
      ctx.font = 'bold 18px Georgia, serif';
      ctx.fillText(rg.label + (aligned ? '  ✓ ALIGNED' : ''), 740, rg.y + 7);
      ctx.fillStyle = P.brassLight;
      ctx.font = '14px Georgia, serif';
      ctx.fillText('click to turn  •  1–12', 740, rg.y + 30);
    }
    // comet path lights when aligned
    if (state.flags.ringsAligned) {
      ctx.strokeStyle = P.teal;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(578, 170); ctx.quadraticCurveTo(640, 320, 578, 460); ctx.stroke();
      drawComet(ctx, 560, 320, 0.5);
    }
    // chart-the-comet panel
    ctx.fillStyle = state.flags.ringsAligned ? P.tealDim : '#2a3358';
    roundRect(ctx, 980, 180, 220, 120, 10);
    ctx.fill();
    ctx.strokeStyle = P.gold;
    ctx.lineWidth = 3;
    roundRect(ctx, 980, 180, 220, 120, 10);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 19px Georgia, serif';
    ctx.fillText('CHART THE', 1020, 228);
    ctx.fillText('COMET', 1020, 256);
    ctx.font = '14px Georgia, serif';
    ctx.fillText(state.flags.ringsAligned ? 'the path is lit!' : 'rings must align', 1000, 282);
    drawLyra(ctx, 300, 488, 1.5);
  }

  function drawWin(ctx, state) {
    var g = ctx.createLinearGradient(0, 0, 0, PLAY_H);
    g.addColorStop(0, '#0b1030');
    g.addColorStop(1, '#1a2350');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, PLAY_H);
    ctx.fillStyle = P.star;
    for (var i = 0; i < SKY_STARS.length; i++) {
      var s = SKY_STARS[i];
      ctx.beginPath(); ctx.arc(s[0], s[1] % 300, s[2], 0, 6.283); ctx.fill();
    }
    drawComet(ctx, 1050, 120, 1.2);
    // the completed chart, large
    ctx.fillStyle = P.brassDark;
    ctx.fillRect(340, 110, 600, 380);
    ctx.fillStyle = P.parchment;
    ctx.fillRect(352, 122, 576, 356);
    ctx.strokeStyle = P.ink;
    ctx.lineWidth = 1;
    for (var c = 0; c < 40; c++) {
      var px = 370 + (c * 53) % 540, py = 140 + (c * 71) % 320;
      ctx.fillStyle = '#3d2f1a';
      ctx.beginPath(); ctx.arc(px, py, 2, 0, 6.283); ctx.fill();
    }
    ctx.strokeStyle = P.tealDim;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(380, 440); ctx.quadraticCurveTo(640, 240, 900, 170); ctx.stroke();
    drawComet(ctx, 900, 170, 0.4);
    ctx.fillStyle = P.ink;
    ctx.font = 'bold 30px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('THE COMET IS CHARTED', 640, 300);
    ctx.font = 'italic 19px Georgia, serif';
    ctx.fillText('Charted by Lyra, apprentice astronomer', 640, 336);
    ctx.fillText('on the night of its return — once in seventy years.', 640, 364);
    ctx.textAlign = 'left';
    ctx.fillStyle = P.gold;
    ctx.font = 'bold 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('★ THE COMET IS CHARTED ★', 640, 70);
    ctx.textAlign = 'left';
    drawLyra(ctx, 240, 488, 1.5);
    drawIvo(ctx, 1040, 490, 1.4);
  }

  // ---- hotspots, dialogue, inventory, cursor ----

  function drawHotspots(ctx, state, hover) {
    var list = C.HOTSPOTS[state.scene] || [];
    for (var i = 0; i < list.length; i++) {
      var h = list[i];
      // skip taken items
      if (h.id === 'key' && state.flags.keyTaken) continue;
      if (h.id === 'shard' && state.flags.shardTaken) continue;
      var x = h.rect[0], y = h.rect[1], w = h.rect[2], ht = h.rect[3];
      var isHover = hover && hover.id === h.id;
      ctx.save();
      ctx.strokeStyle = isHover ? P.hotspotGlow : 'rgba(255, 217, 122, 0.45)';
      ctx.lineWidth = isHover ? 3 : 2;
      ctx.setLineDash([8, 6]);
      roundRect(ctx, x, y, w, ht, 10);
      ctx.stroke();
      ctx.setLineDash([]);
      // label pill, big enough to survive the contact sheet
      ctx.font = 'bold 16px Georgia, serif';
      var tw = ctx.measureText(h.label).width + 24;
      var lx = Math.max(8, Math.min(W - tw - 8, x + w / 2 - tw / 2));
      var ly = y - 30 < 8 ? y + ht + 8 : y - 30;
      ctx.fillStyle = isHover ? 'rgba(20, 26, 61, 0.95)' : 'rgba(20, 26, 61, 0.78)';
      roundRect(ctx, lx, ly, tw, 26, 13);
      ctx.fill();
      ctx.strokeStyle = P.gold;
      ctx.lineWidth = 1.5;
      roundRect(ctx, lx, ly, tw, 26, 13);
      ctx.stroke();
      ctx.fillStyle = P.gold;
      ctx.fillText(h.label, lx + 12, ly + 18);
      // pulsing glow dot at the hotspot centre (not over the chart panel's text)
      if (h.id !== 'chartComet') {
        var pulse = 0.5 + 0.5 * Math.sin(Date.now() / 350);
        ctx.fillStyle = 'rgba(255, 217, 122,' + (0.5 + 0.5 * pulse) + ')';
        ctx.beginPath(); ctx.arc(x + w / 2, y + ht / 2, isHover ? 7 : 5, 0, 6.283); ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawDialogue(ctx, state) {
    var y = PLAY_H - C.DIALOG_H;
    ctx.fillStyle = P.dialogueBg;
    roundRect(ctx, 16, y, W - 32, C.DIALOG_H - 10, 10);
    ctx.fill();
    ctx.strokeStyle = P.gold;
    ctx.lineWidth = 1.5;
    roundRect(ctx, 16, y, W - 32, C.DIALOG_H - 10, 10);
    ctx.stroke();
    ctx.fillStyle = P.gold;
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText(state.dialogueSpeaker || 'Lyra', 36, y + 22);
    ctx.fillStyle = '#f3e2b3';
    ctx.font = '17px Georgia, serif';
    var lines = wrapText(ctx, state.dialogue, W - 72);
    for (var i = 0; i < Math.min(lines.length, 2); i++) ctx.fillText(lines[i], 36, y + 46 + i * 22);
  }

  function drawItemIcon(ctx, id, x, y) {
    ctx.save();
    ctx.translate(x, y);
    if (id === 'key') {
      ctx.strokeStyle = P.brassLight;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, 0, 9, 0, 6.283); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(26, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(20, 8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(26, 8); ctx.stroke();
    } else if (id === 'shard') {
      ctx.fillStyle = P.teal;
      ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(14, 4); ctx.lineTo(0, 14); ctx.lineTo(-12, 2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#eafffb';
      ctx.beginPath(); ctx.arc(0, -2, 4, 0, 6.283); ctx.fill();
    } else if (id === 'oil') {
      ctx.fillStyle = P.brass;
      ctx.fillRect(-10, -6, 20, 18);
      ctx.fillStyle = P.brassDark;
      ctx.fillRect(-10, -12, 8, 8);
      ctx.strokeStyle = P.brassLight;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(10, -4); ctx.lineTo(20, -12); ctx.stroke();
    } else if (id === 'starmap') {
      ctx.fillStyle = P.parchment;
      ctx.fillRect(-14, -10, 28, 20);
      ctx.fillStyle = P.ink;
      ctx.beginPath(); ctx.arc(-5, -2, 2, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.arc(5, 3, 2, 0, 6.283); ctx.fill();
      ctx.strokeStyle = P.tealDim;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-5, -2); ctx.lineTo(5, 3); ctx.stroke();
    }
    ctx.restore();
  }

  function drawInventory(ctx, state) {
    var y = PLAY_H;
    ctx.fillStyle = '#101736';
    ctx.fillRect(0, y, W, HUD_H);
    ctx.fillStyle = P.gold;
    ctx.fillRect(0, y, W, 3);
    ctx.fillStyle = P.gold;
    ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText('INVENTORY', 24, y + 22);
    var inv = state.inventory;
    for (var i = 0; i < inv.items.length; i++) {
      var r = global.INVENTORY.slotRect(i);
      var armed = inv.armed === inv.items[i];
      ctx.fillStyle = armed ? 'rgba(53, 208, 197, 0.35)' : 'rgba(255, 255, 255, 0.07)';
      roundRect(ctx, r.x, r.y, r.w, r.h, 8);
      ctx.fill();
      ctx.strokeStyle = armed ? P.teal : P.gold;
      ctx.lineWidth = armed ? 3 : 1.5;
      roundRect(ctx, r.x, r.y, r.w, r.h, 8);
      ctx.stroke();
      drawItemIcon(ctx, inv.items[i], r.x + r.w / 2, r.y + 26);
      ctx.fillStyle = P.parchment;
      ctx.font = 'bold 13px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(C.ITEMS[inv.items[i]].name, r.x + r.w / 2, r.y + 58);
      ctx.textAlign = 'left';
    }
    // empty-slot hint so the strip always reads as inventory
    if (inv.items.length === 0) {
      ctx.fillStyle = 'rgba(243, 226, 179, 0.6)';
      ctx.font = 'italic 14px Georgia, serif';
      ctx.fillText('Your satchel is empty — click things in the scene to pick them up.', 150, y + 48);
    }
    ctx.fillStyle = P.teal;
    ctx.font = 'bold 15px Georgia, serif';
    var status = inv.armed ? 'Using: ' + C.ITEMS[inv.armed].name + '  (Esc to put away)'
      : 'Click an item to use it  •  Click a hotspot to walk there and act';
    ctx.fillText(status, 700, y + 48);
    ctx.fillStyle = P.gold;
    ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText('THE ASTRONOMER\'S LAST COMET', 700, y + 22);
  }

  function drawCursor(ctx, input, hover) {
    if (input.x < 0) return;
    ctx.save();
    ctx.fillStyle = P.gold;
    ctx.beginPath(); ctx.moveTo(input.x, input.y); ctx.lineTo(input.x + 14, input.y + 4); ctx.lineTo(input.x + 5, input.y + 14); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#1a2350';
    ctx.lineWidth = 1;
    ctx.stroke();
    if (hover) {
      var glyph = global.INPUT.cursorGlyph(hover.cursor);
      var label = glyph + '  ' + hover.label;
      ctx.font = 'bold 15px Georgia, serif';
      var tw = ctx.measureText(label).width + 20;
      var lx = Math.min(W - tw - 8, input.x + 18);
      var ly = Math.max(8, input.y - 34);
      ctx.fillStyle = 'rgba(8, 12, 34, 0.95)';
      roundRect(ctx, lx, ly, tw, 26, 13);
      ctx.fill();
      ctx.strokeStyle = P.gold;
      roundRect(ctx, lx, ly, tw, 26, 13);
      ctx.stroke();
      ctx.fillStyle = P.gold;
      ctx.fillText(label, lx + 10, ly + 18);
    }
    ctx.restore();
  }

  function render(ctx, state, input, hover) {
    ctx.clearRect(0, 0, W, H);
    if (state.scene === 'observatory') drawObservatory(ctx, state);
    else if (state.scene === 'terrace') drawTerrace(ctx, state);
    else if (state.scene === 'orrery') drawOrrery(ctx, state);
    else if (state.scene === 'win') drawWin(ctx, state);
    if (state.scene !== 'win') drawHotspots(ctx, state, hover);
    drawDialogue(ctx, state);
    drawInventory(ctx, state);
    drawCursor(ctx, input, hover);
  }

  global.RENDER = {
    render: render, drawLyra: drawLyra, drawIvo: drawIvo, drawSable: drawSable,
    drawItemIcon: drawItemIcon, drawComet: drawComet,
  };
})(window);
