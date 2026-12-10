import { useRef } from 'react';
import { LazyMotion, domAnimation, useInView, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';

export default function HeadingReveal({ children, className, from = 'left' }) {
  const headingRef = useRef(null);
  const inactiveRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const showImmediately = reduceMotion || typeof IntersectionObserver === 'undefined'
    || (typeof document !== 'undefined' && document.body.classList.contains('puck-mode'));
  // Observe the heading's full box; clipping the observed element prevents entry detection.
  const isInView = useInView(showImmediately ? inactiveRef : headingRef, { once: true, amount: 0.3 });
  const hidden = { x: from === 'right' ? 40 : -40, opacity: 0 };
  return (
    <h2 ref={headingRef} className={className}>
      <LazyMotion features={domAnimation} strict>
        <m.span
          className="block"
          initial={showImmediately ? false : hidden}
          animate={showImmediately || isInView ? { x: 0, opacity: 1 } : hidden}
          transition={{ duration: showImmediately ? 0 : 1.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {children}
        </m.span>
      </LazyMotion>
    </h2>
  );
}
