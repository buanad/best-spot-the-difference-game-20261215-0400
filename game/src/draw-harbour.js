// Level 1 scene painter: "Harbour at Dusk".
// drawHarbour(ctx, diffs) paints the panel; `diffs` is the set of difference
// ids that are switched ON for this panel (empty for the left picture, every
// id for the right picture). Difference centres live in scenes.js.
import { skyGradient, circle, cloud, bird, lampPost, person, cat, signBoard, flag, roundRect } from './paint.js';
import { PANEL_W, PANEL_H } from './config.js';

function lighthouse(ctx, diffs) {
  const x = 492;
  const baseY = 336;
  // Rocky point the tower stands on.
  ctx.fillStyle = '#4b3a63';
  ctx.beginPath();
  ctx.moveTo(x - 62, baseY + 26);
  ctx.lineTo(x - 34, baseY - 6);
  ctx.lineTo(x + 40, baseY - 6);
  ctx.lineTo(x + 70, baseY + 26);
  ctx.closePath();
  ctx.fill();
  // Tapered tower with painted bands. Difference h1 recolours the bands.
  const band = diffs.has('h1') ? '#2ec4b6' : '#e94f4f';
  const bands = ['#fff6e3', band, '#fff6e3', band, '#fff6e3'];
  const topY = baseY - 176;
  for (let i = 0; i < bands.length; i++) {
    const y0 = topY + i * 35.2;
    const w0 = 30 + i * 3.4;
    const w1 = 30 + (i + 1) * 3.4;
    ctx.fillStyle = bands[i];
    ctx.beginPath();
    ctx.moveTo(x - w0 / 2, y0);
    ctx.lineTo(x + w0 / 2, y0);
    ctx.lineTo(x + w1 / 2, y0 + 35.2);
    ctx.lineTo(x - w1 / 2, y0 + 35.2);
    ctx.closePath();
    ctx.fill();
  }
  // Gallery, lamp room and cap.
  roundRect(ctx, x - 26, topY - 12, 52, 12, 4, '#2b2340');
  const glow = ctx.createRadialGradient(x, topY - 30, 2, x, topY - 30, 58);
  glow.addColorStop(0, 'rgba(255,224,138,0.95)');
  glow.addColorStop(1, 'rgba(255,224,138,0)');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(x, topY - 30, 58, 0, Math.PI * 2); ctx.fill();
  roundRect(ctx, x - 15, topY - 44, 30, 32, 5, '#ffd56e');
  ctx.strokeStyle = '#2b2340'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x - 15, topY - 44, 30, 32, 5); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 21, topY - 44); ctx.lineTo(x, topY - 66); ctx.lineTo(x + 21, topY - 44);
  ctx.closePath(); ctx.fillStyle = '#2b2340'; ctx.fill();
  // Light beam sweeping left over the water.
  ctx.fillStyle = 'rgba(255,224,138,0.20)';
  ctx.beginPath();
  ctx.moveTo(x - 12, topY - 34);
  ctx.lineTo(x - 250, topY + 26);
  ctx.lineTo(x - 250, topY + 86);
  ctx.closePath(); ctx.fill();
  // Door and two slit windows.
  roundRect(ctx, x - 9, baseY - 34, 18, 34, 8, '#2b2340');
  roundRect(ctx, x - 5, topY + 52, 10, 16, 4, '#2b2340');
  roundRect(ctx, x - 5, topY + 118, 10, 16, 4, '#ffd56e');
}

