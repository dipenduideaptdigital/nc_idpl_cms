import React, { useState } from 'react';
import DOMPurify from 'dompurify';
import Reveal from '../../animations/Reveal';
import HeadingReveal from '../../animations/HeadingReveal';
import CarouselSlide from '../../animations/CarouselSlide';
import PanelEntrance from '../../animations/PanelEntrance';
import CarouselOption from '../../animations/CarouselOption';
import useScrollCarousel from '../../animations/useScrollCarousel';
import boxImg from '../../assets/nc_home/box.png';
import playBtnImg from '../../assets/nc_logo/play_btn.png';
import brush1Img from '../../assets/nc_logo/brush1.png';
import card1Img from '../../assets/nc_home/card1.png';
import card2Img from '../../assets/nc_home/card2.png';
import card3Img from '../../assets/nc_home/card3.png';
import PlusIcon from '../shared/PlusIcon';

const getVideoEmbedUrl = (value) => {
  if (typeof value !== 'string' || !value.trim()) {
    return '';
  }

  try {
    const url = new URL(value.trim());

    if (!['http:', 'https:'].includes(url.protocol)) {
      return '';
    }

    const hostname = url.hostname.toLowerCase();
    const segments = url.pathname.split('/').filter(Boolean);

    let videoId = '';

    // YouTube short URL
    if (hostname === 'youtu.be') {
      videoId = segments[0] || '';
    }

    // YouTube watch, embed, shorts and live URLs
    else if (
      [
        'youtube.com',
        'www.youtube.com',
        'm.youtube.com',
        'youtube-nocookie.com',
        'www.youtube-nocookie.com'
      ].includes(hostname)
    ) {
      if (segments[0] === 'watch') {
        videoId = url.searchParams.get('v') || '';
      } else if (
        ['embed', 'shorts', 'live'].includes(segments[0])
      ) {
        videoId = segments[1] || '';
      }
    }

    // Valid YouTube video ID
    if (/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    }

    // Vimeo support
    if (
      hostname === 'vimeo.com' ||
      hostname === 'www.vimeo.com' ||
      hostname === 'player.vimeo.com'
    ) {
      const vimeoId =
        segments[0] === 'video'
          ? segments[1]
          : segments[0];

      if (/^\d+$/.test(vimeoId || '')) {
        const params = new URLSearchParams({
          autoplay: '1'
        });

        const hash = url.searchParams.get('h') ||
          (segments[0] !== 'video' ? segments[1] : '');

        if (hash) params.set('h', hash);

        return `https://player.vimeo.com/video/${vimeoId}?${params}`;
      }
    }

    return '';
  } catch {
    return '';
  }
};

const getAssetUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http') || path.startsWith('data:')) return path;
  const baseUrl = import.meta.env.VITE_API_URL
    ? import.meta.env.VITE_API_URL.replace('/api/v1', '')
    : 'http://localhost:5000';
  return `${baseUrl}${path}`;
};
const defaultTabData = [
  { id: '01', title: 'Paludariums', desc1: 'Experience the best of both worlds with our paludariums, which combine aquatic and terrestrial elements to create a unique and captivating display.', desc2: 'Experience the best of both worlds with our paludariums, which combine aquatic and terrestrial elements to create a unique and captivating display.', image: boxImg },
  { id: '02', title: 'Aquascapes', desc1: 'Immerse yourself in lush underwater gardens designed to replicate pristine natural aquatic environments.', desc2: 'Carefully balanced ecosystems featuring vibrant aquatic flora, natural driftwood, and crystal-clear aquatic life.', image: card1Img },
  { id: '03', title: 'Terrariums', desc1: 'Self-sustaining miniature moss landscapes encased in precision glass, bringing living serenity to any interior.', desc2: 'Meticulously crafted with rare tropical plants, humic substrate layers, and micro-climate atmosphere controls.', image: card2Img },
  { id: '04', title: 'Biotopes', desc1: 'Geographically accurate nature replications mimicking wild riverbeds, rainforest floors, and tropical banks.', desc2: 'Authentic biodiversity habitats engineered for optimal biological balance and breathtaking visual realism.', image: card3Img },
];

