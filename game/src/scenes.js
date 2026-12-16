// scenes.js — the six twin pictures: painter, difficulty, and the eight
// differences hidden in each (position in the 560x400 picture + what changed).
import { paintMarket, paintCabin } from './scenes-market.js';
import { paintGlasshouse, paintHarbour } from './scenes-garden.js';
import { paintBookshop, paintObservatory } from './scenes-night.js';

const D = (x, y, r, label, alt) => ({ x, y, r, label, alt: alt || [] });

export const SCENES = [
  { name: 'The Night Market', level: 'EASY', seconds: 150, dot: '#ff6b5e', paint: paintMarket,
    blurb: 'Lanterns, noodles and one very smug cat.',
    diffs: [
      D(492, 52, 36, 'The crescent moon filled in'),
      D(150, 118, 32, 'The hero lantern turned teal'),
      D(132, 259, 38, 'NOODLES became NOODLEZ'),
      D(452, 338, 42, 'The cat slipped away'),
      D(434, 196, 46, 'The spice-stall awning turned violet'),
      D(238, 338, 36, 'One bowl vanished from the stack'),
      D(312, 74, 26, 'A string-light bulb went out'),
      D(66, 250, 42, 'The parasol turned pink'),
    ] },
  { name: 'The Alpine Cabin', level: 'EASY', seconds: 150, dot: '#7ac7ff', paint: paintCabin,
    blurb: 'Snow, smoke and a snowman with opinions.',
    diffs: [
      D(84, 62, 40, 'The sun grew'),
      D(372, 76, 34, 'A chimney-smoke puff drifted off'),
      D(339, 264, 32, 'The right window went dark'),
      D(448, 282, 34, 'The snowman swapped his scarf'),
      D(44, 148, 30, 'A star topped the tall pine'),
      D(142, 342, 42, 'The sled turned violet'),
      D(132, 288, 38, 'The rabbit hopped away'),
      D(352, 234, 34, 'More icicles grew on the eave'),
    ] },
  { name: 'The Glasshouse', level: 'MEDIUM', seconds: 135, dot: '#5dbb7a', paint: paintGlasshouse,
    blurb: 'Tulips, a fountain and one show-off butterfly.',
    diffs: [
      D(344, 176, 36, 'The butterfly changed its wings'),
      D(104, 308, 44, 'The tulips turned violet'),
      D(214, 356, 38, 'The watering can is gone'),
      D(280, 140, 42, 'The middle basket was taken down'),
      D(280, 262, 40, 'The fountain jet shrank'),
      D(100, 164, 38, 'The robin flew off'),
      D(508, 362, 38, 'The striped pots changed trim', [[52, 362]]),
      D(494, 238, 32, 'A seedling burst into flower'),
    ] },
  { name: 'The Lighthouse Harbour', level: 'MEDIUM', seconds: 135, dot: '#ffb340', paint: paintHarbour,
    blurb: 'Dusk, gulls and a beam that sweeps the bay.',
    diffs: [
      D(500, 222, 40, 'A lighthouse band turned teal'),
      D(514, 86, 32, 'The flag changed shape and colour'),
      D(308, 292, 34, 'A patch appeared on the big sail'),
      D(382, 330, 36, 'The buoys swapped their stripes', [[206, 300]]),
      D(330, 104, 32, 'One gull left the sky'),
      D(93, 216, 30, 'A harbour window went dark'),
      D(192, 214, 36, 'One fish left the crate'),
      D(44, 308, 40, 'The anchor was hauled away'),
    ] },
  { name: 'The Midnight Bookshop', level: 'HARD', seconds: 120, dot: '#c77dff', paint: paintBookshop,
    blurb: 'Eight quiet changes among a thousand spines.',
    diffs: [
      D(280, 44, 34, 'The clock jumped two hours'),
      D(108, 104, 34, 'One book spine turned teal'),
      D(226, 220, 38, 'The lamp shade turned teal'),
      D(384, 282, 42, 'A star landed on the globe'),
      D(128, 290, 34, 'The cat changed her bow'),
      D(492, 220, 50, 'The ladder lost a rung'),
      D(280, 281, 38, 'OPEN became CLOSED'),
      D(296, 112, 36, 'The moon became a star cluster'),
    ] },
  { name: 'The Desert Observatory', level: 'HARD', seconds: 120, dot: '#2ee6c8', paint: paintObservatory,
    blurb: 'A telescope, a campfire and desert magic.',
    diffs: [
      D(146, 74, 34, 'A constellation star went out'),
      D(482, 149, 46, 'The telescope swung to a new star'),
      D(150, 324, 40, 'The tent flap turned teal'),
      D(109, 190, 32, 'The cactus burst into flower'),
      D(292, 332, 44, 'The campfire flame turned teal'),
      D(486, 64, 38, 'The moon flipped its phase'),
      D(270, 302, 44, 'The STARS signpost flipped'),
      D(148, 200, 36, 'The owl flew off'),
    ] },
];
export const DIFFS_PER_SCENE = 8;
