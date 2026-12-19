export const LETTER_SIZE = 200;
export const ARTWORK_SCALE = 1;
export const ARTWORK_LABEL = 'Zavier';

// Frequencies and phase offsets describe each letter's sine curve.
// Negative gaps let neighboring letters overlap without changing their shape.
const definitions = [
  {
    character: 'Z',
    frequencyX: 3,
    frequencyY: 1,
    phaseOffset: Math.PI,
    startAngle: -Math.PI / 2,
    endAngle: Math.PI / 2,
    rotation: -12,
    scaleX: 0.94,
    scaleY: 1.02,
    offsetY: 4,
    stroke: 'var(--art-z)',
  },
  {
    character: 'a',
    frequencyX: 1,
    frequencyY: 1,
    phaseOffset: Math.PI / 1.35,
    scaleX: 1.02,
    scaleY: 1.02,
    gapBefore: -86,
    offsetY: 4,
    stroke: 'var(--art-a)',
  },
  {
    character: 'v',
    frequencyX: 1,
    frequencyY: 2,
    phaseOffset: Math.PI / 4,
    rotation: 180,
    scaleX: 1.02,
    scaleY: 1.02,
    gapBefore: -50,
    offsetY: 4,
    stroke: 'var(--art-v)',
    introDuration: 2200,
    // The resting curve collapses into a V; hover opens its two loops.
    hoverPhase: -Math.PI / 4,
  },
  {
    character: 'i',
    frequencyX: 1,
    frequencyY: 1,
    phaseOffset: Math.PI,
    rotation: -10,
    gapBefore: -104,
    stroke: 'currentColor',
    introDuration: 1600,
    introDelay: 400,
  },
  {
    character: 'e',
    frequencyX: 3,
    frequencyY: 1,
    phaseOffset: Math.PI / 2,
    gapBefore: -83,
    offsetY: 4,
    stroke: 'var(--art-e)',
  },
  {
    character: 'r',
    // This interval of an 8:5 curve gives the upper bowl a separate diagonal leg.
    frequencyX: 8,
    frequencyY: 5,
    phaseOffset: (7 * Math.PI) / 16,
    startAngle: (3 * Math.PI) / 20,
    endAngle: (13 * Math.PI) / 20,
    rotation: -3,
    scaleX: 0.9,
    scaleY: 1.4,
    gapBefore: -60,
    offsetX: 10,
    offsetY: -2,
    stroke: 'var(--art-r)',
  },
];

function positionLetters() {
  let cursor = 0;

  return definitions.map((definition, index) => {
    const letter = {
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      offsetX: 0,
      offsetY: 0,
      startAngle: 0,
      endAngle: Math.PI * 2,
      gapBefore: 0,
      introDuration: 2000,
      introDelay: index * 100,
      introPhase: Math.PI,
      hoverPhase: Math.PI * 0.3,
      ...definition,
    };

    cursor += letter.gapBefore;
    const positionedLetter = { ...letter, x: cursor + letter.offsetX };
    cursor += LETTER_SIZE;

    return positionedLetter;
  });
}

export const letters = positionLetters();
export const ARTWORK_WIDTH = letters.at(-1).x - letters.at(-1).offsetX + LETTER_SIZE;
