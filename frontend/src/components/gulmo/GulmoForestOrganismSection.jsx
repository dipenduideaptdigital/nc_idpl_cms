import React, { useState, useEffect, useLayoutEffect, useRef, useId } from 'react';
import designJar from '../../assets/nc_home/design_jar.png';
import brush2 from '../../assets/nc_logo/brush2.png';
import lightStand from '../../assets/gulmo/light-stand-z.png';
import jungleSoil from '../../assets/gulmo/jungle-soil.png';
import forestPlant from '../../assets/gulmo/forest-plant.png';
import maintenanceTool from '../../assets/gulmo/layout-maintenance-tool.png';

// Only transforms change while dragging; the terrarium does not rerender.
const PullChain = ({ night, onToggle }) => {
  const metalId = useId();
  const assemblyRef = useRef(null);
  const gestureRef = useRef(null);
  const frameRef = useRef(null);
  const animationRef = useRef(null);
  const rest = night ? 30 : 0;

  useEffect(() => () => {
    cancelAnimationFrame(frameRef.current);
    animationRef.current?.cancel();
  }, []);

  const settle = (from, to, angle = 0) => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    animationRef.current?.cancel();
    const element = assemblyRef.current;
    element.style.transform = `translateY(${to}px)`;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    animationRef.current = element.animate([
      { transform: `translateY(${from}px) rotate(${angle}deg)`, offset: 0 },
      { transform: `translateY(${to - 4}px) rotate(-3deg)`, offset: 0.38 },
      { transform: `translateY(${to + 2}px) rotate(1.5deg)`, offset: 0.65 },
      { transform: `translateY(${to}px) rotate(-0.5deg)`, offset: 0.84 },
      { transform: `translateY(${to}px) rotate(0deg)`, offset: 1 },
    ], { duration: 650, easing: 'ease-out' });
  };

  const finish = (event, cancelled = false) => {
    const gesture = gestureRef.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    gestureRef.current = null;
    const activate = !cancelled && gesture.distance >= 22;
    if (gesture.distance > 0 || gesture.angle !== 0) {
      settle(rest + gesture.distance, activate ? (night ? 0 : 30) : rest, gesture.angle);
    }
    if (activate) onToggle();
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    event.currentTarget.style.cursor = '';
  };

  return (
    <button
      type="button"
      aria-label="Night view: drag chain down and release to switch"
      aria-pressed={night}
      title="Drag down and release to switch day/night"
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0 || gestureRef.current) return;
        event.stopPropagation();
        event.currentTarget.focus({ preventScroll: true });
        animationRef.current?.cancel();
        assemblyRef.current.style.transform = `translateY(${rest}px)`;
        gestureRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, distance: 0, angle: 0 };
        event.currentTarget.setPointerCapture(event.pointerId);
        event.currentTarget.style.cursor = 'grabbing';
      }}
      onPointerMove={(event) => {
        const gesture = gestureRef.current;
        if (!gesture || gesture.id !== event.pointerId) return;
        const dy = event.clientY - gesture.y;
        const dx = event.clientX - gesture.x;
        // Increasing resistance towards the end of the pull.
        gesture.distance = 44 * (1 - Math.exp(-Math.max(0, dy) / 50));
        gesture.angle = Math.max(-4, Math.min(4, -dx / 12));
        if (frameRef.current !== null) return;
        frameRef.current = requestAnimationFrame(() => {
          frameRef.current = null;
          assemblyRef.current.style.transform = `translateY(${rest + gesture.distance}px) rotate(${gesture.angle}deg)`;
        });
      }}
      onPointerUp={(event) => finish(event)}
      onPointerCancel={(event) => finish(event, true)}
      onLostPointerCapture={(event) => finish(event, true)}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && gestureRef.current) {
          finish({ currentTarget: event.currentTarget, pointerId: gestureRef.current.id }, true);
        }
      }}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
      }}
      className="group relative h-[172px] w-24 touch-none cursor-grab select-none rounded-lg font-kanit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6CA844]"
    >
      <span className={`absolute inset-x-0 top-0 text-center text-[9px] font-normal uppercase tracking-[0.18em] ${night ? 'text-[#EBF3DF]' : 'text-[#48682E]'}`}>
        {night ? 'Pull for day' : 'Pull for night'}
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute left-0 top-7 h-[194px] w-24 overflow-hidden">
        <span ref={assemblyRef} className="absolute left-0 top-0 block w-24 origin-top" style={{ transform: `translateY(${rest}px)` }}>
          {/* Interlocked links feed through the mount instead of stretching. */}
          <svg className="absolute left-[42px] top-[-96px] h-[160px] w-3" viewBox="0 0 12 160">
            <defs>
              <linearGradient id={metalId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#737b78" />
                <stop offset="0.3" stopColor="#e7ebe8" />
                <stop offset="0.55" stopColor="#a6ada9" />
                <stop offset="0.8" stopColor="#f4f6f4" />
                <stop offset="1" stopColor="#737b78" />
              </linearGradient>
            </defs>
            {Array.from({ length: 25 }, (_, index) => (
              <rect key={index} x={index % 2 ? 4.5 : 3} y={index * 6} width={index % 2 ? 3 : 6} height="10" rx="3" fill="none" stroke={`url(#${metalId})`} strokeWidth="1.8" />
            ))}
          </svg>
          <span className="absolute left-[43px] top-[57px] h-3 w-2.5 rounded-t-full border border-[#8e9691] bg-[#cdd3cf]" />
          {/* Plain, rounded lamp pull in the site's muted green. */}
          <span className="absolute left-[34px] top-16 h-11 w-7 rounded-full border border-[#48682E] bg-[#6CA844] shadow-[inset_1px_1px_2px_#ffffff30,0_2px_3px_#06232b20]" />
        </span>
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute left-[34px] top-6 h-3 w-7 rounded-full border border-[#8e9691] bg-[#cdd3cf] shadow-sm" />
    </button>
  );
};

