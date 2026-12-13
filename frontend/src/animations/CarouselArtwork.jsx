import { useEffect, useState } from 'react';
import { AnimatePresence, LazyMotion, domAnimation, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';

// Keep the previous artwork visible until the next image has loaded and decoded.
export default function CarouselArtwork({ src, alt, fallbackSrc }) {
  const [displayed, setDisplayed] = useState(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let cancelled = false;
    const image = new Image();
    image.decoding = 'async';
    image.onload = async () => {
      try {
        await image.decode();
      } catch {
        // A successful load is still usable if explicit decoding is unavailable.
      }
      if (!cancelled) setDisplayed({ src: image.src, alt });
    };
    image.onerror = () => {
      if (!cancelled && fallbackSrc && image.src !== new URL(fallbackSrc, document.baseURI).href) {
        image.src = fallbackSrc;
      }
    };
    image.src = src || fallbackSrc;
    return () => {
      cancelled = true;
      image.onload = null;
      image.onerror = null;
    };
  }, [src, alt, fallbackSrc]);

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence initial={false}>
        {displayed && (
          <m.img
            key={displayed.src}
            src={displayed.src}
            alt={displayed.alt}
            className="absolute inset-0 z-10 h-full w-full object-contain object-right-bottom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.8, ease: 'easeInOut' }}
          />
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
