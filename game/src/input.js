// Mouse and keyboard input: panel clicks, HUD buttons, overlay buttons and
// the arrow-key magnifier for keyboard-only play.
import { STAGE_W, STAGE_H, PANEL_LEFT, PANEL_RIGHT, PANEL_W, PANEL_H } from './config.js';
import { HINT_BUTTON, PAUSE_BUTTON, PRIMARY_BUTTON, SECONDARY_BUTTON } from './hud.js';
import { clickPanel, useHint, startRun, startLevel } from './state.js';
import { LEVELS } from './scenes.js';
import { unlockAudio } from './sound.js';

function inside(rect, x, y) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

function primaryAction(game) {
  if (game.screen === 'title') startRun(game, 0);
  else if (game.screen === 'paused') game.screen = 'play';
  else if (game.screen === 'clear') startLevel(game, game.levelIndex + 1);
  else if (game.screen === 'victory') startRun(game, 0);
  else if (game.screen === 'over') startLevel(game, game.levelIndex);
}

function secondaryAction(game) {
  if (game.screen === 'title') startRun(game, 0);
  else if (game.screen === 'paused') startLevel(game, game.levelIndex);
  else if (game.screen === 'clear') startLevel(game, game.levelIndex);
  else if (game.screen === 'victory' || game.screen === 'over') game.screen = 'title';
}

export function attachInput(canvas, game) {
  function toStage(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * STAGE_W,
      y: ((event.clientY - rect.top) / rect.height) * STAGE_H,
    };
  }

  canvas.addEventListener('pointerdown', (event) => {
    unlockAudio();
    const { x, y } = toStage(event);
    if (game.screen !== 'play') {
      if (inside(PRIMARY_BUTTON, x, y)) primaryAction(game);
      else if (inside(SECONDARY_BUTTON, x, y)) secondaryAction(game);
      return;
    }
    if (inside(HINT_BUTTON, x, y)) { useHint(game); return; }
    if (inside(PAUSE_BUTTON, x, y)) { game.screen = 'paused'; return; }
    const origins = [PANEL_LEFT, PANEL_RIGHT];
    for (let panel = 0; panel < 2; panel++) {
      const origin = origins[panel];
      if (x >= origin.x && x <= origin.x + PANEL_W && y >= origin.y && y <= origin.y + PANEL_H) {
        game.cursorVisible = false;
        clickPanel(game, panel, x - origin.x, y - origin.y);
        return;
      }
    }
  });

  window.addEventListener('keydown', (event) => {
    unlockAudio();
    const key = event.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();

    if (game.screen !== 'play' && game.screen !== 'paused') {
      if (key === 'enter' || key === ' ') primaryAction(game);
      else if (key === 'escape') game.screen = 'title';
      else if (game.screen === 'title' && ['1', '2', '3'].includes(key)) {
        startRun(game, Math.min(Number(key) - 1, LEVELS.length - 1));
      }
      return;
    }
    if (key === 'p' || key === 'escape') {
      game.screen = game.screen === 'paused' ? 'play' : 'paused';
      return;
    }
    if (game.screen === 'paused') {
      if (key === 'enter' || key === ' ') game.screen = 'play';
      else if (key === 'r') startLevel(game, game.levelIndex);
      return;
    }
    if (key === 'h') { useHint(game); return; }
    if (key === 'r') { startLevel(game, game.levelIndex); return; }

    const step = event.shiftKey ? 6 : 22;
    const cursor = game.cursor;
    if (key === 'arrowleft') { cursor.x -= step; game.cursorVisible = true; }
    else if (key === 'arrowright') { cursor.x += step; game.cursorVisible = true; }
    else if (key === 'arrowup') { cursor.y -= step; game.cursorVisible = true; }
    else if (key === 'arrowdown') { cursor.y += step; game.cursorVisible = true; }
    else if (key === 'tab') {
      event.preventDefault();
      cursor.panel = cursor.panel === 0 ? 1 : 0;
      game.cursorVisible = true;
    } else if ((key === 'enter' || key === ' ') && game.cursorVisible) {
      clickPanel(game, cursor.panel, cursor.x, cursor.y);
    }
    cursor.x = Math.max(8, Math.min(PANEL_W - 8, cursor.x));
    cursor.y = Math.max(8, Math.min(PANEL_H - 8, cursor.y));
  });
}
