// Lantern Lane — shared constants: stage size, panel geometry, palette, scoring.
export const STAGE_W = 1280;
export const STAGE_H = 800;

// The two picture panels. Scene painters draw in panel-local coordinates
// (0..PANEL_W, 0..PANEL_H); the renderer translates to these origins.
export const PANEL_W = 592;
export const PANEL_H = 472;
export const PANEL_LEFT = { x: 24, y: 178 };
export const PANEL_RIGHT = { x: 664, y: 178 };
export const PANEL_RADIUS = 18;

// A click counts as a find when it lands within this distance of a
// difference centre (panel-local pixels).
export const FIND_RADIUS = 42;
export const MARKER_RADIUS = 36;

export const SCORE_FIND = 100;
export const SCORE_COMBO_STEP = 25;
export const SCORE_WRONG = -30;
export const SCORE_HINT = -50;
export const WRONG_TIME_PENALTY = 5; // seconds shaved off the clock
export const START_HEARTS = 5;
export const START_HINTS = 3;

export const PALETTE = {
  ink: '#241a45',
  deep: '#17122b',
  panel: '#2e2160',
  cream: '#fff3d6',
  paper: '#ffe9bd',
  gold: '#ffc53d',
  coral: '#ff6b5e',
  teal: '#2ec4b6',
  sky: '#8fd0ff',
  muted: '#b9aede',
  good: '#7ee081',
  bad: '#ff5d73',
};

export const FONT_TITLE = '700 44px Georgia, "Times New Roman", serif';
export const FONT_HUD = '700 25px Georgia, "Times New Roman", serif';
export const FONT_BIG = '800 40px Georgia, "Times New Roman", serif';
export const FONT_SMALL = '600 18px Georgia, "Times New Roman", serif';
export const FONT_TINY = '600 15px Georgia, "Times New Roman", serif';