function shoreHouses(ctx, diffs) {
  const ground = 336;
  const houses = [
    { x: 26, w: 84, h: 92, wall: '#f2d5a0', roof: '#b84a5e' },
    { x: 118, w: 76, h: 118, wall: '#f7e7c3', roof: '#5e6fb8' },
    { x: 200, w: 66, h: 80, wall: '#eec9a3', roof: '#3f8f7a' },
  ];
  for (const house of houses) {
    ctx.fillStyle = house.wall;
    ctx.fillRect(house.x, ground - house.h, house.w, house.h);
    ctx.fillStyle = house.roof;
    ctx.beginPath();
    ctx.moveTo(house.x - 8, ground - house.h);
    ctx.lineTo(house.x + house.w / 2, ground - house.h - 38);
    ctx.lineTo(house.x + house.w + 8, ground - house.h);
    ctx.closePath(); ctx.fill();
    roundRect(ctx, house.x + house.w / 2 - 11, ground - 40, 22, 40, 9, '#6b4632');
  }
  // Windows. Difference h4 puts out the tall house's upper window.
  const lit = '#ffd56e';
  const dark = '#3a3358';
  const windows = [
    [44, 262, lit], [76, 262, lit], [44, 296, dark],
    [136, 240, diffs.has('h4') ? dark : lit], [164, 240, lit],
    [136, 276, lit], [164, 276, dark],
    [218, 272, lit], [240, 272, dark],
  ];
  for (const [x, y, colour] of windows) {
    roundRect(ctx, x, y, 16, 20, 3, colour);
    ctx.strokeStyle = 'rgba(43,35,64,0.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x, y, 16, 20, 3); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 8, y); ctx.lineTo(x + 8, y + 20);
    ctx.stroke();
  }
  // Chimney with a curl of smoke on the middle house.
  ctx.fillStyle = '#8a5a4a';
  ctx.fillRect(168, 176, 16, 34);
  cloud(ctx, 188, 158, 0.42, 'rgba(255,244,224,0.75)');
  cloud(ctx, 208, 140, 0.3, 'rgba(255,244,224,0.55)');
}

function sailboat(ctx, diffs) {
  const hullY = 392;
  const mastX = 318;
  // Reflection shimmer under the hull.
  ctx.fillStyle = 'rgba(255,197,61,0.20)';
  ctx.beginPath(); ctx.ellipse(mastX, hullY + 26, 86, 9, 0, 0, Math.PI * 2); ctx.fill();
  // Mast and rigging.
  ctx.strokeStyle = '#4a3226'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(mastX, hullY - 8); ctx.lineTo(mastX, 196); ctx.stroke();
  ctx.strokeStyle = 'rgba(43,35,64,0.65)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(mastX, 200); ctx.lineTo(mastX - 78, hullY - 14);
  ctx.moveTo(mastX, 200); ctx.lineTo(mastX + 82, hullY - 14);
  ctx.stroke();
  // Difference h6: the pennant at the masthead is missing on the right.
  if (!diffs.has('h6')) flag(ctx, mastX, 192, 0.95, '#ff6b5e');
  // Main sail. Difference h2 recolours it coral.
  ctx.fillStyle = diffs.has('h2') ? '#ff8a75' : '#fff6e3';
  ctx.beginPath();
  ctx.moveTo(mastX + 6, 208);
  ctx.quadraticCurveTo(mastX + 74, 292, mastX + 66, hullY - 18);
  ctx.lineTo(mastX + 6, hullY - 18);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(180,120,80,0.6)'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(mastX + 6, 258); ctx.quadraticCurveTo(mastX + 52, 268, mastX + 62, 300);
  ctx.moveTo(mastX + 6, 316); ctx.quadraticCurveTo(mastX + 48, 324, mastX + 64, 346);
  ctx.stroke();
  // Jib sail on the other side, always cream with a teal stripe.
  ctx.fillStyle = '#ffe9bd';
  ctx.beginPath();
  ctx.moveTo(mastX - 6, 222);
  ctx.quadraticCurveTo(mastX - 58, 300, mastX - 62, hullY - 18);
  ctx.lineTo(mastX - 6, hullY - 18);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2ec4b6'; ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(mastX - 52, 330); ctx.quadraticCurveTo(mastX - 30, 338, mastX - 6, 338);
  ctx.stroke();
  // Hull with a painted waterline.
  ctx.fillStyle = '#7a4a2b';
  ctx.beginPath();
  ctx.moveTo(mastX - 92, hullY - 16);
  ctx.lineTo(mastX + 96, hullY - 16);
  ctx.quadraticCurveTo(mastX + 72, hullY + 22, mastX + 30, hullY + 26);
  ctx.lineTo(mastX - 44, hullY + 26);
  ctx.quadraticCurveTo(mastX - 80, hullY + 16, mastX - 92, hullY - 16);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e94f4f';
  ctx.fillRect(mastX - 90, hullY - 16, 184, 8);
  circle(ctx, mastX - 40, hullY + 4, 7, '#ffd56e');
  circle(ctx, mastX, hullY + 6, 7, '#ffd56e');
  circle(ctx, mastX + 40, hullY + 4, 7, '#ffd56e');
}

