// Screenshot staging: ?shot=<name> puts the game into a real mid-hunt state
// (differences genuinely marked found through the same state the game uses)
// so the maker's screenshots show markers, unfound differences and the
// remaining counter exactly as a player sees them.
import { startLevel } from './state.js';

const STAGES = {
  // Cover shot: harbour, 3 of 7 found, 4 left, one heart spent.
  play(game) {
    startLevel(game, 0);
    game.found = new Set(['h1', 'h2', 'h4']);
    game.score = 375;
    game.combo = 3;
    game.bestCombo = 3;
    game.hearts = 4;
    game.hints = 3;
    game.timeLeft = 132;
    game.toast = { text: 'Found! A house window went dark  (+150)', kind: 'good', until: Infinity };
  },
  // Night market, 4 of 8 found, a hint ring pulsing on the market cat.
  market(game) {
    startLevel(game, 1);
    game.found = new Set(['m1', 'm3', 'm5', 'm7']);
    game.score = 820;
    game.combo = 4;
    game.bestCombo = 4;
    game.hearts = 5;
    game.hints = 2;
    game.hintsUsed = 1;
    game.timeLeft = 164;
    game.hintPulse = { id: 'm8', until: Infinity };
    game.toast = { text: 'Hint: watch the pulsing ring', kind: 'info', until: Infinity };
  },
  // Botanical garden, 5 of 9 found.
  garden(game) {
    startLevel(game, 2);
    game.found = new Set(['g1', 'g3', 'g6', 'g7', 'g9']);
    game.score = 1540;
    game.combo = 5;
    game.bestCombo = 5;
    game.hearts = 4;
    game.hints = 1;
    game.hintsUsed = 2;
    game.timeLeft = 151;
    game.toast = { text: 'Found! The picnic blanket checks changed  (+200)', kind: 'good', until: Infinity };
  },
  // Level-clear overlay after the harbour, score and time bonus banked.
  clear(game) {
    startLevel(game, 0);
    game.found = new Set(game.level.differences.map((d) => d.id));
    game.score = 1425;
    game.bestCombo = 7;
    game.timeBonus = 475;
    game.finalScore = game.score;
    game.screen = 'clear';
  },
};

export function applyShotStage(game, search) {
  const name = new URLSearchParams(search).get('shot');
  if (!name || !STAGES[name]) return false;
  STAGES[name](game);
  return true;
}
