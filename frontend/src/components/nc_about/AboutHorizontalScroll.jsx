import React, { useRef, useEffect, useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import NatureNavbar from '../nature_homepage/NatureNavbar';
import PanelNavigation from '../shared/PanelNavigation';
import SiteBreadcrumb from '../shared/SiteBreadcrumb';
import AboutHeroPanel from './AboutHeroPanel';
import AboutJourneyPanel from './AboutJourneyPanel';
import AboutAwardsPanel from './AboutAwardsPanel';
import AboutHistoryPanel from './AboutHistoryPanel';
import AboutSeminarsPanel from './AboutSeminarsPanel';
import AboutRipplesPanel from './AboutRipplesPanel';
import AboutBrandsPanel from './AboutBrandsPanel';
import AboutMainImagePanel from './AboutMainImagePanel';
import AboutTeamPanel from './AboutTeamPanel';
import AboutTeamMembersPanel from './AboutTeamMembersPanel';
import tankImg from '../../assets/nc_about/tank.png';
import brushImg from '../../assets/nc_logo/brush1.png';
import { resolveAssetUrl } from '../../utils/assetResolver';

const AboutHorizontalScroll = ({ data }) => {
  const containerRef = useRef(null);
  const [activePanel, setActivePanel] = useState(0);
  const [panelCount, setPanelCount] = useState(0);
  const [isNavigationVisible, setIsNavigationVisible] = useState(true);
  const navigationTimerRef = useRef(null);

  const flatData = useMemo(() => data || {}, [data]);

  const revealNavigation = () => {
    setIsNavigationVisible(true);
    window.clearTimeout(navigationTimerRef.current);
    navigationTimerRef.current = window.setTimeout(() => setIsNavigationVisible(false), 1600);
  };

  const structuredData = {
    panoramicImage: flatData.panoramic_image,
    heroPanel: {
      headlineLine1: flatData.hero_headlineLine1,
      headlineLine2: flatData.hero_headlineLine2,
      subtext: flatData.hero_subtext,
      yearsExp: flatData.hero_yearsExp,
      sinceYear: flatData.hero_sinceYear,
      clientCount: flatData.hero_clientCount,
      image: flatData.hero_image
    },
    journeyPanel: {
      heading: flatData.journey_heading,
      paragraph1: flatData.journey_paragraph1,
      paragraph2: flatData.journey_paragraph2,
      bgImage: flatData.journey_image
    },
    awardsPanel: {
      headingLine1: flatData.awards_headingLine1,
      headingLine2: flatData.awards_headingLine2,
      subtext: flatData.awards_subtext,
      awards: flatData.awards_list
    },
    historyPanel: {
      title: flatData.history_title,
      smallText: flatData.history_smallText,
      boldText: flatData.history_boldText,
      image1: flatData.history_image1,
      image2: flatData.history_image2
    },
    seminarsPanel: {
      year2011Title: flatData.seminars_year2011Title,
      seminarHeading: flatData.seminars_seminarHeading,
      seminarText: flatData.seminars_seminarText,
      year2014Title: flatData.seminars_year2014Title,
      cuttakHeading: flatData.seminars_cuttakHeading,
      cuttakText: flatData.seminars_cuttakText,
      image1: flatData.seminars_image1,
      image2: flatData.seminars_image2
    },
    ripplesPanel: {
      year2015Title: flatData.ripples_year2015Title,
      shopHeading: flatData.ripples_shopHeading,
      shopText: flatData.ripples_shopText,
      year2016Title: flatData.ripples_year2016Title,
      journalHeading: flatData.ripples_journalHeading,
      image1: flatData.ripples_image1,
      image2: flatData.ripples_image2
    },
    brandsPanel: {
      year2017Title: flatData.brands_year2017Title,
      terrariumHeading: flatData.brands_terrariumHeading,
      terrariumText: flatData.brands_terrariumText,
      year2020Title: flatData.brands_year2020Title,
      bringsLine1: flatData.brands_bringsLine1,
      bringsLine2: flatData.brands_bringsLine2,
      year2025Title: flatData.brands_year2025Title,
      centreHeading: flatData.brands_centreHeading,
      image1: flatData.brands_image1,
      image2: flatData.brands_image2,
      image3: flatData.brands_image3
    },
    mainImagePanel: {
      image: flatData.main_image
    },
    teamPanel: {
      title: flatData.team_title,
      statement: flatData.team_statement,
      name: flatData.team_name,
      role: flatData.team_role,
      description: flatData.team_description,
      image: flatData.team_image
    },
    teamMembersPanel: {
      leader1Name: flatData.members_leader1Name,
      leader1Bio: flatData.members_leader1Bio,
      image1: flatData.members_leader1Image,
      leader2Name: flatData.members_leader2Name,
      leader2Bio: flatData.members_leader2Bio,
      image2: flatData.members_leader2Image,
      leader3Name: flatData.members_leader3Name,
      leader3Bio: flatData.members_leader3Bio,
      image3: flatData.members_leader3Image,
      groupImage: flatData.members_groupImage
    }
  };

  const getPanels = () => {
    const el = containerRef.current;
    if (!el) return [];
    return Array.from(el.children).filter(child => !child.classList.contains('pointer-events-none'));
  };

  const scrollToPanel = (index) => {
    revealNavigation();
    const panels = getPanels();
    const clamped = Math.max(0, Math.min(panels.length - 1, index));
    if (!panels[clamped]) return;
    const targetChild = panels[clamped];
    containerRef.current.scrollTo({
      left: targetChild.offsetLeft,
      behavior: 'smooth'
    });
    setActivePanel(clamped);
  };

  const handleScroll = () => {
    revealNavigation();
    const el = containerRef.current;
    if (!el) return;
    const panels = getPanels();
    if (panels.length === 0) return;

    const scrollLeft = el.scrollLeft;
    let closestIndex = 0;
    let minDiff = Infinity;

    panels.forEach((child, idx) => {
      const diff = Math.abs(child.offsetLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIndex = idx;
      }
    });

    if (closestIndex !== activePanel) {
      setActivePanel(closestIndex);
    }
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const panels = getPanels();
    setPanelCount(panels.length);

    const handleWheel = (e) => {
      if (document.body.classList.contains('puck-mode')) return;
      if (e.deltaY !== 0) {
        e.preventDefault();
        el.scrollLeft += e.deltaY * 1.5;
      }
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [flatData]);

  useEffect(() => {
    revealNavigation();
    return () => window.clearTimeout(navigationTimerRef.current);
  }, []);

  const totalPanels = panelCount || 10;

  return (
    <div className="relative w-full h-dvh md:h-screen overflow-hidden select-none bg-black text-white font-kanit">

      {/* Persistent Navigation Bar across all panels */}
      <NatureNavbar solidBackground />

      {/* Matches the Philosophy page: a transparent breadcrumb overlay at the top-right. */}
      <div className="pointer-events-none absolute left-0 right-0 top-[84px] z-40 sm:top-[92px]">
        <div className="pointer-events-auto">
          <SiteBreadcrumb transparent align="right" />
        </div>
      </div>

      {/* Horizontal Scroll Track (horizontal-only on all viewports) */}
      <div
        ref={containerRef}
        data-lenis-prevent
        onScroll={handleScroll}
        onPointerMove={revealNavigation}
        onPointerDown={revealNavigation}
        className="w-full h-full flex flex-row overflow-x-auto overflow-y-hidden hide-scrollbar touch-pan-x relative"
        style={{ scrollBehavior: 'smooth' }}
      >
        {flatData.hero_isVisible !== false && <AboutHeroPanel data={structuredData.heroPanel} />}
        {flatData.journey_isVisible !== false && <AboutJourneyPanel data={structuredData.journeyPanel} />}
        {flatData.awards_isVisible !== false && <AboutAwardsPanel data={structuredData.awardsPanel} />}
        {flatData.history_isVisible !== false && <AboutHistoryPanel data={structuredData.historyPanel} />}
        {flatData.seminars_isVisible !== false && <AboutSeminarsPanel data={structuredData.seminarsPanel} />}
        {flatData.ripples_isVisible !== false && <AboutRipplesPanel data={structuredData.ripplesPanel} />}

        {flatData.brands_isVisible !== false && (
          <>
            <AboutBrandsPanel data={structuredData.brandsPanel} />
            <AboutMainImagePanel data={structuredData.mainImagePanel} />
          </>
        )}

        {flatData.team_isVisible !== false && (
          <>
            <AboutTeamPanel data={structuredData.teamPanel} />
            <AboutTeamMembersPanel data={structuredData.teamMembersPanel} />
          </>
        )}

        {/* PANORAMIC OVERLAY IMAGE - Seam-crossing between Hero and Journey */}
        {flatData.hero_isVisible !== false && (
          <div className="absolute bottom-[82px] left-[96vw] -translate-x-1/2 z-[15] md:bottom-auto md:top-[28%] md:left-[95vw] md:-translate-x-[56%] md:z-20 pointer-events-none w-[48vw] max-w-[200px] sm:w-[44vw] sm:max-w-[260px] md:w-[58vw] md:max-w-none lg:w-[48vw] xl:w-[44vw]">
            <img
              src={structuredData.panoramicImage ? resolveAssetUrl(structuredData.panoramicImage) : tankImg}
              alt="Naturecube Aquarium Tank"
              className="w-full h-auto object-contain"
            />
          </div>
        )}

        {/* BRUSH DECOR OVERLAY - Desktop seam decor between Awards and History */}
        {flatData.awards_isVisible !== false && (
          <div className="hidden md:block absolute -top-16 left-[265vw] -translate-x-1/2 z-20 pointer-events-none md:w-[520px] lg:w-[420px] opacity-40">
            <img
              src={brushImg}
              alt="Background Decor"
              className="w-full h-auto object-contain"
            />
          </div>
        )}
      </div>

      {/* Desktop Left/Right Scroll Navigation Arrows */}
      {activePanel > 0 && (
        <button
          onClick={() => scrollToPanel(activePanel - 1)}
          className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-40 bg-zinc-900/70 hover:bg-zinc-600 text-white p-3 rounded-full backdrop-blur-md border border-white/20 transition-all shadow-xl cursor-pointer"
          aria-label="Previous Panel"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {activePanel < totalPanels - 1 && (
        <button
          onClick={() => scrollToPanel(activePanel + 1)}
          className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-40 bg-zinc-900/70 hover:bg-zinc-600 text-white p-3 rounded-full backdrop-blur-md border border-white/20 transition-all shadow-xl cursor-pointer"
          aria-label="Next Panel"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Mobile Compact Bottom-Left Navigation Bar (clear of WhatsApp FAB on bottom-right) */}
      {totalPanels > 1 && (
        <div className="fixed bottom-6 left-4 z-40 flex md:hidden items-center gap-1 max-w-[calc(100vw-112px)] rounded-full border border-[#224229]/12 bg-[#f2f7f1f0] px-1.5 py-1 shadow-[0_2px_10px_rgb(6_35_43_/_10%)] backdrop-blur-[8px]">
          <button
            type="button"
            onClick={() => scrollToPanel(activePanel - 1)}
            disabled={activePanel <= 0}
            aria-label="Previous Panel"
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-[#224229] transition-opacity disabled:opacity-30 active:bg-black/5"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center overflow-x-auto hide-scrollbar px-0.5 max-w-[130px]" role="tablist" aria-label="Who We Are sections">
            {Array.from({ length: totalPanels }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to section ${index + 1} of ${totalPanels}`}
                aria-current={activePanel === index ? 'step' : undefined}
                onClick={() => scrollToPanel(index)}
                className="flex size-5 shrink-0 items-center justify-center rounded-full"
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
            onClick={() => scrollToPanel(activePanel + 1)}
            disabled={activePanel >= totalPanels - 1}
            aria-label="Next Panel"
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-[#224229] transition-opacity disabled:opacity-30 active:bg-black/5"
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
  );
};

export default AboutHorizontalScroll;
