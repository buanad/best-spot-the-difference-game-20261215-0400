// Lantern Lane — boot, render loop and panel framing.
// Two near-identical painted scenes side by side; click the differences.
import {
  STAGE_W, STAGE_H, PANEL_W, PANEL_H, PANEL_LEFT, PANEL_RIGHT, PANEL_RADIUS, PALETTE,
} from './config.js';
import { createGame, updateGame } from './state.js';
import { drawBackdrop, drawHud, drawBottomBar, drawOverlay } from './hud.js';
import { drawFoundMarkers, drawBursts, drawWrongMarks, drawHintPulse, drawKeyboardCursor } from './effects.js';
import { attachInput } from './input.js';
import { applyShotStage } from './shots.js';
import { roundRect } from './paint.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const game = createGame();
const staged = applyShotStage(game, window.location.search);
attachInput(canvas, game);

// Fit the 1280x800 stage into the window, keeping its aspect ratio.
function fitStage() {
  const scale = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
  canvas.style.width = `${Math.floor(STAGE_W * scale)}px`;
  canvas.style.height = `${Math.floor(STAGE_H * scale)}px`;
}
window.addEventListener('resize', fitStage);
fitStage();

function drawPanel(origin, diffs, label, labelColour) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(origin.x, origin.y, PANEL_W, PANEL_H, PANEL_RADIUS);
  ctx.clip();
  ctx.translate(origin.x, origin.y);
  game.level.paint(ctx, diffs);
  ctx.restore();
  // Frame and a soft inner shadow line.
  ctx.strokeStyle = 'rgba(255,243,214,0.85)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(origin.x, origin.y, PANEL_W, PANEL_H, PANEL_RADIUS);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(23,18,43,0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(origin.x + 5, origin.y + 5, PANEL_W - 10, PANEL_H - 10, PANEL_RADIUS - 4);
  ctx.stroke();
  // Picture label chip, top-left corner of each panel.
  ctx.font = '800 19px Georgia, serif';
  const chipW = ctx.measureText(label).width + 34;
  roundRect(ctx, origin.x + 14, origin.y + 14, chipW, 36, 18, 'rgba(23,18,43,0.82)');
  ctx.strokeStyle = labelColour;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(origin.x + 14, origin.y + 14, chipW, 36, 18);
  ctx.stroke();
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, origin.x + 14 + chipW / 2, origin.y + 33);
  ctx.textBaseline = 'alphabetic';
}

function render() {
  drawBackdrop(ctx);
  drawHud(ctx, game);
  const shaking = game.shakeUntil > game.now;
  const shakeX = shaking ? Math.sin(game.now / 18) * 5 : 0;
  ctx.save();
  ctx.translate(shakeX, 0);
  drawPanel(PANEL_LEFT, new Set(), '① ORIGINAL', PALETTE.teal);
  drawPanel(PANEL_RIGHT, new Set(game.level.differences.map((d) => d.id)), '② CHANGED', PALETTE.coral);
  drawHintPulse(ctx, game);
  drawFoundMarkers(ctx, game);
  drawBursts(ctx, game);
  drawWrongMarks(ctx, game);
  drawKeyboardCursor(ctx, game);
  ctx.restore();
  drawBottomBar(ctx, game);
  if (game.screen !== 'play') drawOverlay(ctx, game);
}

let last = performance.now();
let frames = 0;
function frame(nowMs) {
  const dt = Math.min(100, nowMs - last);
  last = nowMs;
  updateGame(game, dt);
  render();
  frames += 1;
  if (staged && frames === 3) window.__shotReady = true;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Hooks for the maker's playtest driver (not used by the game itself).
window.__game = game;
window.__staged = staged;