function pier(ctx, diffs) {
  const deckY = 428;
  // Deck planks running in from the left edge.
  ctx.fillStyle = '#8a5f3c';
  ctx.fillRect(0, deckY, 252, 16);
  ctx.strokeStyle = 'rgba(74,50,38,0.7)'; ctx.lineWidth = 2;
  for (let x = 18; x < 252; x += 30) {
    ctx.beginPath(); ctx.moveTo(x, deckY); ctx.lineTo(x - 6, deckY + 16); ctx.stroke();
  }
  ctx.fillStyle = '#6b4632';
  for (const x of [26, 108, 190, 238]) ctx.fillRect(x, deckY + 14, 12, 34);
  // Crates and a barrel stacked at the near end.
  const crate = (x, y, s) => {
    ctx.fillStyle = '#c98d54'; ctx.fillRect(x, y, s, s);
    ctx.strokeStyle = '#8a5f3c'; ctx.lineWidth = 3;
    ctx.strokeRect(x + 2, y + 2, s - 4, s - 4);
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x + s, y + s);
    ctx.moveTo(x + s, y); ctx.lineTo(x, y + s);
    ctx.stroke();
  };
  crate(34, deckY - 46, 46);
  crate(84, deckY - 38, 38);
  crate(56, deckY - 84, 38);
  ctx.fillStyle = '#7a4a2b';
  ctx.beginPath(); ctx.ellipse(150, deckY - 22, 19, 24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#4a3226'; ctx.lineWidth = 3;
  for (const dy of [-36, -22, -8]) {
    ctx.beginPath(); ctx.ellipse(150, deckY + dy + 14, 19, 5, 0, 0, Math.PI); ctx.stroke();
  }
  // Difference h7: the harbour cat sitting on the top crate is gone.
  if (!diffs.has('h7')) cat(ctx, 70, deckY - 84, 0.9, '#3a3358');
  // A fisher with a rod at the pier end, and the pier sign.
  person(ctx, 214, deckY, 0.92, '#2e7d8c', '#f2c49b', '#ffc53d');
  ctx.strokeStyle = '#4a3226'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(228, deckY - 52); ctx.lineTo(292, deckY - 96);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,246,227,0.8)'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(292, deckY - 96); ctx.lineTo(292, deckY - 18);
  ctx.stroke();
  circle(ctx, 292, deckY - 14, 4, '#ff6b5e');
  signBoard(ctx, 168, deckY - 118, 86, 34, 'PIER 9', '#fff3d6', '#5e3a1e');
  ctx.fillStyle = '#6b4632';
  ctx.fillRect(206, deckY - 84, 8, 84);
  lampPost(ctx, 128, deckY, 0.82, true);
}

