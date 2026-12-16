import { useRef, useState } from 'react';
import { LazyMotion, domAnimation, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import ServiceCard from './ServiceCard';

const SWIPE_DISTANCE = 45;
const stackEdges = [
  "translate-x-[-8px] translate-y-1 -rotate-2 bg-[#24434a]",
  "translate-x-[-16px] translate-y-2 -rotate-[4deg] bg-[#48645e]",
];

export default function MobileProcessStack({ services }) {
  const [{ index, direction }, setSlide] = useState({ index: 0, direction: 0 });
  const swipeStart = useRef(null);
  const reduceMotion = useReducedMotion();
  const activeIndex = Math.min(index, services.length - 1);
  const service = services[activeIndex];
  if (!service) return null;

  const go = (step) => {
    const next = Math.max(0, Math.min(activeIndex + step, services.length - 1));
    if (next !== activeIndex) setSlide({ index: next, direction: step });
  };

  const startSwipe = ({ isPrimary, button, pointerId, clientX, clientY }) => {
    if (isPrimary && button === 0) swipeStart.current = { pointerId, clientX, clientY };
  };

  const endSwipe = ({ pointerId, clientX, clientY }) => {
    const start = swipeStart.current;
    if (!start || start.pointerId !== pointerId) return;
    swipeStart.current = null;
    const dx = clientX - start.clientX;
    const dy = clientY - start.clientY;
    if (Math.abs(dx) >= SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) go(dx > 0 ? 1 : -1);
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <div role="region" aria-label="Our process cards" className="mx-auto max-w-xl">
        <div
          className="relative isolate touch-pan-y pl-6"
          role="group"
          aria-label="Process card. Use the right and left arrow keys to change cards."
          tabIndex={services.length > 1 ? 0 : undefined}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              go(event.key === "ArrowRight" ? 1 : -1);
            }
          }}
          onPointerDown={startSwipe}
          onPointerUp={endSwipe}
          onPointerCancel={() => { swipeStart.current = null; }}
        >
          {stackEdges.slice(0, services.length - activeIndex - 1).map((edge, edgeIndex) => (
            <div
              key={edge}
              aria-hidden="true"
              className={"pointer-events-none absolute inset-y-3 left-6 right-2 origin-left rounded-sm border border-white/20 " + edge}
              style={{ zIndex: -edgeIndex - 1 }}
            />
          ))}
          <m.div
            key={activeIndex}
            initial={reduceMotion || direction === 0 ? false : { x: -direction * 18, opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
          >
            <ServiceCard service={service} index={activeIndex} />
          </m.div>
        </div>

        <span className="sr-only" aria-live="polite">{service.title}</span>
      </div>
    </LazyMotion>
  );
}