const LivingArtSection = ({ data }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Dynamic Data Bindings with Fallbacks
  const tagline = data?.tagline || "what we do";
  const mainTitle = data?.mainTitle || "LIVING";
  const italicTitle = data?.italicTitle || "art";
  const subHeadline = data?.subHeadline || "It is a long established fact that a reader will be distracted.";
  const paragraph = data?.paragraph || "It is a long established fact that a reader will be distracted.";
  const footerTagline = data?.footerTagline || "what we do";
  const footerQuote = (data?.footerQuote || "Nature showed it to us twice - once in the Ripples on water and once in the flowers of the Gulmohar")
    .replace(/\.{3}|…| — /g, ' - ')
    .replace(/once in the\s+(?!<br\s*\/?>)/i, 'once in the<br/>')
    .replace(/(Gulmohar)[.!?]+/gi, '$1');
  const videoUrl = getVideoEmbedUrl(data?.videoUrl);
  const tabsToRender = (data?.tabs && data.tabs.length > 0) ? data.tabs : defaultTabData;
  const carousel = useScrollCarousel(tabsToRender.length, data?.isVisible !== false && !isPlaying);
  const currentTab = tabsToRender[carousel.index];

  if (data?.isVisible === false) return null;

  return (
    <section className="relative w-full bg-white pt-12 sm:pt-16 lg:pt-20 pb-0 overflow-hidden select-none">

      {/* Main Content Grid: Left Info & Right Large Dark Card */}
      <div className="flex flex-col lg:flex-row items-stretch relative">

        {/* Left Column */}
        <div className="w-full lg:w-[42%] xl:w-[40%] flex-shrink-0 flex flex-col justify-between px-4 sm:px-8 lg:pl-12 xl:pl-20 2xl:pl-28 lg:pr-8">
          <div>
            <span className="font-kanit text-sm sm:text-base lg:text-[20px] font-medium text-[#6CAB44] tracking-wide block mb-8 lowercase">
              {tagline}
            </span>

            <HeadingReveal className="font-reem text-4xl sm:text-5xl lg:text-6xl font-normal tracking-wide text-[#0f2329] leading-none mb-8 uppercase">
              {mainTitle} <span className="font-larken text-5xl sm:text-6xl lg:text-7xl font-semibold italic text-[#6CAB44] lowercase ml-2">{italicTitle}</span>
            </HeadingReveal>

            <Reveal
              duration={1.2}
              className="font-kanit text-2xl sm:text-3xl lg:text-[48px] font-medium text-[#363636] leading-[1.05] tracking-tight max-w-[340px] lg:max-w-[500px] mb-8"
              contentClassName="[&>p]:m-0 [&_sub]:static [&_sub]:align-baseline [&_sup]:static [&_sup]:align-baseline"
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(subHeadline) }}
            />

            <Reveal
              delay={0.15}
              className="font-kanit text-base sm:text-lg lg:text-[35px] text-zinc-500 font-light leading-tight [&:has(sub_sup)]:leading-[1.05] max-w-[250px] lg:max-w-[440px] mb-8"
              contentClassName="[&>p]:m-0"
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(paragraph) }}
            />
          </div>

          {/* Play Button */}
          <div className="mt-2 sm:mt-4 pb-2">
            <button
              onClick={() => setIsPlaying(true)}
              className="group relative inline-flex items-center justify-center focus:outline-none cursor-pointer"
              aria-label="Play video"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#f0f4ec] hover:bg-[#e4edd9] transition-all duration-300 flex items-center justify-center shadow-sm group-hover:scale-105">
                <img
                  src={playBtnImg}
                  alt="Play"
                  className="w-7 h-7 sm:w-9 sm:h-9 object-contain transform translate-x-0.5 group-hover:scale-110 transition-transform"
                />
              </div>
            </button>
          </div>
        </div>

        {/* Right Column: Dark Card - extends to right edge */}
        <div
          className="w-full lg:flex-1 relative mt-4 lg:mt-0 lg:pt-10 flex flex-col min-w-0"
        >
          <PanelEntrance triggerRef={carousel.panelRef}>

            {/* Top Right Floating Tabs attached to dark card */}
            <div className="flex items-center justify-end gap-2 sm:gap-2 mb-0.5 relative z-20 pr-8 sm:pr-12 lg:pr-16">
              {[...tabsToRender].reverse().map((tab, index) => (
                <CarouselOption
                  key={tab.id}
                  active={currentTab.id === tab.id}
                  order={tabsToRender.length - 1 - index}
                  onClick={() => carousel.select(tabsToRender.indexOf(tab))}
                  aria-label={`${tab.id}: ${tab.title}`}
                >
                  {tab.id}
                </CarouselOption>
              ))}
            </div>

            {/* Main Dark Card Container - no right rounding, bleeds to edge */}
            <div
              ref={carousel.panelRef}
              {...carousel.panelEvents}
              role="region"
              aria-roledescription="carousel"
              aria-label="Living art collections"
              className="relative bg-[#0e2129] rounded-tl-xs rounded-tr-none p-6 sm:p-10 lg:p-14 text-white shadow-2xl overflow-visible min-h-[420px] sm:min-h-[460px] lg:min-h-[600px] flex flex-col justify-between flex-1"
            >

              <Reveal direction="left" triggerRef={carousel.panelRef} amount={0.3} duration={1.4} className="max-w-xs sm:max-w-sm lg:max-w-md relative z-30" contentClassName="space-y-6 lg:space-y-5">
                {/* Overlapping grid cells reserve the tallest slide's height. */}
                <div className="grid">
                  {tabsToRender.map((tab, index) => (
                    <CarouselSlide key={tab.id} active={carousel.index === index}>
                      <div className="space-y-6 lg:space-y-5">
                        <h3 className="font-larken text-4xl sm:text-5xl lg:text-6xl xl:text-7xl italic font-normal text-white tracking-wide leading-tight">
                          {tab.title}
                        </h3>
                        <div
                          className="font-kanit text-sm sm:text-base text-zinc-300/90 leading-relaxed font-light [&>p]:mb-2 last:[&>p]:mb-0"
                          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(tab.desc1 || '') }}
                        />
                        <div
                          className="font-kanit text-sm sm:text-base text-zinc-300/90 leading-relaxed font-light [&>p]:mb-2 last:[&>p]:mb-0"
                          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(tab.desc2 || '') }}
                        />
                      </div>
                    </CarouselSlide>
                  ))}
                </div>

                <div className="pt-4">
                  <button className="group inline-flex items-center gap-3.5 text-[#DFDFDF] hover:text-[#48682E] transition-colors cursor-pointer">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#DFDFDF]/10 group-hover:bg-[#4A712E] text-[#6CA844] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm group-hover:shadow-[0_2px_12px_rgba(72,104,46,0.35)] group-active:scale-95">
                      <PlusIcon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
                    </div>
                    <span className="font-kanit text-[14.5px] sm:text-[15.5px] font-medium tracking-normal lowercase text-[#DFDFDF] group-hover:text-[#48682E] transition-colors">
                      explore the art
                    </span>
                  </button>
                </div>
              </Reveal>

              {/* Background Paint Splash (bush3) */}
              <div className="absolute bottom-[-40px] sm:bottom-[-50px] lg:bottom-[-220px] 2xl:bottom-[-250px] right-[14%] lg:right-[16%] w-[220px] sm:w-[280px] lg:w-[520px] 2xl:w-[600px] h-[220px] sm:h-[280px] lg:h-[460px] 2xl:h-[540px] pointer-events-none z-10 opacity-100 transform scale-y-[-1] rotate-180">
                <img
                  src={brush1Img}
                  alt=""
                  className="w-full h-full object-contain filter brightness-100 contrast-90"
                />
              </div>

              {/* Terrarium / Paludarium Box Image */}
              <div className="relative lg:absolute self-end lg:self-auto mt-6 lg:mt-0 right-[20%] lg:right-[4%] lg:bottom-[-120px] xl:bottom-[-140px] 2xl:bottom-[-160px] z-20 w-[180px] xs:w-[220px] sm:w-[260px] md:w-[280px] lg:w-[360px] xl:w-[440px] 2xl:w-[500px] pointer-events-none grid items-end">
                {tabsToRender.map((tab, index) => (
                  <CarouselSlide key={tab.id} active={carousel.index === index} image>
                    <img
                      src={typeof tab.image === 'string' && tab.image.trim() ? getAssetUrl(tab.image.trim()) : boxImg}
                      alt={tab.title}
                      className="w-full h-auto object-contain filter"
                    />
                  </CarouselSlide>
                ))}
              </div>

            </div>
          </PanelEntrance>
        </div>
      </div>

      {/* Bottom Section: Footer Quote */}
      <div
        className="mt-12 sm:mt-16 lg:mt-40 text-center max-w-6xl mx-auto px-4 space-y-4"
      >
        <span className="font-kanit text-sm sm:text-base font-semibold text-[#6CAB44] tracking-wide block lowercase">
          {footerTagline}
        </span>
        <div
          role="heading"
          aria-level={4}
          className="font-serif text-[28px] sm:text-[38px] lg:text-[50px] italic font-black text-[#222222] leading-[1.2] tracking-normal text-center [&>p]:m-0 [&_*]:font-black!"
          style={{ fontFamily: "'Larken-MediumItalic', 'Larken-LightItalic', 'Cormorant Garamond', 'Instrument Serif', serif", fontWeight: 900, fontStyle: 'italic' }}
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(footerQuote) }}
        />
      </div>

      {/* Video Modal Placeholder */}
      {isPlaying && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setIsPlaying(false)}
        >
          <div className="relative bg-black rounded-lg overflow-hidden max-w-4xl w-full aspect-video flex items-center justify-center text-white">
            <button
              onClick={() => setIsPlaying(false)}
              className="absolute top-4 right-4 text-white text-3xl hover:text-zinc-400 cursor-pointer z-50"
            >
              &times;
            </button>
            {videoUrl ? (
              <iframe
                src={videoUrl}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                title="NatureCube Video"
              />
            ) : (
              <p className="font-reem text-base text-zinc-300 px-6 text-center">
                {data?.videoUrl
                  ? 'The video link is invalid or unsupported.'
                  : 'NatureCube Showcase Video'}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default LivingArtSection;
