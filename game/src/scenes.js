// Level definitions: scene painter, time limit, and every difference with
// its centre in panel-local coordinates and a plain-English label shown in
// the "found" toast. The right panel switches every id on; the left none.
import { drawHarbour } from './draw-harbour.js';
import { drawMarket } from './draw-market.js';
import { drawGarden } from './draw-garden.js';

export const LEVELS = [
  {
    id: 'harbour',
    name: 'Harbour at Dusk',
    tagline: 'Seven changes hide along the pier.',
    seconds: 180,
    paint: drawHarbour,
    differences: [
      { id: 'h1', x: 492, y: 208, label: 'The lighthouse bands changed colour' },
      { id: 'h2', x: 352, y: 292, label: 'The big sail turned coral' },
      { id: 'h3', x: 408, y: 64, label: 'A gull vanished from the sky' },
      { id: 'h4', x: 144, y: 250, label: 'A house window went dark' },
      { id: 'h5', x: 540, y: 402, label: 'The buoy changed colour' },
      { id: 'h6', x: 336, y: 198, label: 'The masthead pennant is missing' },
      { id: 'h7', x: 70, y: 330, label: 'The harbour cat slipped away' },
    ],
  },
  {
    id: 'market',
    name: 'Night Market',
    tagline: 'Eight changes hide between the stalls.',
    seconds: 210,
    paint: drawMarket,
    differences: [
      { id: 'm1', x: 320, y: 252, label: 'The middle lantern burns teal' },
      { id: 'm2', x: 108, y: 210, label: 'The fruit awning stripes turned yellow' },
      { id: 'm3', x: 62, y: 288, label: 'The oranges turned green' },
      { id: 'm4', x: 308, y: 249, label: 'The tea sign now reads PIE' },
      { id: 'm5', x: 560, y: 176, label: 'The big balloon floated away' },
      { id: 'm6', x: 516, y: 64, label: 'The crescent moon filled in' },
      { id: 'm7', x: 206, y: 352, label: 'A shopper changed hats' },
      { id: 'm8', x: 330, y: 440, label: 'The market cat wandered off' },
    ],
  },
  {
    id: 'garden',
    name: 'Botanical Garden',
    tagline: 'Nine changes hide in the flower beds.',
    seconds: 240,
    paint: drawGarden,
    differences: [
      { id: 'g1', x: 98, y: 428, label: 'The pink blooms turned purple' },
      { id: 'g2', x: 392, y: 252, label: 'A butterfly left the fountain' },
      { id: 'g3', x: 472, y: 112, label: 'The kite changed colour' },
      { id: 'g4', x: 296, y: 222, label: 'The fountain jet falls short' },
      { id: 'g5', x: 396, y: 406, label: 'The dog lost its brown patch' },
      { id: 'g6', x: 156, y: 348, label: 'The bench cushion changed colour' },
      { id: 'g7', x: 104, y: 172, label: 'An apple fell from the tree' },
      { id: 'g8', x: 282, y: 104, label: 'A small cloud drifted away' },
      { id: 'g9', x: 512, y: 420, label: 'The picnic blanket checks changed' },
    ],
  },
];
