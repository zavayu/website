import { useId, useRef } from 'react';
import {
  letters,
  ARTWORK_LABEL,
  ARTWORK_WIDTH,
  ARTWORK_SCALE,
  LETTER_SIZE,
} from './letterDefinitions.js';
import { createLetterFrame } from './curveGeometry.js';
import useArtworkAnimation from './useArtworkAnimation.js';
import './NameArtwork.css';

export default function NameArtwork() {
  const id = useId();
  const svgRef = useRef(null);
  const pathRefs = useRef([]);
  const rotationRefs = useRef([]);
  const fitRefs = useRef([]);
  const { setLetterHovered, resetArtwork } = useArtworkAnimation({
    svgRef,
    pathRefs,
    rotationRefs,
    fitRefs,
  });

  function handleKeyDown(event, index) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setLetterHovered(index, true);
    }
    if (event.key === 'Escape') resetArtwork();
  }

  const translateX = (ARTWORK_WIDTH * (1 - ARTWORK_SCALE)) / 2;
  const translateY = (LETTER_SIZE * (1 - ARTWORK_SCALE)) / 2;

  return (
    <svg
      ref={svgRef}
      className="name-artwork"
      viewBox={`0 0 ${ARTWORK_WIDTH} ${LETTER_SIZE}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-labelledby={`${id}-title ${id}-description`}
    >
      <title id={`${id}-title`}>{ARTWORK_LABEL}</title>
      <desc id={`${id}-description`}>
        Move over each letter to reshape it. You can also focus a letter with Tab. Press Escape to
        restore the title.
      </desc>
      <g transform={`translate(${translateX}, ${translateY}) scale(${ARTWORK_SCALE})`}>
        {letters
          .map((letter, index) => {
            const frame = createLetterFrame(letter);

            return (
              <g key={letter.character} transform={`translate(${letter.x}, ${letter.offsetY})`}>
                <g
                  ref={(node) => {
                    fitRefs.current[index] = node;
                  }}
                  transform={frame.verticalTransform}
                >
                  <g
                    ref={(node) => {
                      rotationRefs.current[index] = node;
                    }}
                    className="name-letter"
                    style={{
                      transformOrigin: '100px 100px',
                      transform: `rotate(${letter.rotation}deg)`,
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Animate letter ${letter.character}`}
                    onPointerEnter={() => setLetterHovered(index, true)}
                    onPointerLeave={() => setLetterHovered(index, false)}
                    onPointerDown={(event) => {
                      if (event.pointerType !== 'mouse') setLetterHovered(index, true);
                    }}
                    onPointerUp={(event) => {
                      if (event.pointerType !== 'mouse') setLetterHovered(index, false);
                    }}
                    onPointerCancel={() => setLetterHovered(index, false)}
                    onFocus={() => setLetterHovered(index, true)}
                    onBlur={() => setLetterHovered(index, false)}
                    onClick={() => setLetterHovered(index, true)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                  >
                    <rect
                      width={LETTER_SIZE}
                      height={LETTER_SIZE}
                      fill="transparent"
                      stroke="none"
                      pointerEvents="all"
                    />
                    <path
                      ref={(node) => {
                        pathRefs.current[index] = node;
                      }}
                      d={frame.path}
                      stroke={letter.stroke}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </g>
              </g>
            );
          })
          .reverse()}
      </g>
    </svg>
  );
}
