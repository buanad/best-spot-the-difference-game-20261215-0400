// Level 3 scene painter: "Botanical Garden".
// drawGarden(ctx, diffs) paints the panel; `diffs` holds the difference ids
// switched ON for this panel. Difference centres live in scenes.js.
import { skyGradient, circle, cloud, bird, tree, lampPost, person, signBoard, roundRect } from './paint.js';
import { PANEL_W, PANEL_H } from './config.js';

function butterfly(ctx, x, y, colour, scale) {
  ctx.fillStyle = colour;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(x + side * 10 * scale, y - 6 * scale, 11 * scale, 7 * scale, side * -0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x + side * 8 * scale, y + 6 * scale, 8 * scale, 5.5 * scale, side * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#33304d';
  ctx.lineWidth = 3 * scale; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y - 9 * scale); ctx.lineTo(x, y + 10 * scale); ctx.stroke();
}

function fountain(ctx, diffs) {
  const cx = 296;
  const basinY = 372;
  // Stone basin with a scalloped rim.
  ctx.fillStyle = '#9aa3b8';
  ctx.beginPath(); ctx.ellipse(cx, basinY, 104, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7e8aa3';
  ctx.beginPath(); ctx.ellipse(cx, basinY + 14, 88, 20, 0, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#8fd0ff';
  ctx.beginPath(); ctx.ellipse(cx, basinY - 4, 92, 19, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2.4;
  for (const [dx, w] of [[-52, 34], [8, 44], [56, 26]]) {
    ctx.beginPath(); ctx.ellipse(cx + dx, basinY - 4, w / 2, 5, 0, 0, Math.PI * 2); ctx.stroke();
  }
  // Central pedestal and upper bowl.
  ctx.fillStyle = '#9aa3b8';
  ctx.fillRect(cx - 11, basinY - 74, 22, 62);
  ctx.beginPath(); ctx.ellipse(cx, basinY - 78, 46, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8fd0ff';
  ctx.beginPath(); ctx.ellipse(cx, basinY - 82, 38, 9, 0, 0, Math.PI * 2); ctx.fill();
  circle(ctx, cx, basinY - 96, 9, '#9aa3b8');
  // Water jets. Difference g4: the centre jet falls short on the right.
  const jetTop = diffs.has('g4') ? basinY - 128 : basinY - 168;
  ctx.strokeStyle = 'rgba(140,210,255,0.95)';
  ctx.lineCap = 'round';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx, basinY - 100);
  ctx.quadraticCurveTo(cx, jetTop, cx, jetTop + 26);
  ctx.stroke();
  ctx.lineWidth = 3.6;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(cx, basinY - 98);
    ctx.quadraticCurveTo(cx + side * 44, basinY - 140, cx + side * 66, basinY - 84);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + side * 30, basinY - 80);
    ctx.quadraticCurveTo(cx + side * 62, basinY - 66, cx + side * 78, basinY - 16);
    ctx.stroke();
  }
  // Spray droplets around the jets (fewer when the jet falls short).
  ctx.fillStyle = 'rgba(190,232,255,0.95)';
  const drops = diffs.has('g4')
    ? [[-20, -118], [18, -112], [-44, -96], [46, -92]]
    : [[-16, -160], [14, -166], [-30, -140], [30, -136], [-52, -112], [54, -108], [0, -178]];
  for (const [dx, dy] of drops) circle(ctx, cx + dx, basinY + dy, 3.6, 'rgba(190,232,255,0.95)');
}

function flowerBed(ctx, x, y, w, colours) {
  ctx.fillStyle = '#5e4632';
  ctx.beginPath(); ctx.ellipse(x + w / 2, y + 16, w / 2, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3f8f4f';
  ctx.beginPath(); ctx.ellipse(x + w / 2, y + 8, w / 2 - 6, 17, 0, 0, Math.PI * 2); ctx.fill();
  const spots = [
    [0.08, 2], [0.2, -4], [0.32, 4], [0.44, -6], [0.56, 2], [0.68, -4],
    [0.8, 4], [0.92, -2], [0.26, 10], [0.5, 10], [0.74, 10],
  ];
  spots.forEach(([t, dy], i) => {
    const fx = x + t * w;
    const fy = y + dy;
    ctx.strokeStyle = '#2e7d4f'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(fx, fy + 12); ctx.lineTo(fx, fy + 2); ctx.stroke();
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(ctx, fx + Math.cos(a) * 6, fy + Math.sin(a) * 6, 5.5, colours[i % colours.length]);
    }
    circle(ctx, fx, fy, 3.6, '#ffd56e');
  });
}

function bench(ctx, diffs) {
  const x = 116; const y = 352;
  // Slatted back and seat.
  ctx.fillStyle = '#8a5f3c';
  for (let i = 0; i < 3; i++) roundRect(ctx, x, y - 44 + i * 15, 104, 10, 4, '#8a5f3c');
  roundRect(ctx, x - 4, y + 6, 112, 11, 4, '#a06a42');
  ctx.fillStyle = '#4a3a30';
  ctx.fillRect(x + 6, y + 17, 9, 30);
  ctx.fillRect(x + 88, y + 17, 9, 30);
  ctx.fillRect(x + 2, y - 48, 8, 56);
  ctx.fillRect(x + 94, y - 48, 8, 56);
  // Difference g6: the cushion on the bench changes colour.
  roundRect(ctx, x + 18, y - 8, 44, 15, 7, diffs.has('g6') ? '#2ec4b6' : '#e94f4f');
  // A forgotten book and a cup beside the cushion.
  roundRect(ctx, x + 72, y - 6, 24, 10, 2, '#5e6fb8');
  roundRect(ctx, x + 76, y - 16, 13, 11, 3, '#fff3d6');
}

function picnic(ctx, diffs) {
  const x = 448; const y = 402;
  // Chequered blanket. Difference g9 recolours its checks.
  const check = diffs.has('g9') ? '#2e7d8c' : '#e94f4f';
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + 34); ctx.lineTo(x + 34, y); ctx.lineTo(x + 128, y); ctx.lineTo(x + 104, y + 40);
  ctx.closePath(); ctx.clip();
  ctx.fillStyle = '#fff6e3';
  ctx.fillRect(x - 4, y - 4, 140, 52);
  ctx.fillStyle = check;
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) {
    if ((i + j) % 2 === 0) ctx.fillRect(x + i * 24, y + j * 16, 24, 16);
  }
  ctx.restore();
  // Basket, plates and a melon slice.
  roundRect(ctx, x + 44, y - 16, 42, 28, 6, '#c98d54');
  ctx.strokeStyle = '#8a5f3c'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x + 65, y - 14, 20, Math.PI, Math.PI * 2); ctx.stroke();
  circle(ctx, x + 28, y + 22, 13, '#fff3d6');
  circle(ctx, x + 28, y + 22, 8, '#ffd56e');
  circle(ctx, x + 102, y + 18, 12, '#fff3d6');
  ctx.fillStyle = '#ff6b7a';
  ctx.beginPath(); ctx.moveTo(x + 92, y + 14); ctx.arc(x + 102, y + 14, 11, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3f8f4f'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x + 102, y + 14, 11, Math.PI, 0); ctx.stroke();
}