const GulmoForestOrganismSection = ({ data }) => {
  const features = [
    {
      id: 'glass',
      label: data?.f1Label || 'GLASS',
      subLabel: '',
      title: data?.f1Title || 'GLASS: TOP CASE',
      description: data?.f1Desc || 'A tall glass cover with ventilation holes that maintains high humidity and temperature.',
      side: 'left',
      dotPos: { top: '34%', left: '9%' },
    },
    {
      id: 'lighting',
      label: data?.f2Label || 'LIGHTING SYSTEM',
      subLabel: data?.f2Sub || 'LIGHT STAND Z',
      title: data?.f2Title || 'LIGHTING SYSTEM',
      description: data?.f2Desc || 'High-spectrum LED lighting engineered specifically to support photosynthesis and vibrant plant growth.',
      side: 'right',
      dotPos: { top: '14%', left: '50%' },
    },
    {
      id: 'plants',
      label: data?.f3Label || 'PLANTS',
      subLabel: '',
      title: data?.f3Title || 'PLANTS & FLORA',
      description: data?.f3Desc || 'Lush evergreen mosses, miniature ferns, and humidity-retaining species crafted for long-term health.',
      side: 'left',
      dotPos: { top: '67%', left: '15%' },
    },
    // Retired Terra Base entry, including its bottom-most hotspot.
    /*
    {
      id: 'terra',
      label: data?.f4Label || 'TERRA BASE',
      subLabel: data?.f4Sub || 'TERRA PLATE',
      title: data?.f4Title || 'TERRA BASE & TERRA PLATE',
      description: data?.f4Desc || 'Cylindrical porous ceramic base supplying continuous hydration through natural water evaporation.',
      side: 'right',
      dotPos: { top: '88%', left: '82%' },
      cardPos: { top: '55%', left: '58%' },
    },
    // Retired standalone Substrate entry. Soil now has one combined label/card.
    {
      id: 'substrate',
      label: data?.f5Label || 'SUBSTRATE',
      subLabel: '',
      title: data?.f5Title || 'SUBSTRATE & SOIL',
      description: data?.f5Desc || 'Multi-layered nutrient substratum optimized for root breathability and balanced moisture retention.',
      side: 'right',
      dotPos: { top: '72%', left: '84%' },
      cardPos: { top: '68%', left: '72%' },
    },
    */
    {
      id: 'soil',
      label: data?.soilLabel || 'JUNGLE SOIL &',
      subLabel: data?.soilSubLabel || 'JUNGLE BASE SOIL',
      title: data?.soilTitle || 'JUNGLE SOIL & JUNGLE BASE SOIL',
      description: data?.soilDescription || 'Layered soil supports healthy roots, holds moisture, and provides a stable foundation for the plants in your terrarium.',
      side: 'right',
      dotPos: { top: '72%', left: '84%' },
    },
    {
      id: 'tool',
      label: data?.f6Label || 'LAYOUT &',
      subLabel: data?.f6Sub || 'MAINTENANCE TOOL',
      title: data?.f6Title || 'LAYOUT & MAINTENANCE TOOL',
      description: data?.f6Desc || 'Precision aquascaping tools for delicate planting, trimming, and pin-point maintenance.',
      side: 'left',
      dotPos: { top: '-5%', left: '12%' },
    },
  ];

  const [activeId, setActiveId] = useState(() => window.matchMedia("(min-width: 768px)").matches ? "glass" : null);
  const detailId = useId();
  const [isNightMode, setIsNightMode] = useState(false);
  const [cardPosition, setCardPosition] = useState(null);
  const [bottomSpace, setBottomSpace] = useState(0);
  const containerRef = useRef(null);
  const diagramRef = useRef(null);
  const cardRef = useRef(null);

  const activeFeature = features.find((f) => f.id === activeId);
  const cardSide = activeFeature?.side;
  const inactiveLabelColor = isNightMode ? 'text-[#edf4e7]' : 'text-[#363636]';
  const cardSurfaceClass = isNightMode
    ? 'border-white/15 bg-[#95A2AB]/[0.18] shadow-[0_12px_32px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.16)]'
    : 'border-white/50 bg-[#95A2AB]/[0.11] shadow-[0_12px_32px_rgba(6,35,43,0.14),inset_0_1px_0_rgba(255,255,255,0.55)]';
  const cardTextColor = isNightMode ? 'text-[#eef4e8]' : 'text-[#503A3A]';

  useLayoutEffect(() => {
    const diagram = diagramRef.current;
    const card = cardRef.current;
    if (!activeId || !diagram || !card) {
      setCardPosition(null);
      setBottomSpace(0);
      return;
    }

    // Both columns anchor their cards to their own headings, never the image.
    const placeCard = () => {
      if (!card.offsetWidth) {
        setCardPosition(null);
        setBottomSpace(0);
        return;
      }
      const bounds = diagram.getBoundingClientRect();
      const sectionBounds = containerRef.current.getBoundingClientRect();
      const mobileLabel = diagram.querySelector("[data-mobile-diagram-label=" + activeId + "]");
      if (mobileLabel?.getClientRects().length) {
        card.style.maxHeight = "";
        const anchor = mobileLabel.getBoundingClientRect();
        const width = card.offsetWidth;
        const minLeft = sectionBounds.left + 12;
        const maxLeft = sectionBounds.right - width - 12;
        const preferredLeft = cardSide === "left" ? anchor.left : anchor.right - width;
        const left = Math.max(minLeft, Math.min(maxLeft, preferredLeft)) - bounds.left;
        const above = activeId === "plants" || activeId === "soil";
        const preferredTop = (above ? anchor.top - card.offsetHeight - 6 : anchor.bottom + 6) - bounds.top;
        const top = Math.max(0, preferredTop);
        setCardPosition((previous) => previous?.left === left && previous?.top === top ? previous : { left, top });
        setBottomSpace(Math.max(0, top + card.offsetHeight - bounds.height + 8));
        return;
      }

      const label = diagram.querySelector(`[data-diagram-label="${activeId}"]`);
      if (!label?.getClientRects().length) {
        setCardPosition(null);
        return;
      }
      const labelBounds = label.getBoundingClientRect();
      const labels = Array.from(diagram.querySelectorAll('[data-diagram-label]'));
      const nextLabel = labels
        .filter((element) => element.parentElement === label.parentElement)
        .map((element) => element.getBoundingClientRect())
        .filter((rect) => rect.top > labelBounds.bottom)
        .sort((a, b) => a.top - b.top)[0];
      const availableHeight = nextLabel ? nextLabel.top - labelBounds.bottom - 20 : 240;
      card.style.maxHeight = `${Math.min(240, availableHeight)}px`;
      const width = card.offsetWidth;
      const height = card.offsetHeight;
      const minLeft = sectionBounds.left + 8 - bounds.left;
      const maxLeft = sectionBounds.right - 8 - bounds.left - width;
      let left = Math.max(minLeft, Math.min(maxLeft,
        (cardSide === 'left' ? labelBounds.left : labelBounds.right - width) - bounds.left));
      const top = labelBounds.bottom - bounds.top + 12;
      const dots = Array.from(diagram.querySelectorAll('[data-diagram-dot]'))
        .map((dot) => dot.getBoundingClientRect());

      // At tablet widths, move outward within the same column to clear a dot.
      for (const dot of dots) {
        if (top < dot.bottom - bounds.top + 16 && top + height > dot.top - bounds.top - 16) {
          if (cardSide === 'left') left = Math.min(left, dot.left - bounds.left - width - 16);
          else left = Math.max(left, dot.right - bounds.left + 16);
        }
      }
      left = Math.max(minLeft, Math.min(maxLeft, left));
      const next = { left, top };
      setCardPosition((previous) => previous?.left === left && previous?.top === top ? previous : next);

      // Keep a compact clearance for the lowest card without leaving a large
      // empty area before the following section.
      const lowestLabel = Math.max(...labels.map((element) => element.getBoundingClientRect().bottom));
      setBottomSpace(Math.max(0, lowestLabel - bounds.bottom + 96));
    };

    placeCard();
    const observer = new ResizeObserver(placeCard);
    observer.observe(diagram);
    observer.observe(card);
    diagram.querySelectorAll('[data-diagram-label], [data-mobile-diagram-label], img').forEach((element) => observer.observe(element));
    window.addEventListener('resize', placeCard);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', placeCard);
    };
  }, [activeId, cardSide, data]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setActiveId(null);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      onClick={() => setActiveId(null)}
      data-night-mode={isNightMode || undefined}
      className={`w-full pt-6 md:pt-12 pb-4 md:pb-6 px-4 sm:px-8 overflow-hidden select-none font-kanit cursor-default transition-colors duration-700 ${
        isNightMode ? 'bg-[#071419] text-[#edf4e7]' : 'bg-[#fdfdfc] text-[#374151]'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        {/* The control is beside the title only where the layout has room for it. */}
        <div className="relative mb-10 md:mb-10 lg:mb-24">
          <h2
            style={{ fontFamily: "'Caveat', 'Architects Daughter', 'Patrick Hand', cursive" }}
            className="font-caveat text-4xl sm:text-5xl md:text-6xl lg:text-5xl text-[#7BA641] font-normal tracking-wide text-center"
          >
            {data?.mainTitle || 'The Forest Is A Peculiar Organism'}
          </h2>

          <div className="absolute -right-2 top-full z-30 mt-3 flex justify-end md:relative md:right-auto md:top-auto md:mt-4 lg:absolute lg:right-1 lg:top-[-18px] lg:mt-0">
            <PullChain night={isNightMode} onToggle={() => setIsNightMode((current) => !current)} />
          </div>
        </div>

        {/* Main Diagram Area */}
        <div
          ref={diagramRef}
          style={{ '--diagram-bottom-space': `${bottomSpace}px` }}
          onClick={() => setActiveId(null)}
          className="relative w-full max-w-4xl mx-auto min-h-[520px] sm:min-h-[580px] md:min-h-[700px] mb-[var(--diagram-bottom-space)] flex items-center justify-center pt-12 sm:pt-16 md:pt-0"
        >
          
          {/* Background Brush Splash */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <img
              src={data?.brushImage || brush2}
              alt="Organic Green Brush Splash"
              className={`w-[340px] sm:w-[480px] md:w-[440px] lg:w-[500px] h-auto object-contain transform translate-y-6 md:translate-y-10 transition-opacity duration-700 ${isNightMode ? 'opacity-20' : 'opacity-85'}`}
            />
          </div>

          {/* Central Glass Jar Assembly and component layers */}
          <div className="relative z-10 mt-5 w-[180px] sm:w-[240px] md:w-[220px] lg:w-[240px] max-sm:-translate-x-4 pointer-events-none">
            <img
              src={data?.jarImage || designJar}
              alt="Exploded Terrarium Design Jar"
              className={`relative z-10 block w-full h-auto object-contain drop-shadow-xl transition-[filter] duration-700 ${isNightMode ? 'brightness-90 contrast-110' : ''}`}
            />

            {/* The supplied product components are intentionally layered over the glass assembly. */}
            <img
              src={lightStand}
              alt="Light stand Z"
              className={`absolute z-20 left-1/2 top-[-19%] w-[118%] h-auto origin-center -translate-x-1/2 scale-y-[1.3] object-contain transition-[filter] duration-700 ${
                isNightMode ? 'brightness-105' : ''
              }`}
            />
            <img
              src={maintenanceTool}
              alt="Layout and maintenance tool"
              className="absolute z-20 left-[-4%] top-[-10%] w-[44%] h-auto object-contain"
            />
            <img
              src={forestPlant}
              alt="Forest plant"
              className={`absolute z-30 left-1/2 top-[25%] w-[84%] h-auto -translate-x-1/2 object-contain transition-[filter] duration-700 ${
                isNightMode ? 'brightness-105 saturate-105' : ''
              }`}
            />
            <img
              src={jungleSoil}
              alt="Jungle soil"
              className={`absolute z-20 left-1/2 top-[64%] w-[98%] h-auto -translate-x-1/2 object-contain transition-[filter] duration-700 ${
                isNightMode ? 'brightness-105 contrast-105' : ''
              }`}
            />

            {/* Night view lighting: CSS layers are intentionally kept inside the
                diagram so this effect never affects the rest of the page. */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute z-[35] left-1/2 top-[-19%] h-[132%] w-[270%] -translate-x-1/2 overflow-hidden transition-opacity duration-1000 ease-out motion-reduce:transition-none ${
                isNightMode ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {/* Compact steady glow at the fixture, with no artificial LED bar. */}
              <div className="absolute left-1/2 top-[11%] h-[3%] w-[10%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,241,178,0.7),rgba(255,237,160,0.22)_40%,transparent_72%)] mix-blend-screen" />

              {/* Blur the wrapper after clipping its child to feather the cone's
                  silhouette as well as the light inside it. Static layers only. */}
              <div className="absolute inset-x-0 top-[11.5%] h-[88.5%] blur-[8px]">
                <div
                  className="h-full w-full bg-[linear-gradient(180deg,rgba(255,225,110,0.48)_0%,rgba(255,225,110,0.34)_24%,rgba(255,225,110,0.24)_58%,rgba(255,225,110,0.08)_78%,transparent_95%)]"
                  style={{ clipPath: 'polygon(49.1% 0%, 50.9% 0%, 98% 100%, 2% 100%)' }}
                />
              </div>

              {/* Restrained reflected light near the plant and soil, without
                  a broad luminous haze over the entire illustration. */}
              <div className="absolute left-1/2 top-[54%] h-[28%] w-[44%] -translate-x-1/2 bg-[radial-gradient(ellipse,rgba(255,225,130,0.14),transparent_70%)] mix-blend-screen" />
            </div>

            {/* Fine highlights follow the glass rim and sides in jar coordinates. */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 z-[36] transition-opacity duration-1000 motion-reduce:transition-none ${isNightMode ? 'opacity-100' : 'opacity-0'}`}
            >
              <div className="absolute left-[10%] top-[1.5%] h-[2%] w-[80%] rounded-[50%] border-t border-white/25" />
              <div className="absolute left-[6.5%] top-[6%] h-[53%] w-[2px] bg-[linear-gradient(180deg,transparent,rgba(245,250,247,0.28)_18%,rgba(245,250,247,0.09)_68%,transparent)]" />
              <div className="absolute right-[7%] top-[7%] h-[51%] w-px bg-[linear-gradient(180deg,transparent,rgba(245,250,247,0.2)_20%,transparent_90%)]" />
            </div>
          {/* Keep hotspots in the jar's coordinate system at every breakpoint. */}
          {features.map((feature) => {
            const isActive = feature.id === activeId;
            return (
              <button
                key={`dot-${feature.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveId(isActive ? null : feature.id);
                }}
                aria-label={feature.title}
                aria-expanded={isActive}
                aria-controls={isActive ? detailId : undefined}
                data-diagram-dot={feature.id}
                style={{ top: feature.dotPos.top, left: feature.dotPos.left }}
                className="absolute z-40 pointer-events-auto transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6CA844]"
              >
                <div className="relative flex items-center justify-center">
                  <span aria-hidden="true" className="pointer-events-none absolute inline-flex h-8 w-8 rounded-full bg-[#6CA844]/60 motion-safe:animate-ping" />
                  <span
                    className={`block rounded-full transition-[background-color,box-shadow,transform] duration-300 motion-reduce:transition-none ${
                      isActive
                        ? 'w-5 h-5 bg-[#6CA844] shadow-[0_0_12px_rgba(108,168,68,0.8)] border-2 border-white'
                        : 'w-4 h-4 bg-[#6CA844] hover:scale-125 border border-white/80'
                    }`}
                  />
                </div>
                <span
                  data-mobile-diagram-label={feature.id}
                  className={`absolute top-1/2 flex min-h-10 w-[clamp(52px,18vw,100px)] -translate-y-1/2 flex-col justify-center rounded-sm px-1 py-1 text-[9px] font-semibold uppercase leading-tight sm:text-[11px] md:hidden ${
                    feature.side === "left" ? "right-full mr-1 text-right" : "left-full ml-1 text-left"
                  } ${isActive ? "bg-[#4a712e] text-white" : isNightMode ? "bg-[#071419]/90 text-[#edf4e7]" : "bg-white/90 text-[#284325]"}`}
                >
                  <span>{feature.label}</span>
                  {feature.subLabel && <span>{feature.subLabel}</span>}
                </span>
              </button>
            );
          })}
          </div>

          {/* Detail card anchored to the visible feature label. */}
          {activeFeature && (
            <div
              id={detailId}
              data-night={isNightMode}
              ref={cardRef}
              key={activeFeature.id}
              onClick={(e) => e.stopPropagation()}
              style={{
                top: cardPosition?.top ?? 0,
                left: cardPosition?.left ?? 0,
                visibility: cardPosition ? 'visible' : 'hidden',
              }}
              className={`absolute z-50 flex h-auto w-[min(240px,calc(100vw-24px))] flex-col justify-start md:overflow-y-auto break-words rounded-none border p-3 backdrop-blur-[12px] max-md:bg-[#f6faf1] max-md:data-[night=true]:bg-[#152b30] md:z-30 md:max-h-60 md:w-60 ${cardSurfaceClass}`}
            >
              <h4 className={`shrink-0 font-kanit text-lg leading-tight font-medium uppercase mb-2 md:text-base md:leading-6 md:font-light ${cardTextColor}`}>
                {activeFeature.title}
              </h4>
              <p className={`shrink-0 font-kanit text-base leading-6 font-normal md:text-sm md:leading-[22px] md:font-light ${cardTextColor}`}>
                {activeFeature.description}
              </p>
            </div>
          )}

          {/* Desktop Left Labels */}
          {/* Compact cards let the labels sit closer to their product parts. */}
          <div className="hidden md:flex flex-col items-start gap-28 lg:gap-40 xl:gap-48 absolute left-0 lg:left-2 xl:left-22 top-1/2 -translate-y-[220px] lg:-translate-y-[340px] xl:-translate-y-[390px] z-20 pointer-events-auto">
            {features
              .filter((f) => f.side === 'left')
              .sort((a, b) => ['tool', 'glass', 'plants'].indexOf(a.id) - ['tool', 'glass', 'plants'].indexOf(b.id))
              .map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    data-diagram-label={item.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveId(isActive ? null : item.id);
                    }}
                    className={`text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6CA844] transition-colors duration-300 hover:opacity-90 ${
                      item.id === 'tool' ? 'xl:-translate-x-8' : ''
                    }`}
                  >
                    <span
                      className={`block font-kanit font-medium text-lg lg:text-2xl xl:text-[33px] leading-tight xl:leading-[45px] tracking-normal uppercase transition-colors ${
                        isActive ? 'text-[#7BA641]' : inactiveLabelColor
                      }`}
                    >
                      {item.label}
                    </span>
                    {item.subLabel && (
                      <span
                        className={`block font-kanit font-medium text-lg lg:text-2xl xl:text-[35px] leading-tight xl:leading-[45px] tracking-normal uppercase transition-colors ${
                          isActive ? 'text-[#7BA641]' : inactiveLabelColor
                        }`}
                      >
                        {item.id === 'tool' ? <>{'MAINTENANCE'}<br />{'TOOL'}</> : item.subLabel}
                      </span>
                    )}
                  </button>
                );
              })}
          </div>

          {/* Desktop Right Labels */}
          <div className="hidden md:flex flex-col justify-between absolute right-0 lg:right-2 xl:right-2 top-1/2 -translate-y-1/2 xl:-translate-x-8 h-[360px] lg:h-[420px] xl:h-[460px] z-20 pointer-events-auto">
            {features
              .filter((f) => f.side === 'right')
              .sort((a, b) => ['lighting', 'soil'].indexOf(a.id) - ['lighting', 'soil'].indexOf(b.id))
              .map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    data-diagram-label={item.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveId(isActive ? null : item.id);
                    }}
                    className="text-left -translate-y-8 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6CA844] transition-colors duration-300 hover:opacity-90"
                  >
                    <span
                      className={`block font-kanit font-medium text-lg lg:text-2xl xl:text-[33px] leading-tight xl:leading-[45px] tracking-normal uppercase transition-colors ${
                        isActive ? 'text-[#7BA641]' : inactiveLabelColor
                      }`}
                    >
                      {item.label}
                    </span>
                    {item.subLabel && (
                      <span
                        className={`block font-kanit font-medium text-lg lg:text-2xl xl:text-[32px] leading-tight xl:leading-[45px] tracking-normal uppercase transition-colors ${
                          isActive ? 'text-[#7BA641]' : inactiveLabelColor
                        }`}
                      >
                        {item.subLabel}
                      </span>
                    )}
                  </button>
                );
              })}
          </div>

        </div>

        {/* Fallback if a desktop label cannot be measured. */}
        {activeFeature && !cardPosition && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative z-30 mt-8 hidden md:block"
          >
            <div className={`flex h-auto max-h-60 w-60 mx-auto flex-col justify-start overflow-y-auto break-words rounded-none border p-3 backdrop-blur-[12px] ${cardSurfaceClass}`}>
              <h4 className={`shrink-0 font-kanit text-base leading-6 font-light uppercase mb-2 ${cardTextColor}`}>
                {activeFeature.title}
              </h4>
              <p className={`shrink-0 font-kanit text-sm leading-[22px] font-light ${cardTextColor}`}>
                {activeFeature.description}
              </p>
            </div>
          </div>
        )}


      </div>
    </section>
  );
};

export default GulmoForestOrganismSection;
