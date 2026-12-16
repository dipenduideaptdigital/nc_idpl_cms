import React, { useEffect, useRef } from 'react';
import { useInView } from 'motion/react';
import * as m from 'motion/react-m';
import usePhilosophyMotion from '../../animations/usePhilosophyMotion';
import SwimmingFish from '../../animations/SwimmingFish';
import darkMandalaImg from '../../assets/nc_mandala/dark_Mandala.png';
import mandalaVideo from '../../assets/nc_mandala/philosophy-mandala.webm';
import fishImg from '../../assets/nc_mandala/fish.png';
import { resolveAssetUrl } from '../../utils/assetResolver';
import bush3 from '../../assets/nc_logo/bush3.png';

const MandalaPanel3 = ({ data, scrollRoot }) => {
  const { panelRef, text, artwork, fish } = usePhilosophyMotion(scrollRoot, 0.35);
  const videoRef = useRef(null);
  const videoInView = useInView(videoRef, { root: scrollRoot, amount: 0.15 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (videoInView) {
      // Load the original transparent clip only when its panel comes into view.
      if (!video.getAttribute('src')) video.src = mandalaVideo;
      video.play().catch(() => {});
    } else {
      video.pause();
    }

    return () => video.pause();
  }, [videoInView]);
  // Dynamic variables with default fallbacks
  const title = data?.title || "elements of balance";
  const desc = data?.desc || "<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.</p>";
  const tagline1 = data?.tagline1 || "LIQUID LANDSCAPES MIRRORED IN MINDFUL ART,";
  const tagline2 = data?.tagline2 || "A LIVING MANDALA'S HEART.";
  
  const mandalaImageSrc = data?.mandalaImage ? resolveAssetUrl(data.mandalaImage) : darkMandalaImg;
  const fishImageSrc = data?.fishImage ? resolveAssetUrl(data.fishImage) : fishImg;

  return (
    <div ref={panelRef} data-philosophy-panel className="w-screen min-w-[100vw] h-full bg-white text-zinc-800 flex-shrink-0 snap-start snap-always md:snap-align-none relative flex flex-col justify-center items-center overflow-hidden pt-[124px] pb-[84px] px-5 sm:pt-[136px] sm:px-8 md:items-start md:pt-32 lg:pt-38 md:pb-14 lg:pb-16 md:px-10 lg:px-16 xl:px-24 select-none font-kanit">
      
      {/* Swimming Neon Tetra Fish Overlay Top Right */}
      <m.div {...fish(0.3)} className="absolute top-[128px] right-3 sm:top-[140px] sm:right-6 md:top-[10%] md:right-[5vw] md:mt-10 z-20 pointer-events-none w-16 sm:w-24 md:w-36 lg:w-38 blur-xs">
        <SwimmingFish depth="background">
        <img
          src={fishImageSrc}
          alt="Neon Tetra Fishes"
          className="w-full h-auto object-contain"
        />
        </SwimmingFish>
      </m.div>
       <m.div {...fish(0.48)} className="absolute top-[156px] right-5 sm:top-[174px] sm:right-10 md:top-[18%] md:right-[10vw] md:mt-18 z-20 pointer-events-none w-20 sm:w-28 md:w-40 lg:w-48">
        <SwimmingFish>
        <img
          src={fishImageSrc}
          alt="Neon Tetra Fishes"
          className="w-full h-auto object-contain"
        />
        </SwimmingFish>
      </m.div>

      {/* Main Container holding Split Dark Mandala & Text */}
      <div className="w-full max-w-5xl mx-auto md:mr-auto md:ml-0 flex flex-col md:flex-row items-center md:items-start justify-start gap-3 sm:gap-5 md:gap-5 lg:gap-8 px-0 md:pl-4 md:pr-8 lg:pl-8">
        
        {/* Left Visual Composition: Green Blob + Split Dark Mandala Artwork */}
        <m.div {...artwork(0.12)} className="relative flex-shrink-0 w-[min(56vw,27dvh)] sm:w-[min(48vw,28dvh)] md:w-[260px] lg:w-[320px] xl:w-[400px] aspect-square flex items-center justify-center">
          
          {/* Light Green Watercolor Splash Background */}
          {/* <div className="absolute inset-0 z-0 bg-[#E5EED7]/75 rounded-full blur-2xl scale-105 pointer-events-none" /> */}
          <img src={bush3} alt="Bush3" className="absolute top-1/2 -translate-y-1/2 -right-8 sm:-right-12 md:-right-14 lg:-right-20 xl:-right-32 z-0 w-[195px] sm:w-[250px] md:w-[260px] lg:w-[310px] xl:w-[380px] h-auto object-contain rotate-[12deg] pointer-events-none" />

          {/* Transparent mandala loop, with the admin image as its poster. */}
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="none"
            poster={mandalaImageSrc}
            aria-label="Animated dark split mandala artwork"
            className="relative z-10 w-full h-full object-contain filter drop-shadow-[0_8px_24px_rgba(0,0,0,0.15)] transition-transform duration-500 hover:scale-[1.02]"
          />
        </m.div>

        {/* Right Text Description & Tagline matching screenshot */}
        <div className="relative z-10 w-full min-w-0 md:max-w-sm lg:max-w-md space-y-2 sm:space-y-3 md:space-y-4 pt-1 md:pt-4">
          
          {/* Title: "elements of balance" (lowercase bold dark text) */}
          <m.h2 {...text(0, 'left')} className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-zinc-900 tracking-tight lowercase font-kanit">
            {title}
          </m.h2>

          {/* Body Paragraph: Indented to the right underneath title */}
          <m.div {...text(0.28)}
            className="pl-4 sm:pl-8 md:pl-8 lg:pl-12 xl:pl-16 text-[13px] leading-[1.45] sm:text-sm sm:leading-relaxed text-[#6A6A6A] font-normal text-left tiptap-content [overflow-wrap:anywhere] [&>p]:mb-0"
            dangerouslySetInnerHTML={{ __html: desc }}
          />

          {/* Bottom Bold Tagline */}
          <m.div {...text(0.42)} className="pt-1.5 sm:pt-2 md:pt-4">
            <h3 className="text-[11px] sm:text-xs md:text-sm lg:text-[14px] font-extrabold tracking-wider text-[#0F242A] uppercase leading-snug font-kanit [overflow-wrap:anywhere]">
              <div>{tagline1}</div>
              <div>{tagline2}</div>
            </h3>
          </m.div>

        </div>

      </div>

    </div>
  );
};

export default MandalaPanel3;
