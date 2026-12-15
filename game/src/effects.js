// Marker rings, find bursts, wrong-click crosses, hint pulses and the
// keyboard magnifier cursor. All drawn over the picture panels.
import { PANEL_LEFT, PANEL_RIGHT, MARKER_RADIUS, PALETTE } from './config.js';
import { ring, circle } from './paint.js';

const ORIGINS = [PANEL_LEFT, PANEL_RIGHT];

export function drawFoundMarkers(ctx, game) {
  for (const diff of game.level.differences) {
    if (!game.found.has(diff.id)) continue;
    for (const origin of ORIGINS) {
      const x = origin.x + diff.x;
      const y = origin.y + diff.y;
      ring(ctx, x, y, MARKER_RADIUS + 4, 'rgba(23,18,43,0.55)', 9);
      ring(ctx, x, y, MARKER_RADIUS, PALETTE.gold, 5.5);
      ring(ctx, x, y, MARKER_RADIUS - 7, 'rgba(255,243,214,0.9)', 2.4);
      // Small check badge at the top of the ring.
      circle(ctx, x, y - MARKER_RADIUS, 13, PALETTE.good);
      ctx.strokeStyle = '#173d1e';
      ctx.lineWidth = 3.4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 6, y - MARKER_RADIUS);
      ctx.lineTo(x - 1.5, y - MARKER_RADIUS + 5);
      ctx.lineTo(x + 7, y - MARKER_RADIUS - 5);
      ctx.stroke();
    }
  }
}

export function drawBursts(ctx, game) {
  for (const burst of game.bursts) {
    const t = (game.now - burst.born) / 700;
    if (t < 0 || t > 1) continue;
    const origin = ORIGINS[burst.panel];
    const x = origin.x + burst.x;
    const y = origin.y + burst.y;
    ctx.globalAlpha = 1 - t;
    ring(ctx, x, y, MARKER_RADIUS + t * 34, PALETTE.gold, 4);
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2 + 0.4;
      const dist = 20 + t * 52;
      circle(ctx, x + Math.cos(angle) * dist, y + Math.sin(angle) * dist, 4.5 - t * 2.5, i % 2 ? PALETTE.gold : PALETTE.cream);
    }
    ctx.globalAlpha = 1;
  }
}

export function drawWrongMarks(ctx, game) {
  for (const mark of game.wrongMarks) {
    const origin = ORIGINS[mark.panel];
    const x = origin.x + mark.x;
    const y = origin.y + mark.y;
    const left = Math.max(0, (mark.until - game.now) / 900);
    ctx.globalAlpha = Math.min(1, left * 1.6);
    ctx.strokeStyle = PALETTE.bad;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    const r = 17;
    ctx.beginPath();
    ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r);
    ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

export function drawHintPulse(ctx, game) {
  if (!game.hintPulse) return;
  const diff = game.level.differences.find((d) => d.id === game.hintPulse.id);
  if (!diff) return;
  const phase = (game.now % 900) / 900;
  for (const origin of ORIGINS) {
    const x = origin.x + diff.x;
    const y = origin.y + diff.y;
    ctx.globalAlpha = 0.95 - phase * 0.55;
    ring(ctx, x, y, 30 + phase * 30, PALETTE.teal, 5);
    ring(ctx, x, y, 30, PALETTE.teal, 3.5);
    ctx.globalAlpha = 1;
  }
}

export function drawKeyboardCursor(ctx, game) {
  if (!game.cursorVisible || game.screen !== 'play') return;
  const origin = ORIGINS[game.cursor.panel];
  const x = origin.x + game.cursor.x;
  const y = origin.y + game.cursor.y;
  ring(ctx, x, y, 30, 'rgba(23,18,43,0.6)', 8);
  ring(ctx, x, y, 30, '#ffffff', 4);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 12, y); ctx.lineTo(x + 12, y);
  ctx.moveTo(x, y - 12); ctx.lineTo(x, y + 12);
  ctx.stroke();
  // Magnifier handle.
  ctx.beginPath();
  ctx.moveTo(x + 21, y + 21);
  ctx.lineTo(x + 40, y + 40);
  ctx.stroke();
}
