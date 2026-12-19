import { useCallback, useEffect, useRef } from 'react';
import { letters } from './letterDefinitions.js';
import { createLetterFrame } from './curveGeometry.js';

const HOVER_DURATION = 4000;

function clamp(value) {
  return Math.max(0, Math.min(1, value));
}

function easeInOut(progress) {
  return progress < 0.5 ? 2 * progress * progress : 1 - (-2 * progress + 2) ** 2 / 2;
}

function easeOutQuart(progress) {
  return 1 - (1 - progress) ** 4;
}

function getHoverProgress(state, now) {
  const elapsed = clamp((now - state.startedAt) / HOVER_DURATION);
  return state.from + (state.target - state.from) * easeOutQuart(elapsed);
}

export default function useArtworkAnimation({ svgRef, pathRefs, rotationRefs, fitRefs }) {
  const controllerRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hoverStates = letters.map(() => ({ from: 0, target: 0, startedAt: 0 }));
    let frameId = null;
    let introStartedAt = performance.now();
    let isVisible = true;

    function render(now) {
      frameId = null;
      let isAnimating = false;

      letters.forEach((letter, index) => {
        const introProgress = reducedMotion.matches
          ? 1
          : clamp((now - introStartedAt - letter.introDelay) / letter.introDuration);
        const introOffset = easeInOut(introProgress) - 1;
        const hoverState = hoverStates[index];
        const hoverProgress = reducedMotion.matches ? 0 : getHoverProgress(hoverState, now);
        const phase = introOffset * letter.introPhase + hoverProgress * letter.hoverPhase;
        const { path, verticalTransform } = createLetterFrame(letter, phase);

        // SVG nodes update directly so React does not re-render every animation frame.
        pathRefs.current[index]?.setAttribute('d', path);
        fitRefs.current[index]?.setAttribute('transform', verticalTransform);
        if (rotationRefs.current[index]) {
          rotationRefs.current[index].style.transform = `rotate(${letter.rotation}deg)`;
        }

        const isHovering =
          hoverState.from !== hoverState.target && now - hoverState.startedAt < HOVER_DURATION;
        isAnimating ||= introProgress < 1 || isHovering;
      });

      if (isAnimating && isVisible && !reducedMotion.matches) {
        frameId = requestAnimationFrame(render);
      }
    }

    function scheduleFrame() {
      if (frameId === null && isVisible) {
        frameId = requestAnimationFrame(render);
      }
    }

    function stopAnimation() {
      if (frameId !== null) cancelAnimationFrame(frameId);
      frameId = null;
    }

    function reset() {
      stopAnimation();
      hoverStates.forEach((state) => Object.assign(state, { from: 0, target: 0, startedAt: 0 }));
      introStartedAt = -Infinity;
      render(performance.now());
    }

    controllerRef.current = {
      setHovered(index, hovered) {
        if (reducedMotion.matches) return;

        const state = hoverStates[index];
        const target = hovered ? 1 : 0;
        if (state.target === target) return;

        const now = performance.now();
        state.from = getHoverProgress(state, now);
        state.target = target;
        state.startedAt = now;
        scheduleFrame();
      },
      reset,
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) scheduleFrame();
      else stopAnimation();
    });

    observer.observe(svg);
    reducedMotion.addEventListener('change', reset);
    render(introStartedAt);

    return () => {
      stopAnimation();
      observer.disconnect();
      reducedMotion.removeEventListener('change', reset);
      controllerRef.current = null;
    };
  }, [svgRef, pathRefs, rotationRefs, fitRefs]);

  const setLetterHovered = useCallback((index, hovered) => {
    controllerRef.current?.setHovered(index, hovered);
  }, []);

  const resetArtwork = useCallback(() => {
    controllerRef.current?.reset();
  }, []);

  return { setLetterHovered, resetArtwork };
}
