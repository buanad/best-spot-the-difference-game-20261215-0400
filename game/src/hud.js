// Heads-up display: title bar, the big remaining counter, score, hearts,
// timer bar, progress pips, toast line and the overlay screens.
import { STAGE_W, STAGE_H, PALETTE, FONT_HUD, FONT_BIG, FONT_SMALL, FONT_TINY } from './config.js';
import { roundRect, circle } from './paint.js';
import { remaining } from './state.js';
import { LEVELS } from './scenes.js';

export const HINT_BUTTON = { x: 1032, y: 78, w: 224, h: 52 };
export const PAUSE_BUTTON = { x: 1032, y: 16, w: 224, h: 50 };
export const PRIMARY_BUTTON = { x: 440, y: 560, w: 400, h: 72 };
export const SECONDARY_BUTTON = { x: 490, y: 648, w: 300, h: 54 };

export function drawBackdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, STAGE_H);
  g.addColorStop(0, '#2e2160');
  g.addColorStop(0.55, '#241a45');
  g.addColorStop(1, '#17122b');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  // Faint lantern dots drifting in the backdrop.
  ctx.fillStyle = 'rgba(255,197,61,0.16)';
  const dots = [[60, 60], [180, 130], [1120, 90], [1210, 150], [90, 720], [1190, 730], [640, 40]];
  for (const [x, y] of dots) circle(ctx, x, y, 5, 'rgba(255,197,61,0.20)');
}

function heart(ctx, x, y, scale, filled) {
  ctx.beginPath();
  ctx.moveTo(x, y + 12 * scale);
  ctx.bezierCurveTo(x - 18 * scale, y - 4 * scale, x - 10 * scale, y - 18 * scale, x, y - 8 * scale);
  ctx.bezierCurveTo(x + 10 * scale, y - 18 * scale, x + 18 * scale, y - 4 * scale, x, y + 12 * scale);
  ctx.closePath();
  ctx.fillStyle = filled ? PALETTE.bad : 'rgba(185,174,222,0.30)';
  ctx.fill();
}

function button(ctx, rect, label, fill, ink) {
  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, 14, fill);
  ctx.strokeStyle = 'rgba(255,243,214,0.55)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(rect.x + 2, rect.y + 2, rect.w - 4, rect.h - 4, 12);
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.font = FONT_HUD;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1);
}

export function drawHud(ctx, game) {
  // Level name and scene tagline, top left.
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = '800 29px Georgia, serif';
  ctx.fillText(`Level ${game.levelIndex + 1} · ${game.level.name}`, 28, 50);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = FONT_TINY;
  ctx.fillText(game.level.tagline, 28, 80);

  // Hearts and score under the level name.
  for (let i = 0; i < 5; i++) heart(ctx, 48 + i * 42, 116, 1.05, i < game.hearts);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = FONT_HUD;
  ctx.fillText(`Score ${game.score}`, 268, 126);
  if (game.combo >= 2) {
    ctx.fillStyle = PALETTE.teal;
    ctx.font = '700 21px Georgia, serif';
    ctx.fillText(`Combo x${game.combo}`, 268, 100);
  }

  // The hero counter: how many differences remain, impossible to miss.
  const left = remaining(game);
  const counterText = left === 1 ? '1 difference left' : `${left} differences left`;
  roundRect(ctx, 404, 14, 472, 92, 22, '#17122b');
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.roundRect(404, 14, 472, 92, 22);
  ctx.stroke();
  ctx.fillStyle = PALETTE.cream;
  ctx.font = FONT_BIG;
  ctx.textAlign = 'center';
  ctx.fillText(counterText, 640, 72);
  // Progress pips: gold = found, hollow = still hiding.
  const total = game.level.differences.length;
  const pipGap = 34;
  const startX = 640 - ((total - 1) * pipGap) / 2;
  for (let i = 0; i < total; i++) {
    const x = startX + i * pipGap;
    if (i < game.found.size) {
      circle(ctx, x, 92, 9, PALETTE.gold);
      ctx.strokeStyle = '#173d1e'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 4, 92); ctx.lineTo(x - 1, 96); ctx.lineTo(x + 5, 87);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, 92, 9, 0, Math.PI * 2);
      ctx.strokeStyle = PALETTE.muted; ctx.lineWidth = 2.6;
      ctx.stroke();
    }
  }
  ctx.fillStyle = PALETTE.muted;
  ctx.font = FONT_TINY;
  ctx.fillText(`${game.found.size} of ${total} found`, 640, 128);

  // Pause and hint buttons, top right.
  button(ctx, PAUSE_BUTTON, game.screen === 'paused' ? '▶  Resume (P)' : '❚❚  Pause (P)', '#3a2a6e', PALETTE.cream);
  button(ctx, HINT_BUTTON, `💡 Hint × ${game.hints}  (H)`, game.hints > 0 ? '#8a5a12' : '#3a3358', PALETTE.cream);

  // Timer bar across the top of the panels, draining gold to red.
  const frac = Math.max(0, game.timeLeft / game.level.seconds);
  roundRect(ctx, 24, 146, 1232, 18, 9, 'rgba(23,18,43,0.85)');
  const barColour = frac > 0.35 ? PALETTE.gold : frac > 0.15 ? '#ff9f2e' : PALETTE.bad;
  if (frac > 0) roundRect(ctx, 24, 146, Math.max(18, 1232 * frac), 18, 9, barColour);
  const mins = Math.floor(game.timeLeft / 60);
  const secs = Math.floor(game.timeLeft % 60);
  ctx.fillStyle = '#17122b';
  ctx.font = '800 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${mins}:${String(secs).padStart(2, '0')}`, 640, 160);
}