export function drawHarbour(ctx, diffs) {
  skyGradient(ctx, PANEL_W, PANEL_H, [
    [0, '#3b2a6e'], [0.42, '#8a4a7a'], [0.68, '#e97a5e'], [0.78, '#ffb26e'], [1, '#ffb26e'],
  ]);
  // Low sun with a halo, left of the lighthouse beam.
  const halo = ctx.createRadialGradient(150, 212, 6, 150, 212, 110);
  halo.addColorStop(0, 'rgba(255,214,120,0.9)');
  halo.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(150, 212, 110, 0, Math.PI * 2); ctx.fill();
  circle(ctx, 150, 212, 40, '#ffd56e');
  circle(ctx, 150, 212, 40, 'rgba(255,140,90,0.35)');
  cloud(ctx, 96, 74, 0.95, 'rgba(255,214,190,0.85)');
  cloud(ctx, 330, 56, 0.8, 'rgba(255,214,190,0.7)');
  cloud(ctx, 452, 108, 0.65, 'rgba(255,214,190,0.6)');
  cloud(ctx, 238, 118, 0.55, 'rgba(255,196,170,0.55)');
  // Gulls. Difference h3 removes the highest gull on the right.
  bird(ctx, 252, 84, 1, '#2b2340');
  bird(ctx, 292, 104, 0.8, '#2b2340');
  bird(ctx, 206, 112, 0.7, '#2b2340');
  if (!diffs.has('h3')) bird(ctx, 408, 64, 1.05, '#2b2340');
  bird(ctx, 448, 88, 0.75, '#2b2340');
  // Far headland silhouette behind the houses.
  ctx.fillStyle = '#5e4470';
  ctx.beginPath();
  ctx.moveTo(0, 336);
  ctx.lineTo(0, 286); ctx.lineTo(90, 252); ctx.lineTo(190, 282);
  ctx.lineTo(300, 262); ctx.lineTo(420, 300); ctx.lineTo(592, 286);
  ctx.lineTo(592, 336);
  ctx.closePath(); ctx.fill();
  shoreHouses(ctx, diffs);
  lighthouse(ctx, diffs);
  // Sea.
  const sea = ctx.createLinearGradient(0, 336, 0, PANEL_H);
  sea.addColorStop(0, '#e97a5e');
  sea.addColorStop(0.25, '#7a5a8c');
  sea.addColorStop(1, '#2e3a6e');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 336, PANEL_W, PANEL_H - 336);
  // Sun glitter path and wavelets.
  ctx.fillStyle = 'rgba(255,213,110,0.5)';
  for (let i = 0; i < 9; i++) {
    const y = 348 + i * 14;
    const w = 26 + i * 9;
    roundRect(ctx, 150 - w / 2 + (i % 2 ? 8 : -8), y, w, 5, 3, 'rgba(255,213,110,0.45)');
  }
  ctx.strokeStyle = 'rgba(255,246,227,0.4)';
  ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  const waves = [[286, 356], [420, 348], [520, 366], [352, 436], [470, 442], [548, 428], [262, 462], [404, 466]];
  for (const [x, y] of waves) {
    ctx.beginPath();
    ctx.moveTo(x - 18, y);
    ctx.quadraticCurveTo(x - 6, y - 6, x + 4, y);
    ctx.quadraticCurveTo(x + 14, y + 5, x + 24, y - 1);
    ctx.stroke();
  }
  sailboat(ctx, diffs);
  // Small rowboat tied up on the right. Difference h5 recolours the buoy.
  ctx.fillStyle = '#3f8f7a';
  ctx.beginPath();
  ctx.moveTo(448, 430); ctx.lineTo(516, 430);
  ctx.quadraticCurveTo(504, 450, 482, 452);
  ctx.lineTo(466, 452);
  ctx.quadraticCurveTo(454, 446, 448, 430);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#c98d54'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(478, 430); ctx.lineTo(452, 408); ctx.stroke();
  const buoy = diffs.has('h5') ? '#ffc53d' : '#e94f4f';
  circle(ctx, 540, 404, 15, buoy);
  ctx.fillStyle = '#fff6e3';
  ctx.fillRect(525, 398, 30, 9);
  circle(ctx, 540, 388, 6, buoy);
  ctx.strokeStyle = 'rgba(255,246,227,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(540, 422, 24, 5, 0, 0, Math.PI * 2); ctx.stroke();
  pier(ctx, diffs);
}