function dog(ctx, diffs) {
  const x = 404; const groundY = 448;
  ctx.strokeStyle = '#e8d9b8'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (const dx of [-22, -10, 16, 28]) {
    ctx.beginPath(); ctx.moveTo(x + dx, groundY - 26); ctx.lineTo(x + dx, groundY); ctx.stroke();
  }
  ctx.fillStyle = '#f2e3c2';
  ctx.beginPath(); ctx.ellipse(x, groundY - 36, 38, 21, 0, 0, Math.PI * 2); ctx.fill();
  // Difference g5: the brown patch on the dog's flank is missing.
  if (!diffs.has('g5')) {
    ctx.fillStyle = '#b87a4a';
    ctx.beginPath(); ctx.ellipse(x - 8, groundY - 42, 17, 13, -0.3, 0, Math.PI * 2); ctx.fill();
  }
  circle(ctx, x + 42, groundY - 54, 17, '#f2e3c2');
  ctx.fillStyle = '#b87a4a';
  ctx.beginPath(); ctx.ellipse(x + 34, groundY - 62, 8, 14, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2e3c2';
  ctx.beginPath(); ctx.ellipse(x + 56, groundY - 46, 12, 8, 0, 0, Math.PI * 2); ctx.fill();
  circle(ctx, x + 66, groundY - 48, 4, '#33304d');
  circle(ctx, x + 46, groundY - 58, 3, '#33304d');
  ctx.strokeStyle = '#e94f4f'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(x + 38, groundY - 48, 13, 0.4, 2.2); ctx.stroke();
  ctx.strokeStyle = '#f2e3c2'; ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x - 36, groundY - 44);
  ctx.quadraticCurveTo(x - 54, groundY - 62, x - 46, groundY - 76);
  ctx.stroke();
}

