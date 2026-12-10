import { useRef, useState } from 'react';
import { LazyMotion, domAnimation, useInView, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';

const startingPositions = {
  up: { x: '0%', y: '100%' },
  right: { x: '-100%', y: '0%' },
  left: { x: '100%', y: '0%' },
  fade: { x: '0%', y: '0%', opacity: 0 },
};

// A short directional movement paired with opacity avoids the hard masked
// reveal while still showing which side the content enters from.
const subtleStartingPositions = {
  up: { x: 0, y: 28, opacity: 0 },
  right: { x: -40, y: 0, opacity: 0 },
  left: { x: 40, y: 0, opacity: 0 },
  fade: { x: 0, y: 0, opacity: 0 },
};

// Delay uses seconds, matching Motion's transition API.
export default function Reveal({
  enabled = true,
  direction = 'right',
  amount = 0.3,
  delay = 0,
  duration = 1.5,
  subtle = true,
  clip = false,
  triggerRef,
  className = '',
  contentClassName = '',
  children,
  onFocusCapture,
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef(null);
  const inactiveRef = useRef(null);
  const [hasFocused, setHasFocused] = useState(false);
  const showImmediately = !enabled || reduceMotion || hasFocused || typeof IntersectionObserver === 'undefined'
    || (typeof document !== 'undefined' && document.body.classList.contains('puck-mode'));
  // Observe the stationary frame, never the translated content.
  const isInView = useInView(showImmediately ? inactiveRef : (triggerRef ?? containerRef), {
    once: true,
    amount,
  });

  return (
    <div
      ref={containerRef}
      className={`${clip ? 'overflow-hidden' : 'overflow-visible'} ${className}`}
      onFocusCapture={(event) => {
        setHasFocused(true);
        onFocusCapture?.(event);
      }}
    >
      <LazyMotion features={domAnimation} strict>
        <m.div
          {...props}
          className={contentClassName}
          initial={showImmediately ? false : 'hidden'}
          animate={showImmediately || isInView ? 'visible' : 'hidden'}
          variants={{
            hidden: subtle ? subtleStartingPositions[direction] : startingPositions[direction],
            visible: { x: '0%', y: '0%', opacity: 1 },
          }}
          transition={showImmediately
            ? { duration: 0, delay: 0 }
            : { duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {children}
        </m.div>
      </LazyMotion>
    </div>
  );
}
