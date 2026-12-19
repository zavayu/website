import { LETTER_SIZE } from './letterDefinitions.js';

const SAMPLE_COUNT = 500;
const CENTER = LETTER_SIZE / 2;
const RADIUS = 90;
const TOP = 10;
const BOTTOM = 190;

function sampleCurve(letter, phase) {
  const points = [];
  const angleRange = letter.endAngle - letter.startAngle;

  for (let index = 0; index <= SAMPLE_COUNT; index += 1) {
    const angle = letter.startAngle + (index / SAMPLE_COUNT) * angleRange;
    const x =
      CENTER +
      RADIUS * letter.scaleX * Math.sin(letter.frequencyX * angle + letter.phaseOffset + phase);
    const y = CENTER + RADIUS * letter.scaleY * Math.sin(letter.frequencyY * angle);

    // Use the same rounded coordinates for the visible path and its bounds.
    points.push({ x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) });
  }

  return points;
}

function getVerticalTransform(points, letter, rotation) {
  const radians = (rotation * Math.PI) / 180;
  const sine = Math.sin(radians);
  const cosine = Math.cos(radians);
  let top = Infinity;
  let bottom = -Infinity;

  for (const { x, y } of points) {
    const rotatedY = CENTER + (x - CENTER) * sine + (y - CENTER) * cosine;
    top = Math.min(top, rotatedY);
    bottom = Math.max(bottom, rotatedY);
  }

  // Fit the actual rotated curve, rather than its invisible letter cell.
  const scale = (BOTTOM - TOP) / Math.max(bottom - top, 0.001);
  const translateY = TOP - letter.offsetY - top * scale;

  return `translate(0, ${translateY}) scale(1, ${scale})`;
}

export function createLetterFrame(letter, phase = 0, rotation = letter.rotation) {
  const points = sampleCurve(letter, phase);
  const path = points
    .map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`)
    .join(' ');

  return {
    path,
    verticalTransform: getVerticalTransform(points, letter, rotation),
  };
}
