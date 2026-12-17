import React from 'react';
import * as m from 'motion/react-m';
import usePhilosophyMotion from '../../animations/usePhilosophyMotion';
import mandalaImg from '../../assets/nc_mandala/mandala.png';
import mountainImg from '../../assets/nc_mandala/mountain.png';
import { resolveAssetUrl } from '../../utils/assetResolver';
import brush2 from '../../assets/nc_logo/brush2.png';

const MandalaPanel1 = ({ data, scrollRoot }) => {
  const { panelRef, text, artwork, fade } = usePhilosophyMotion(scrollRoot, 0.25);
  return (
    <div ref={panelRef} data-philosophy-panel className="w-screen min-w-[100vw] h-full bg-white text-zinc-800 flex-shrink-0 snap-start snap-always md:snap-align-none relative flex flex-col justify-evenly overflow-hidden px-5 pt-[124px] pb-[84px] select-none font-kanit sm:px-8 sm:pt-[136px] md:justify-between md:gap-0 md:px-10 md:pt-24 md:pb-8 lg:px-16 xl:px-24 lg:pt-28 lg:pb-10">
      
      {/* Top Title & Subtitle matching second image layout */}
      <m.div {...fade()} className="relative z-10 w-full shrink-0 space-y-0.5 max-w-2xl md:space-y-1 md:pl-6 lg:pl-8">
        <m.h1 {...text(0, 'left')} className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-black tracking-wide uppercase leading-tight font-kanit">
          {data?.title || 'LIVING MANDALAS'}
        </m.h1>
        
        {/* Mobile Navigation Hint */}
        <div className="lg:hidden flex items-center gap-2 pt-1 pb-1 text-[11px] sm:text-xs font-medium text-zinc-500">
          <span>Tap arrows to explore</span>

          <svg
            className="w-5 h-4 text-[#7BA641] shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 12h17" />
            <path d="m15 7 5 5-5 5" />
          </svg>
        </div>

        {/* Subtitle block indented to the right under LIVING MANDALAS */}
        <m.div {...text(0.15, 'left')} className="pl-5 sm:pl-10 md:pl-24 lg:pl-32 font-kanit text-sm sm:text-lg md:text-xl lg:text-2xl font-bold text-[#4B6B2E] tracking-tight leading-snug space-y-0.5 pt-0.5">
          <div>{data?.subLine1 || "A quest to"}</div>
          <div>{data?.subLine2 || "expose the principles of"}</div>
          <div className="font-larken italic text-[#4B6B2E] text-lg sm:text-xl md:text-2xl lg:text-3xl font-normal lowercase leading-none">
            {data?.subItalic || "mandala"}
          </div>
        </m.div>
      </m.div>

      {/* Main Content Showcase Section */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex shrink-0 flex-col lg:flex-row items-center justify-between gap-3 sm:gap-4 md:my-auto md:gap-4 md:px-6 lg:gap-8 lg:pl-16 lg:pr-8 xl:pl-40 xl:pr-28">
        
        {/* Left Visual Composition: Green Blob + Mandala Artwork + Mountain Overlay */}
        <m.div {...artwork(0.12)} className="relative flex-shrink-0 w-[min(40vw,20dvh)] sm:w-[min(36vw,22dvh)] md:w-[230px] lg:w-[270px] xl:w-[320px] aspect-square flex items-center justify-center">
          
          {/* Soft Green Watercolor Blob Background */}
          <img src={brush2} alt="" aria-hidden="true" className="pointer-events-none absolute -right-4 top-0 h-full w-full object-contain rotate-[320deg] md:-right-[36px] md:h-[160px] md:w-[200px] xl:-right-[50px] xl:h-[200px] xl:w-[250px]"/>
          {/* Main Colorful Circular Mandala Artwork */}
          <img
            src={data?.mandalaImage ? resolveAssetUrl(data.mandalaImage) : mandalaImg}
            alt="Living Mandala Art"
            className="relative z-10 w-full h-full object-contain filter drop-shadow-[0_8px_22px_rgba(0,0,0,0.1)] transition-transform duration-500 hover:scale-[1.02]"
          />

          {/* Overlaid Snowy Mountain Graphic (Bottom Left Edge) */}
          <div className="absolute -bottom-1.5 -left-3 z-20 w-[56%] sm:-left-5 md:-bottom-2 md:-left-[52px] md:w-[145px] lg:-left-[60px] lg:w-[165px] xl:-left-[75px] xl:w-[190px] pointer-events-none drop-shadow-md">
            <img
              src={data?.mountainImage ? resolveAssetUrl(data.mountainImage) : mountainImg}
              alt="Mountain Base"
              className="w-full h-auto object-contain"
            />
          </div>
        </m.div>

        {/* Right Text Description & Quotes */}
        <m.div {...text(0.28)} className="z-20 w-full min-w-0 space-y-2 sm:space-y-3 md:max-w-sm md:space-y-5 md:pt-2 lg:max-w-md lg:pt-0">
          <div>
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black tracking-tight mb-1 md:mb-2.5">
              {data?.rightTitle || "mandalas"}
            </h2>
            <div 
              className="text-[13px] leading-[1.45] sm:text-sm sm:leading-relaxed text-[#6A6A6A] font-normal text-left tiptap-content [overflow-wrap:anywhere] [&>p]:mb-1 md:[&>p]:mb-0"
              dangerouslySetInnerHTML={{ __html: data?.rightDesc || "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis." }}
            />
          </div>

          <div className="pt-0.5 border-l-2 border-[#7BA641]/45 pl-2.5 md:border-l-0 md:pl-0 md:pt-1">
            <p className="text-xs sm:text-sm font-semibold text-[#6A6A6A] leading-snug">
              {data?.quote || "This eternal circle of life is playing constantly in and around us."}
            </p>
          </div>
        </m.div>

      </div>

      {/* Bottom Row: Quote on Left & Hold-and-Drag Navigation Indicator on Right */}
      <div className="relative z-10 hidden w-full items-end justify-between gap-4 pt-2 md:flex">
        
        {/* Bottom Left Quote */}
        <div className="max-w-xs sm:max-w-sm pl-2 sm:pl-6 lg:pl-30">
          <p className="text-xs sm:text-sm font-medium text-[#6A6A6A] leading-snug">
            {data?.quote || "This eternal circle of life is playing constantly in and around us."}
          </p>
        </div>

        {/* Center-Right Drag Navigation Prompt */}
        <div className="hidden lg:flex items-center gap-3 text-xs sm:text-sm font-medium text-zinc-400 tracking-wider pr-16 sm:pr-32 lg:pr-56">
          <span>Click on the arrow to navigate</span>
          <div className="flex items-center text-zinc-400">
            <span className="w-10 sm:w-14 h-[1.5px] bg-zinc-400 inline-block" />
            <svg className="w-4 h-4 -ml-1 fill-current" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

      </div>

    </div>
  );
};

export default MandalaPanel1;
