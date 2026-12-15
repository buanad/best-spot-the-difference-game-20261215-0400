// Level 2 scene painter: "Night Market".
// drawMarket(ctx, diffs) paints the panel; `diffs` holds the difference ids
// switched ON for this panel. Difference centres live in scenes.js.
import { skyGradient, circle, star, lampPost, person, cat, signBoard, roundRect } from './paint.js';
import { PANEL_W, PANEL_H } from './config.js';

function stringLights(ctx, y, sag, colours, phase) {
  ctx.strokeStyle = 'rgba(20,16,40,0.9)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-6, y);
  ctx.quadraticCurveTo(PANEL_W / 2, y + sag * 2, PANEL_W + 6, y);
  ctx.stroke();
  const bulbs = 15;
  for (let i = 0; i < bulbs; i++) {
    const t = (i + 0.5) / bulbs;
    const x = -6 + t * (PANEL_W + 12);
    const yy = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * (y + sag * 2) + t * t * y;
    const colour = colours[(i + phase) % colours.length];
    const glow = ctx.createRadialGradient(x, yy + 10, 1, x, yy + 10, 20);
    glow.addColorStop(0, colour);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.4;
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(x, yy + 10, 20, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(20,16,40,0.9)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x, yy + 6); ctx.stroke();
    circle(ctx, x, yy + 11, 5.5, colour);
  }
}

function awning(ctx, x, y, w, stripeA, stripeB) {
  const stripes = 8;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? stripeA : stripeB;
    ctx.beginPath();
    ctx.moveTo(x + i * sw, y + 26);
    ctx.lineTo(x + i * sw + 10, y);
    ctx.lineTo(x + (i + 1) * sw + 10, y);
    ctx.lineTo(x + (i + 1) * sw, y + 26);
    ctx.closePath(); ctx.fill();
    // Scalloped front edge.
    ctx.beginPath();
    ctx.arc(x + i * sw + sw / 2, y + 26, sw / 2, 0, Math.PI);
    ctx.fill();
  }
}

function stallFrame(ctx, x, w, topY, counterY) {
  ctx.strokeStyle = '#4a3226';
  ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 8, counterY + 92); ctx.lineTo(x + 8, topY + 20);
  ctx.moveTo(x + w - 8, counterY + 92); ctx.lineTo(x + w - 8, topY + 20);
  ctx.stroke();
  // Counter box with a warm front panel.
  roundRect(ctx, x, counterY, w, 92, 8, '#7a4a2b');
  roundRect(ctx, x + 10, counterY + 12, w - 20, 68, 6, '#96603a');
  ctx.fillStyle = '#c98d54';
  ctx.fillRect(x - 6, counterY - 8, w + 12, 12);
}

function fruitStall(ctx, diffs) {
  const x = 22; const w = 176; const counterY = 322;
  stallFrame(ctx, x, w, 196, counterY);
  // Difference m2: the awning's pale stripes turn butter-yellow.
  awning(ctx, x - 8, 196, w + 16, '#e94f4f', diffs.has('m2') ? '#ffd56e' : '#fff3d6');
  signBoard(ctx, x + 38, 238, 100, 34, 'FRUIT', '#fff3d6', '#8a3a2e');
  // Crates of produce on the counter. Difference m3 turns the oranges green.
  const piles = [
    { cx: 62, colour: diffs.has('m3') ? '#8fd14f' : '#ff9f2e', leaf: '#3f8f4f' },
    { cx: 112, colour: '#e94f4f', leaf: '#3f8f4f' },
    { cx: 160, colour: '#ffd56e', leaf: '#e97a5e' },
  ];
  for (const pile of piles) {
    ctx.fillStyle = '#8a5f3c';
    ctx.fillRect(pile.cx - 24, counterY - 16, 48, 16);
    const rows = [[-14, -22], [0, -26], [14, -22], [-7, -36], [8, -36], [0, -46]];
    for (const [dx, dy] of rows) circle(ctx, pile.cx + dx, counterY + dy, 10, pile.colour);
    circle(ctx, pile.cx + 2, counterY - 54, 5, pile.leaf);
  }
  // Hanging scale and paper bags beside the stall.
  ctx.strokeStyle = '#2b2340'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(186, 232); ctx.lineTo(186, 262); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(186, 268, 17, 6, 0, 0, Math.PI); ctx.fillStyle = '#c9ced6'; ctx.fill();
  roundRect(ctx, 30, 424, 30, 38, 4, '#e8d9b8');
  roundRect(ctx, 66, 432, 26, 30, 4, '#dcc7a0');
  circle(ctx, 45, 424, 9, '#ff9f2e');
  circle(ctx, 79, 432, 8, '#e94f4f');
}

