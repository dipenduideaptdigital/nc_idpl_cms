import React, { useEffect, useRef, useState } from 'react';
import { LazyMotion, domAnimation } from 'motion/react';
import usePhilosophyScroll from '../../animations/usePhilosophyScroll';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import NatureNavbar from '../nature_homepage/NatureNavbar';
import PanelNavigation from '../shared/PanelNavigation';
import SiteBreadcrumb from '../shared/SiteBreadcrumb';
import MandalaPanel1 from './MandalaPanel1';
import MandalaPanel2 from './MandalaPanel2';
import MandalaPanel3 from './MandalaPanel3';
import grassImg from '../../assets/nc_mandala/grass.png';
import { resolveAssetUrl } from '../../utils/assetResolver';

const MandalaHorizontalScroll = ({ data }) => {
  const containerRef = useRef(null);
  const [activePanel, setActivePanel] = useState(0);
  const [activeStop, setActiveStop] = useState(0);
  const [isNavigationVisible, setIsNavigationVisible] = useState(true);
  const navigationTimerRef = useRef(null);
  // Previous mouse-drag state retained for reference:
  // const isMouseDownRef = useRef(false);
  // const startXRef = useRef(0);
  // const scrollLeftRef = useRef(0);

  const flatData = data || {};

  const arrowVisibility = isNavigationVisible
    ? "opacity-100"
    : "pointer-events-none opacity-0 focus-visible:pointer-events-auto focus-visible:opacity-100";

  const revealNavigation = () => {
    setIsNavigationVisible(true);
    window.clearTimeout(navigationTimerRef.current);
    navigationTimerRef.current = window.setTimeout(() => setIsNavigationVisible(false), 1600);
  };

  // Dynamically calculate total visible panels based on admin toggles
  const totalPanels = [
    flatData.p1_isVisible !== false ? 1 : 0,
    flatData.p2_isVisible !== false ? 1 : 0,
    flatData.p3_isVisible !== false ? 1 : 0,
  ].reduce((a, b) => a + b, 0);
  const { scrollToPanel, step } = usePhilosophyScroll(containerRef, totalPanels);
  
  const structuredData = {
    panoramicImage: flatData.panoramic_image,
    panel1: {
      title: flatData.p1_title,
      subLine1: flatData.p1_subLine1,
      subLine2: flatData.p1_subLine2,
      subItalic: flatData.p1_subItalic,
      rightTitle: flatData.p1_rightTitle,
      rightDesc: flatData.p1_rightDesc,
      quote: flatData.p1_quote,
      mandalaImage: flatData.p1_mandalaImage,
      mountainImage: flatData.p1_mountainImage
    },
    panel2: {
      titleLine1: flatData.p2_titleLine1,
      titleLine2: flatData.p2_titleLine2,
      desc1: flatData.p2_desc1,
      desc2: flatData.p2_desc2,
      patternImage: flatData.p2_patternImage,
      branchImage: flatData.p2_branchImage
    },
    panel3: {
      title: flatData.p3_title,
      desc: flatData.p3_desc,
      tagline1: flatData.p3_tagline1,
      tagline2: flatData.p3_tagline2,
      mandalaImage: flatData.p3_mandalaImage,
      fishImage: flatData.p3_fishImage
    }
  };

  const navigateToPanel = (index) => {
    const el = containerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(totalPanels - 1, index));
    revealNavigation();
    if (window.matchMedia('(max-width: 767px)').matches) {
      const panels = el.querySelectorAll('[data-philosophy-panel]');
      const target = panels[clamped];
      if (target) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollTo({ left: target.offsetLeft, behavior: reduced ? 'instant' : 'smooth' });
      }
      return;
    }
    scrollToPanel(clamped);
  };

  const stepPanel = (direction) => {
    revealNavigation();
    if (window.matchMedia('(max-width: 767px)').matches) {
      navigateToPanel(activeStop + direction);
      return;
    }
    step(direction);
  };

  const handleScroll = () => {
    revealNavigation();
    const el = containerRef.current;
    if (!el || !el.clientWidth) return;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    setActiveStop(index);
    if (index >= 0 && index < totalPanels && index !== activePanel) {
      setActivePanel(index);
    }
  };

  useEffect(() => {
    revealNavigation();
    return () => window.clearTimeout(navigationTimerRef.current);
  }, []);

  /* Previous mouse-drag scrolling (disabled):
  const handleMouseDown = (e) => {
    if (e.button !== 0 || e.target.closest('a, button, input, textarea, select, [contenteditable="true"]')) return;
    if (document.body.classList.contains('puck-mode')) return;
    const el = containerRef.current;
    if (!el) return;
    isMouseDownRef.current = true;
    startXRef.current = e.pageX - el.offsetLeft;
    scrollLeftRef.current = el.scrollLeft;
  };

  const handleMouseLeave = () => {
    isMouseDownRef.current = false;
  };

  const handleMouseUp = () => {
    isMouseDownRef.current = false;
  };

  const handleMouseMove = (e) => {
    if (!isMouseDownRef.current) return;
    e.preventDefault();
    const el = containerRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - startXRef.current;
    el.scrollLeft = scrollLeftRef.current - walk;
  };

  */

  return (
    <LazyMotion features={domAnimation} strict>
    <div className="relative w-full h-dvh md:h-screen overflow-hidden select-none bg-white text-zinc-900 font-kanit">
      
      {/* Top Header Navbar */}
      <NatureNavbar solidBackground />

      {/* Overlay the breadcrumb beneath the fixed header so the panel layout keeps its original height. */}
      <div className="pointer-events-none absolute left-0 right-0 top-[84px] z-40 sm:top-[92px]">
        <div className="pointer-events-auto">
          <SiteBreadcrumb transparent align="right" />
        </div>
      </div>

      {/* Horizontal Scroll Track Container (horizontal-only on all viewports) */}
      <div
        ref={containerRef}
        data-lenis-prevent
        onScroll={handleScroll}
        onPointerMove={revealNavigation}
        onPointerDown={revealNavigation}
        onDragStart={(event) => event.preventDefault()}
        tabIndex={0}
        role="region"
        aria-label="Our philosophy. Use left and right arrow keys to explore."
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            stepPanel(event.key === 'ArrowRight' ? 1 : -1);
          }
        }}
        className="w-full h-full flex flex-row overflow-x-auto overflow-y-hidden hide-scrollbar touch-pan-x snap-x snap-mandatory md:snap-none relative"
        style={{ scrollBehavior: 'auto' }}
      >

        {flatData.p1_isVisible !== false && <MandalaPanel1 data={structuredData.panel1} scrollRoot={containerRef} />}
        {flatData.p2_isVisible !== false && <MandalaPanel2 data={structuredData.panel2} scrollRoot={containerRef} />}
        {flatData.p3_isVisible !== false && <MandalaPanel3 data={structuredData.panel3} scrollRoot={containerRef} />}
        {flatData.p1_isVisible !== false && (
          <div className="absolute bottom-0 left-[100vw] -translate-x-[45%] z-[5] md:z-20 pointer-events-none w-[150px] sm:w-[210px] md:w-[420px] lg:w-[500px] xl:w-[560px] max-h-[40vh] md:max-h-[80vh] opacity-75 md:opacity-100">
            <img
              src={structuredData.panoramicImage ? resolveAssetUrl(structuredData.panoramicImage) : grassImg}
              alt="Tall Grass Plants Artwork"
              className="w-full h-auto object-contain object-bottom filter drop-shadow-md"
            />
          </div>
        )}
      </div>

      {/* Desktop Left/Right Scroll Navigation Arrows */}
      {activeStop > 0 && (
        <button
          onClick={() => stepPanel(-1)}
          onFocus={revealNavigation}
          onPointerEnter={revealNavigation}
          className={`hidden md:flex absolute z-40 left-6 top-1/2 -translate-y-1/2 bg-zinc-900/70 hover:bg-zinc-800 text-white p-3 rounded-full backdrop-blur-md border border-white/20 shadow-xl cursor-pointer transition-[opacity,background-color] duration-500 ease-out motion-reduce:transition-none ${arrowVisibility}`}
          aria-label="Previous Panel"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {activeStop < totalPanels - 1 && (
        <button
          onClick={() => stepPanel(1)}
          onFocus={revealNavigation}
          onPointerEnter={revealNavigation}
          className={`hidden md:flex absolute z-40 right-6 top-1/2 -translate-y-1/2 bg-zinc-900/70 hover:bg-zinc-800 text-white p-3 rounded-full backdrop-blur-md border border-white/20 shadow-xl cursor-pointer transition-[opacity,background-color] duration-500 ease-out motion-reduce:transition-none ${arrowVisibility}`}
          aria-label="Next Panel"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Mobile Compact Bottom-Left Navigation Bar (kept clear of WhatsApp FAB on bottom-right) */}
      {totalPanels > 1 && (
        <div className="fixed bottom-6 left-4 z-40 flex md:hidden items-center gap-1 rounded-full border border-[#224229]/12 bg-[#f2f7f1f0] px-1.5 py-1 shadow-[0_2px_10px_rgb(6_35_43_/_10%)] backdrop-blur-[8px]">
          <button
            type="button"
            onClick={() => stepPanel(-1)}
            disabled={activeStop <= 0}
            aria-label="Previous Panel"
            className="flex size-8 items-center justify-center rounded-full text-[#224229] transition-opacity disabled:opacity-30 active:bg-black/5"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center px-0.5" role="tablist" aria-label="Philosophy sections">
            {Array.from({ length: totalPanels }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to section ${index + 1} of ${totalPanels}`}
                aria-current={activePanel === index ? 'step' : undefined}
                onClick={() => navigateToPanel(index)}
                className="flex size-6 items-center justify-center rounded-full"
              >
                <span
                  className={`size-1.5 rounded-full transition-all duration-200 ${
                    activePanel === index
                      ? 'scale-[1.35] bg-[#6ca844] shadow-[0_0_0_3px_rgb(108_168_68_/_16%)]'
                      : 'bg-[#a7b7a2]'
                  }`}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => stepPanel(1)}
            disabled={activeStop >= totalPanels - 1}
            aria-label="Next Panel"
            className="flex size-8 items-center justify-center rounded-full text-[#224229] transition-opacity disabled:opacity-30 active:bg-black/5"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      <PanelNavigation
        count={totalPanels}
        activeIndex={activePanel}
        onSelect={scrollToPanel}
        visible={isNavigationVisible}
        onInteract={revealNavigation}
        className="hidden md:block bottom-6 right-24 sm:right-28"
      />

    </div>
    </LazyMotion>
  );
};

export default MandalaHorizontalScroll;