export function drawGarden(ctx, diffs) {
  skyGradient(ctx, PANEL_W, PANEL_H, [
    [0, '#7ec8ff'], [0.45, '#b8e6ff'], [0.72, '#e8f7d8'], [1, '#e8f7d8'],
  ]);
  // Morning sun, top left.
  const halo = ctx.createRadialGradient(70, 62, 4, 70, 62, 84);
  halo.addColorStop(0, 'rgba(255,236,160,0.95)');
  halo.addColorStop(1, 'rgba(255,236,160,0)');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(70, 62, 84, 0, Math.PI * 2); ctx.fill();
  circle(ctx, 70, 62, 30, '#ffd56e');
  cloud(ctx, 196, 58, 0.85, 'rgba(255,255,255,0.95)');
  cloud(ctx, 392, 44, 0.7, 'rgba(255,255,255,0.9)');
  // Difference g8: a small cloud over the fountain is missing.
  if (!diffs.has('g8')) cloud(ctx, 282, 104, 0.52, 'rgba(255,255,255,0.85)');
  cloud(ctx, 520, 150, 0.6, 'rgba(255,255,255,0.8)');
  bird(ctx, 150, 118, 0.9, '#3a4a6e');
  bird(ctx, 188, 134, 0.7, '#3a4a6e');
  // Kite flying over the right lawn. Difference g3 recolours it.
  ctx.strokeStyle = 'rgba(51,48,77,0.7)'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(512, 398);
  ctx.quadraticCurveTo(486, 268, 472, 140);
  ctx.stroke();
  const kite = diffs.has('g3') ? '#2ec4b6' : '#e94f4f';
  ctx.fillStyle = kite;
  ctx.beginPath();
  ctx.moveTo(472, 78); ctx.lineTo(504, 112); ctx.lineTo(472, 158); ctx.lineTo(440, 112);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd56e';
  ctx.beginPath();
  ctx.moveTo(472, 78); ctx.lineTo(504, 112); ctx.lineTo(472, 112);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = kite; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(472, 158);
  ctx.quadraticCurveTo(458, 184, 476, 204);
  ctx.stroke();
  for (const [x, y] of [[464, 176], [472, 194]]) {
    ctx.fillStyle = '#ff6b9d';
    ctx.beginPath();
    ctx.moveTo(x - 8, y); ctx.lineTo(x + 8, y); ctx.lineTo(x, y + 10);
    ctx.closePath(); ctx.fill();
  }
  // Rolling hills and a picket fence along the back.
  ctx.fillStyle = '#8fd14f';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  ctx.quadraticCurveTo(150, 238, 310, 286);
  ctx.quadraticCurveTo(470, 240, 592, 292);
  ctx.lineTo(592, 472); ctx.lineTo(0, 472);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#6fbf3f';
  ctx.beginPath();
  ctx.moveTo(0, 360);
  ctx.quadraticCurveTo(200, 316, 400, 352);
  ctx.quadraticCurveTo(510, 330, 592, 356);
  ctx.lineTo(592, 472); ctx.lineTo(0, 472);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff6e3';
  for (let x = 6; x < PANEL_W; x += 34) {
    ctx.fillRect(x, 292, 9, 42);
    ctx.beginPath();
    ctx.moveTo(x, 292); ctx.lineTo(x + 4.5, 282); ctx.lineTo(x + 9, 292);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillRect(0, 304, PANEL_W, 7);
  ctx.fillRect(0, 322, PANEL_W, 7);
  // Winding gravel path from the fountain to the foreground.
  ctx.fillStyle = '#e8d9b8';
  ctx.beginPath();
  ctx.moveTo(262, 392);
  ctx.quadraticCurveTo(240, 432, 196, 472);
  ctx.lineTo(330, 472);
  ctx.quadraticCurveTo(322, 428, 332, 392);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(180,150,110,0.6)';
  for (const [x, y] of [[282, 410], [262, 438], [300, 452], [238, 460]]) {
    ctx.beginPath(); ctx.ellipse(x, y, 12, 5, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Big apple tree, left. Difference g7: one apple is missing.
  tree(ctx, 104, 352, 1.18, '#3f9e4f', '#6b4632');
  const apples = [[66, 196], [104, 172], [140, 198], [84, 228], [128, 232], [104, 208]];
  apples.forEach(([x, y], i) => {
    if (diffs.has('g7') && i === 1) return;
    circle(ctx, x, y, 8, '#e94f4f');
    circle(ctx, x - 3, y - 3, 2.6, 'rgba(255,255,255,0.7)');
  });
  tree(ctx, 540, 344, 0.92, '#57b25e', '#6b4632');
  tree(ctx, 452, 330, 0.66, '#7ec850', '#7a5238');
  fountain(ctx, diffs);
  bench(ctx, diffs);
  // Garden sign by the path. (Same on both panels; a red herring to read.)
  ctx.fillStyle = '#6b4632';
  ctx.fillRect(52, 316, 8, 54);
  signBoard(ctx, 18, 282, 76, 36, 'PARK', '#3f7a4f', '#fff6e3');
  lampPost(ctx, 560, 430, 0.95, false);
  lampPost(ctx, 36, 438, 0.9, false);
  // Flower beds across the foreground.
  // Difference g1: the left bed's pink blooms turn purple.
  flowerBed(ctx, 14, 424, 168, diffs.has('g1') ? ['#9b6dd6', '#c39bff', '#7a4a9e'] : ['#ff6b9d', '#ffb3cd', '#ff8fab']);
  flowerBed(ctx, 356, 440, 150, ['#ffd56e', '#ff9f2e', '#fff3d6']);
  // Butterflies. Difference g2 removes the one by the fountain.
  if (!diffs.has('g2')) butterfly(ctx, 392, 252, '#ff9f2e', 1);
  butterfly(ctx, 176, 286, '#7ab8ff', 0.85);
  butterfly(ctx, 500, 300, '#ff6b9d', 0.8);
  picnic(ctx, diffs);
  dog(ctx, diffs);
  // Child holding the kite string, and a gardener with a watering can.
  person(ctx, 512, 452, 0.88, '#e94f4f', '#f2c49b', '#ffd56e');
  person(ctx, 238, 446, 0.94, '#2e7d8c', '#c98a5e', '#3f8f4f');
  ctx.fillStyle = '#7ab8ff';
  roundRect(ctx, 258, 404, 26, 20, 5, '#7ab8ff');
  ctx.strokeStyle = '#7ab8ff'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(282, 410); ctx.lineTo(298, 398); ctx.stroke();
  ctx.strokeStyle = 'rgba(140,210,255,0.9)'; ctx.lineWidth = 2.6;
  for (const dx of [0, 7, 14]) {
    ctx.beginPath();
    ctx.moveTo(298 + dx * 0.4, 398);
    ctx.quadraticCurveTo(306 + dx, 416, 302 + dx, 434);
    ctx.stroke();
  }
}