function lanternStall(ctx, diffs) {
  const x = 216; const w = 184; const counterY = 322;
  stallFrame(ctx, x, w, 188, counterY);
  awning(ctx, x - 8, 188, w + 16, '#2e7d8c', '#fff3d6');
  // Difference m4: the tea sign reads PIE on the right.
  signBoard(ctx, x + 52, 232, 80, 34, diffs.has('m4') ? 'PIE' : 'TEA', '#2b2340', '#ffd56e');
  // Row of hanging paper lanterns under the awning.
  // Difference m1: the middle lantern burns teal instead of red.
  const lanterns = [
    { x: 244, colour: '#ffc53d' },
    { x: 282, colour: '#ff6b5e' },
    { x: 320, colour: diffs.has('m1') ? '#2ec4b6' : '#e94f4f' },
    { x: 358, colour: '#ff9f2e' },
    { x: 392, colour: '#ff6b9d' },
  ];
  for (const lantern of lanterns) {
    ctx.strokeStyle = 'rgba(20,16,40,0.9)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(lantern.x, 214); ctx.lineTo(lantern.x, 232); ctx.stroke();
    const glow = ctx.createRadialGradient(lantern.x, 252, 2, lantern.x, 252, 34);
    glow.addColorStop(0, lantern.colour);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.45; ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(lantern.x, 252, 34, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = lantern.colour;
    ctx.beginPath(); ctx.ellipse(lantern.x, 252, 16, 20, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(90,30,30,0.45)'; ctx.lineWidth = 1.8;
    for (const dx of [-9, 0, 9]) {
      ctx.beginPath(); ctx.ellipse(lantern.x + dx * 0.4, 252, 5, 20, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = '#8a3a2e';
    ctx.fillRect(lantern.x - 7, 230, 14, 5);
    ctx.fillRect(lantern.x - 7, 269, 14, 5);
    ctx.strokeStyle = '#ffc53d'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(lantern.x, 274); ctx.lineTo(lantern.x, 288); ctx.stroke();
  }
  // Steamer baskets and cups on the counter.
  for (const cx of [252, 308, 364]) {
    ctx.fillStyle = '#d9b380';
    ctx.beginPath(); ctx.ellipse(cx, counterY - 12, 26, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - 26, counterY - 24, 52, 13);
    ctx.beginPath(); ctx.ellipse(cx, counterY - 24, 26, 9, 0, 0, Math.PI * 2); ctx.fillStyle = '#e8cc9e'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,246,227,0.75)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 8, counterY - 38);
    ctx.quadraticCurveTo(cx - 14, counterY - 50, cx - 6, counterY - 60);
    ctx.moveTo(cx + 8, counterY - 38);
    ctx.quadraticCurveTo(cx + 2, counterY - 50, cx + 10, counterY - 60);
    ctx.stroke();
  }
}

function toyStall(ctx, diffs) {
  const x = 418; const w = 156; const counterY = 322;
  stallFrame(ctx, x, w, 196, counterY);
  awning(ctx, x - 8, 196, w + 16, '#7a4a9e', '#ffe9bd');
  signBoard(ctx, x + 28, 238, 100, 34, 'TOYS', '#fff3d6', '#5e3a7a');
  // Pinwheels in a bucket.
  for (const [cx, colour] of [[448, '#ff6b5e'], [478, '#2ec4b6'], [508, '#ffc53d']]) {
    ctx.strokeStyle = '#4a3226'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx, counterY - 4); ctx.lineTo(cx, counterY - 44); ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + 0.5;
      ctx.fillStyle = colour;
      ctx.beginPath();
      ctx.moveTo(cx, counterY - 52);
      ctx.lineTo(cx + Math.cos(a) * 17, counterY - 52 + Math.sin(a) * 17);
      ctx.lineTo(cx + Math.cos(a + 0.9) * 10, counterY - 52 + Math.sin(a + 0.9) * 10);
      ctx.closePath(); ctx.fill();
    }
    circle(ctx, cx, counterY - 52, 4, '#fff3d6');
  }
  // Toy drums and a kite leaning on the counter front.
  circle(ctx, 452, 382, 21, '#e94f4f');
  circle(ctx, 452, 382, 13, '#fff3d6');
  circle(ctx, 504, 388, 17, '#2e7d8c');
  circle(ctx, 504, 388, 10, '#ffe9bd');
  ctx.fillStyle = '#ff9f2e';
  ctx.beginPath();
  ctx.moveTo(548, 348); ctx.lineTo(572, 384); ctx.lineTo(548, 428); ctx.lineTo(524, 384);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2ec4b6';
  ctx.beginPath();
  ctx.moveTo(548, 348); ctx.lineTo(572, 384); ctx.lineTo(548, 384);
  ctx.closePath(); ctx.fill();
  // Difference m5: the big balloon tied to the stall post is missing.
  if (!diffs.has('m5')) {
    ctx.strokeStyle = 'rgba(255,246,227,0.85)'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(566, 300);
    ctx.quadraticCurveTo(552, 252, 560, 212);
    ctx.stroke();
    const glow = ctx.createRadialGradient(560, 178, 4, 560, 178, 52);
    glow.addColorStop(0, 'rgba(255,107,157,0.55)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(560, 178, 52, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff6b9d';
    ctx.beginPath(); ctx.ellipse(560, 176, 27, 34, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(549, 162, 9, 15, -0.4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fill();
    ctx.fillStyle = '#d94f7e';
    ctx.beginPath();
    ctx.moveTo(554, 209); ctx.lineTo(566, 209); ctx.lineTo(560, 218);
    ctx.closePath(); ctx.fill();
  }
}

export function drawMarket(ctx, diffs) {
  skyGradient(ctx, PANEL_W, PANEL_H, [
    [0, '#141033'], [0.5, '#2a1c5e'], [0.78, '#4a2a6e'], [1, '#4a2a6e'],
  ]);
  // Stars scattered over the rooftops.
  const stars = [[40, 40, 5], [110, 84, 4], [180, 34, 6], [250, 70, 4], [330, 36, 5],
    [398, 82, 4], [452, 40, 5], [70, 132, 4], [300, 116, 4], [540, 120, 4]];
  for (const [x, y, r] of stars) star(ctx, x, y, r, '#ffe9a8');
  // Difference m6: crescent moon on the left, full moon on the right.
  const halo = ctx.createRadialGradient(516, 64, 4, 516, 64, 66);
  halo.addColorStop(0, 'rgba(255,240,190,0.8)');
  halo.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(516, 64, 66, 0, Math.PI * 2); ctx.fill();
  circle(ctx, 516, 64, 27, '#fff3c9');
  if (!diffs.has('m6')) circle(ctx, 531, 56, 23, '#1d1445');
  else {
    circle(ctx, 506, 56, 5, 'rgba(214,190,130,0.7)');
    circle(ctx, 524, 74, 4, 'rgba(214,190,130,0.7)');
  }
  // Rooftop silhouettes behind the stalls.
  ctx.fillStyle = '#1d1445';
  ctx.beginPath();
  ctx.moveTo(0, 250);
  ctx.lineTo(0, 196); ctx.lineTo(70, 168); ctx.lineTo(140, 196);
  ctx.lineTo(210, 176); ctx.lineTo(300, 204); ctx.lineTo(380, 172);
  ctx.lineTo(470, 200); ctx.lineTo(592, 182); ctx.lineTo(592, 250);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd56e';
  for (const [x, y] of [[52, 214], [238, 216], [352, 208], [512, 214]]) {
    roundRect(ctx, x, y, 13, 17, 2, '#ffd56e');
  }
  stringLights(ctx, 96, 34, ['#ffc53d', '#ff6b5e', '#2ec4b6', '#ff6b9d'], 0);
  stringLights(ctx, 142, 26, ['#2ec4b6', '#ffc53d', '#ff6b9d', '#ff9f2e'], 2);
  // Cobblestone ground with warm light pools.
  ctx.fillStyle = '#3a2a5e';
  ctx.fillRect(0, 414, PANEL_W, PANEL_H - 414);
  ctx.fillStyle = 'rgba(255,197,61,0.13)';
  for (const cx of [110, 308, 496]) {
    ctx.beginPath(); ctx.ellipse(cx, 438, 104, 20, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(185,174,222,0.35)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 3; row++) {
    const y = 428 + row * 16;
    for (let x = (row % 2) * 26; x < PANEL_W; x += 52) {
      ctx.beginPath(); ctx.ellipse(x + 24, y, 24, 7, 0, 0, Math.PI); ctx.stroke();
    }
  }
  fruitStall(ctx, diffs);
  lanternStall(ctx, diffs);
  toyStall(ctx, diffs);
  // Shoppers in front of the stalls.
  // Difference m7: the left shopper's hat changes colour.
  person(ctx, 206, 462, 1.02, '#e97a5e', '#f2c49b', diffs.has('m7') ? '#7a4a9e' : '#ffc53d');
  person(ctx, 414, 466, 0.96, '#2ec4b6', '#c98a5e', null);
  person(ctx, 96, 468, 0.8, '#5e6fb8', '#f2c49b', '#e94f4f');
  // Shopping basket at the middle shopper's feet.
  ctx.fillStyle = '#c98d54';
  ctx.beginPath();
  ctx.moveTo(424, 442); ctx.lineTo(458, 442); ctx.lineTo(452, 466); ctx.lineTo(430, 466);
  ctx.closePath(); ctx.fill();
  circle(ctx, 436, 440, 8, '#ff9f2e');
  circle(ctx, 450, 440, 8, '#8fd14f');
  // Difference m8: the market cat under the lantern stall is gone.
  if (!diffs.has('m8')) cat(ctx, 330, 462, 0.95, '#f2a65e');
  lampPost(ctx, 14, 466, 0.9, true);
  lampPost(ctx, 580, 466, 0.9, true);
}
