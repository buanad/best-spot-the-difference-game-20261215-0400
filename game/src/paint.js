// Shared canvas painting helpers used by every scene painter.
// All coordinates are panel-local (see config.js PANEL_W / PANEL_H).

export function skyGradient(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function circle(ctx, x, y, r, colour) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
}

export function ring(ctx, x, y, r, colour, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function roundRect(ctx, x, y, w, h, r, colour) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  if (colour) { ctx.fillStyle = colour; ctx.fill(); }
}

export function cloud(ctx, x, y, scale, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, 46 * scale, 17 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x - 30 * scale, y + 6 * scale, 30 * scale, 13 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 32 * scale, y + 6 * scale, 32 * scale, 14 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 2 * scale, y - 11 * scale, 28 * scale, 15 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function bird(ctx, x, y, scale, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2.6 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 13 * scale, y);
  ctx.quadraticCurveTo(x - 5 * scale, y - 8 * scale, x, y);
  ctx.quadraticCurveTo(x + 5 * scale, y - 8 * scale, x + 13 * scale, y);
  ctx.stroke();
}

export function star(ctx, x, y, r, colour) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(angle) * rad;
    const py = y + Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
}

export function tree(ctx, x, groundY, scale, leaf, trunk) {
  ctx.fillStyle = trunk;
  ctx.fillRect(x - 7 * scale, groundY - 86 * scale, 14 * scale, 86 * scale);
  ctx.beginPath();
  ctx.moveTo(x, groundY - 60 * scale);
  ctx.lineTo(x - 34 * scale, groundY - 104 * scale);
  ctx.lineTo(x - 24 * scale, groundY - 108 * scale);
  ctx.lineTo(x, groundY - 78 * scale);
  ctx.lineTo(x + 26 * scale, groundY - 112 * scale);
  ctx.lineTo(x + 36 * scale, groundY - 106 * scale);
  ctx.lineTo(x, groundY - 66 * scale);
  ctx.closePath();
  ctx.fill();
  circle(ctx, x, groundY - 128 * scale, 46 * scale, leaf);
  circle(ctx, x - 38 * scale, groundY - 102 * scale, 32 * scale, leaf);
  circle(ctx, x + 38 * scale, groundY - 102 * scale, 32 * scale, leaf);
  circle(ctx, x - 14 * scale, groundY - 142 * scale, 12 * scale, 'rgba(255,255,255,0.18)');
}

export function lampPost(ctx, x, groundY, scale, glow) {
  ctx.strokeStyle = '#2b2340';
  ctx.lineWidth = 5 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, groundY);
  ctx.lineTo(x, groundY - 104 * scale);
  ctx.stroke();
  if (glow) {
    const g = ctx.createRadialGradient(x, groundY - 116 * scale, 2, x, groundY - 116 * scale, 44 * scale);
    g.addColorStop(0, 'rgba(255,213,110,0.85)');
    g.addColorStop(1, 'rgba(255,213,110,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, groundY - 116 * scale, 44 * scale, 0, Math.PI * 2);
    ctx.fill();
  }
  roundRect(ctx, x - 11 * scale, groundY - 130 * scale, 22 * scale, 28 * scale, 6 * scale, '#2b2340');
  roundRect(ctx, x - 7 * scale, groundY - 126 * scale, 14 * scale, 20 * scale, 4 * scale, glow ? '#ffd56e' : '#8b93a8');
  ctx.beginPath();
  ctx.moveTo(x - 15 * scale, groundY - 130 * scale);
  ctx.lineTo(x, groundY - 144 * scale);
  ctx.lineTo(x + 15 * scale, groundY - 130 * scale);
  ctx.closePath();
  ctx.fillStyle = '#2b2340';
  ctx.fill();
}

// A simple storybook person: head, coat, legs. `hat` is a colour or null.
export function person(ctx, x, groundY, scale, coat, skin, hat) {
  ctx.strokeStyle = '#33304d';
  ctx.lineWidth = 6 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 3 * scale, groundY - 34 * scale);
  ctx.lineTo(x - 8 * scale, groundY);
  ctx.moveTo(x + 3 * scale, groundY - 34 * scale);
  ctx.lineTo(x + 9 * scale, groundY);
  ctx.stroke();
  roundRect(ctx, x - 13 * scale, groundY - 78 * scale, 26 * scale, 48 * scale, 10 * scale, coat);
  ctx.strokeStyle = coat;
  ctx.lineWidth = 7 * scale;
  ctx.beginPath();
  ctx.moveTo(x - 12 * scale, groundY - 68 * scale);
  ctx.lineTo(x - 20 * scale, groundY - 42 * scale);
  ctx.moveTo(x + 12 * scale, groundY - 68 * scale);
  ctx.lineTo(x + 20 * scale, groundY - 44 * scale);
  ctx.stroke();
  circle(ctx, x, groundY - 92 * scale, 13 * scale, skin);
  if (hat) {
    ctx.fillStyle = hat;
    ctx.beginPath();
    ctx.ellipse(x, groundY - 100 * scale, 19 * scale, 6 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    roundRect(ctx, x - 11 * scale, groundY - 118 * scale, 22 * scale, 19 * scale, 6 * scale, hat);
  } else {
    ctx.beginPath();
    ctx.arc(x, groundY - 96 * scale, 13 * scale, Math.PI, Math.PI * 2);
    ctx.fillStyle = '#4a3226';
    ctx.fill();
  }
}

export function cat(ctx, x, groundY, scale, fur) {
  ctx.fillStyle = fur;
  ctx.beginPath();
  ctx.ellipse(x, groundY - 13 * scale, 21 * scale, 13 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  circle(ctx, x + 19 * scale, groundY - 24 * scale, 11 * scale, fur);
  ctx.beginPath();
  ctx.moveTo(x + 11 * scale, groundY - 31 * scale);
  ctx.lineTo(x + 13 * scale, groundY - 42 * scale);
  ctx.lineTo(x + 19 * scale, groundY - 33 * scale);
  ctx.moveTo(x + 21 * scale, groundY - 33 * scale);
  ctx.lineTo(x + 27 * scale, groundY - 42 * scale);
  ctx.lineTo(x + 28 * scale, groundY - 30 * scale);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = fur;
  ctx.lineWidth = 5 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 19 * scale, groundY - 16 * scale);
  ctx.quadraticCurveTo(x - 34 * scale, groundY - 30 * scale, x - 28 * scale, groundY - 44 * scale);
  ctx.stroke();
  circle(ctx, x + 22 * scale, groundY - 25 * scale, 1.8 * scale, '#241a45');
}

export function signBoard(ctx, x, y, w, h, text, board, ink) {
  roundRect(ctx, x, y, w, h, 7, board);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x + 4, y + 4, w - 8, h - 8, 5);
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.font = `800 ${Math.round(h * 0.52)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
}

export function flag(ctx, x, y, scale, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + 18 * scale, y - 5 * scale, x + 34 * scale, y + 2 * scale);
  ctx.quadraticCurveTo(x + 17 * scale, y + 8 * scale, x, y + 14 * scale);
  ctx.closePath();
  ctx.fill();
}
