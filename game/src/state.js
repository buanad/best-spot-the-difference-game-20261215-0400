// Game state and rules: screens, level flow, finds, mistakes, hints, timer.
import { LEVELS } from './scenes.js';
import {
  FIND_RADIUS, SCORE_FIND, SCORE_COMBO_STEP, SCORE_WRONG, SCORE_HINT,
  WRONG_TIME_PENALTY, START_HEARTS, START_HINTS,
} from './config.js';
import { soundFind, soundWrong, soundHint, soundClear, soundOver, soundTick } from './sound.js';

export function createGame() {
  return {
    screen: 'title', // title | play | paused | clear | over | victory
    levelIndex: 0,
    level: LEVELS[0],
    found: new Set(),
    score: 0,
    combo: 0,
    bestCombo: 0,
    hearts: START_HEARTS,
    hints: START_HINTS,
    timeLeft: LEVELS[0].seconds,
    elapsed: 0,
    mistakes: 0,
    hintsUsed: 0,
    toast: null, // { text, kind, until }
    hintPulse: null, // { id, until }
    wrongMarks: [], // { panel, x, y, until }
    bursts: [], // { panel, x, y, born }
    shakeUntil: 0,
    lastTickSecond: -1,
    cursor: { panel: 0, x: 296, y: 236 }, // keyboard magnifier position
    cursorVisible: false,
    finalScore: 0,
    timeBonus: 0,
    now: 0,
  };
}

export function startRun(game, levelIndex = 0) {
  game.score = 0;
  game.bestCombo = 0;
  game.mistakes = 0;
  game.hintsUsed = 0;
  startLevel(game, levelIndex);
}

export function startLevel(game, levelIndex) {
  game.levelIndex = levelIndex;
  game.level = LEVELS[levelIndex];
  game.found = new Set();
  game.combo = 0;
  game.hearts = START_HEARTS;
  game.hints = START_HINTS;
  game.timeLeft = game.level.seconds;
  game.elapsed = 0;
  game.toast = null;
  game.hintPulse = null;
  game.wrongMarks = [];
  game.bursts = [];
  game.lastTickSecond = -1;
  game.screen = 'play';
}

export function remaining(game) {
  return game.level.differences.length - game.found.size;
}

function setToast(game, text, kind) {
  game.toast = { text, kind, until: game.now + 2600 };
}

// A click (or keyboard confirm) at panel-local x,y on panel 0 (left) or 1
// (right). Returns 'found' | 'wrong' | 'already' | 'ignored'.
export function clickPanel(game, panel, x, y) {
  if (game.screen !== 'play') return 'ignored';
  let nearest = null;
  let nearestDist = Infinity;
  for (const diff of game.level.differences) {
    const dist = Math.hypot(diff.x - x, diff.y - y);
    if (dist < nearestDist) { nearestDist = dist; nearest = diff; }
  }
  if (nearest && nearestDist <= FIND_RADIUS) {
    if (game.found.has(nearest.id)) {
      setToast(game, 'Already found that one', 'info');
      return 'already';
    }
    game.found.add(nearest.id);
    game.combo += 1;
    game.bestCombo = Math.max(game.bestCombo, game.combo);
    const gained = SCORE_FIND + (game.combo - 1) * SCORE_COMBO_STEP;
    game.score = Math.max(0, game.score + gained);
    game.bursts.push({ panel, x: nearest.x, y: nearest.y, born: game.now });
    if (game.hintPulse && game.hintPulse.id === nearest.id) game.hintPulse = null;
    soundFind(game.combo);
    if (remaining(game) === 0) {
      finishLevel(game);
    } else {
      setToast(game, `Found! ${nearest.label}  (+${gained})`, 'good');
    }
    return 'found';
  }
  // A miss: lose a heart, shave the clock, break the combo.
  game.combo = 0;
  game.mistakes += 1;
  game.hearts -= 1;
  game.score = Math.max(0, game.score + SCORE_WRONG);
  game.timeLeft = Math.max(0, game.timeLeft - WRONG_TIME_PENALTY);
  game.wrongMarks.push({ panel, x, y, until: game.now + 900 });
  game.shakeUntil = game.now + 320;
  soundWrong();
  if (game.hearts <= 0) {
    game.screen = 'over';
    game.finalScore = game.score;
    soundOver();
  } else {
    setToast(game, `Not there — ${game.hearts} ${game.hearts === 1 ? 'heart' : 'hearts'} left`, 'bad');
  }
  return 'wrong';
}

export function useHint(game) {
  if (game.screen !== 'play') return false;
  if (game.hints <= 0) {
    setToast(game, 'No hints left this level', 'info');
    return false;
  }
  const unfound = game.level.differences.filter((d) => !game.found.has(d.id));
  if (unfound.length === 0) return false;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  game.hints -= 1;
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score + SCORE_HINT);
  game.hintPulse = { id: pick.id, until: game.now + 3400 };
  setToast(game, 'Hint: watch the pulsing ring', 'info');
  soundHint();
  return true;
}

function finishLevel(game) {
  game.timeBonus = Math.round(game.timeLeft) * 5;
  game.score += game.timeBonus;
  game.finalScore = game.score;
  game.screen = game.levelIndex >= LEVELS.length - 1 ? 'victory' : 'clear';
  soundClear();
}

export function updateGame(game, dtMs) {
  game.now += dtMs;
  if (game.screen !== 'play') return;
  const dt = dtMs / 1000;
  game.elapsed += dt;
  game.timeLeft -= dt;
  const whole = Math.ceil(game.timeLeft);
  if (whole <= 10 && whole > 0 && whole !== game.lastTickSecond) {
    game.lastTickSecond = whole;
    soundTick();
  }
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.screen = 'over';
    game.finalScore = game.score;
    soundOver();
  }
  game.wrongMarks = game.wrongMarks.filter((m) => m.until > game.now);
  game.bursts = game.bursts.filter((b) => game.now - b.born < 700);
  if (game.toast && game.toast.until <= game.now) game.toast = null;
  if (game.hintPulse && game.hintPulse.until <= game.now) game.hintPulse = null;
}