export function drawBottomBar(ctx, game) {
  ctx.textAlign = 'center';
  if (game.toast) {
    const colour = game.toast.kind === 'good' ? PALETTE.good
      : game.toast.kind === 'bad' ? PALETTE.bad : PALETTE.cream;
    ctx.fillStyle = colour;
    ctx.font = '700 27px Georgia, serif';
    ctx.fillText(game.toast.text, 640, 706);
  } else {
    ctx.fillStyle = PALETTE.cream;
    ctx.font = '700 24px Georgia, serif';
    ctx.fillText('Click a difference in either picture', 640, 706);
  }
  ctx.fillStyle = PALETTE.muted;
  ctx.font = FONT_SMALL;
  ctx.fillText('Mouse: click to mark  ·  Arrows + Enter: keyboard magnifier  ·  H hint  ·  P pause  ·  R restart level', 640, 744);
  ctx.font = FONT_TINY;
  ctx.fillText(`Wrong clicks cost a heart and ${5} seconds · hints cost 50 points · chain finds for combo bonuses`, 640, 774);
}

function overlayPanel(ctx, title, lines) {
  ctx.fillStyle = 'rgba(16,11,34,0.72)';
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  roundRect(ctx, 290, 168, 700, 540, 28, '#2e2160');
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.roundRect(290, 168, 700, 540, 28);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = '800 54px Georgia, serif';
  ctx.fillText(title, 640, 262);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '600 24px Georgia, serif';
  lines.forEach((line, i) => ctx.fillText(line, 640, 322 + i * 40));
}

export function drawOverlay(ctx, game) {
  if (game.screen === 'title') {
    overlayPanel(ctx, '🏮 Lantern Lane', [
      'A spot-the-difference stroll through three scenes:',
      LEVELS.map((l, i) => `${i + 1}. ${l.name} (${l.differences.length} differences)`).join('   '),
      'Click a change in either picture to mark it.',
      'Wrong clicks cost a heart. Hints cost points.',
      'Find every difference before the timer runs out!',
    ]);
    button(ctx, PRIMARY_BUTTON, '▶  Start hunting', PALETTE.gold, '#241a45');
    button(ctx, SECONDARY_BUTTON, 'Press Enter to start', '#3a2a6e', PALETTE.cream);
  } else if (game.screen === 'paused') {
    overlayPanel(ctx, 'Paused', [
      `${game.level.name} — ${remaining(game)} differences still hiding.`,
      `Score ${game.score} · ${game.hearts} hearts · ${game.hints} hints left.`,
    ]);
    button(ctx, PRIMARY_BUTTON, '▶  Keep hunting', PALETTE.gold, '#241a45');
    button(ctx, SECONDARY_BUTTON, 'Restart level (R)', '#3a2a6e', PALETTE.cream);
  } else if (game.screen === 'clear') {
    overlayPanel(ctx, '🎉 Scene complete!', [
      `Every difference in ${game.level.name} found.`,
      `Time bonus +${game.timeBonus} · Best combo x${game.bestCombo}`,
      `Score so far: ${game.score}`,
      `Next: ${LEVELS[game.levelIndex + 1].name} — ${LEVELS[game.levelIndex + 1].differences.length} differences.`,
    ]);
    button(ctx, PRIMARY_BUTTON, '▶  Next scene', PALETTE.gold, '#241a45');
    button(ctx, SECONDARY_BUTTON, 'Replay this scene', '#3a2a6e', PALETTE.cream);
  } else if (game.screen === 'victory') {
    overlayPanel(ctx, '🏆 Lane mastered!', [
      'You found every difference in all three scenes.',
      `Final score: ${game.finalScore}`,
      `Best combo x${game.bestCombo} · Mistakes ${game.mistakes} · Hints used ${game.hintsUsed}`,
      'The lanterns salute your eagle eyes.',
    ]);
    button(ctx, PRIMARY_BUTTON, '↻  Play again', PALETTE.gold, '#241a45');
    button(ctx, SECONDARY_BUTTON, 'Back to title', '#3a2a6e', PALETTE.cream);
  } else if (game.screen === 'over') {
    const reason = game.hearts <= 0 ? 'Out of hearts!' : 'Time up!';
    overlayPanel(ctx, `🌙 ${reason}`, [
      `${remaining(game)} differences in ${game.level.name} stayed hidden.`,
      `Score: ${game.finalScore} · Found ${game.found.size} of ${game.level.differences.length}`,
      'The lane keeps its secrets… this time.',
    ]);
    button(ctx, PRIMARY_BUTTON, '↻  Try the scene again', PALETTE.gold, '#241a45');
    button(ctx, SECONDARY_BUTTON, 'Back to title', '#3a2a6e', PALETTE.cream);
  }
}
