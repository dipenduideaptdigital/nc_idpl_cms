import React, { useId } from 'react';
import heroVideo from '../../assets/nc_home/Naturecueb Header V03.mp4';
import NatureFeaturesBar from './NatureFeaturesBar';

// Even-odd fill leaves the wireframe window clear without an offscreen SVG mask.
// Coordinates match the 1920x1080 video before its object-cover crop.
const HERO_SHADE_PATH = 'M0 0H1920V1080H0Z M1068 378L1647 374L1759 393V654L1647 705L1068 617Z';

const NatureHero = ({ data }) => {
  const overlayId = useId();
  const titleLine1 = data?.titleLine1 || "NATURE HAS";
  const titleLine2 = data?.titleLine2 || "ALWAYS BEEN CALLING.";
  const subHeadline = data?.subHeadline || "WE SIMPLY HELP YOU";
  const italicWord = data?.italicWord || "answer";

  if (data?.isVisible === false) return null;
  
  return (
    <section className="relative min-h-screen min-h-[100dvh] w-full flex flex-col justify-between bg-[#060e05] text-white overflow-hidden pt-24 xs:pt-28 md:pt-36 lg:pt-40">
      <div className="absolute inset-0 isolate z-0 scale-100 sm:scale-102 md:scale-105">
        <video
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 z-0 w-full h-full object-cover object-[center_35%] md:object-center"
        />
        {/* Match the video's cover crop and scale, including the clear wireframe window. */}
        <svg
          className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full [transform:translateZ(0)] [backface-visibility:hidden] md:block"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${overlayId}-shade`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#041008" stopOpacity="0.96" />
              <stop offset="0.28" stopColor="#061b0a" stopOpacity="0.9" />
              <stop offset="0.52" stopColor="#061508" stopOpacity="0.52" />
              <stop offset="0.72" stopColor="#020503" stopOpacity="0.42" />
              <stop offset="1" stopColor="#000000" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id={`${overlayId}-edges`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#000000" stopOpacity="0.22" />
              <stop offset="0.35" stopColor="#000000" stopOpacity="0" />
              <stop offset="0.7" stopColor="#000000" stopOpacity="0" />
              <stop offset="1" stopColor="#000000" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <path d={HERO_SHADE_PATH} fillRule="evenodd" fill={`url(#${overlayId}-shade)`} />
          <path d={HERO_SHADE_PATH} fillRule="evenodd" fill={`url(#${overlayId}-edges)`} />
        </svg>
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black/55 via-black/20 to-transparent md:hidden" />
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/55 via-transparent to-black/20 md:hidden" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl min-[1921px]:max-w-[70vw] mx-auto px-4 xs:px-6 sm:px-8 w-full my-auto py-8 sm:py-12 md:py-16 transition-all duration-500 flex-grow flex flex-col justify-center">
        <div className="max-w-full lg:max-w-4xl xl:max-w-5xl min-[1921px]:max-w-[55vw] space-y-3 sm:space-y-4 lg:space-y-6">
          <h1 className="font-reem text-[1.75rem] xs:text-3xl sm:text-4xl md:text-5xl lg:text-[3.2rem] min-[1921px]:text-[clamp(3.5rem,3.5vw,5rem)] tracking-[0.03em] sm:tracking-[0.02em] [word-spacing:0.15em] sm:[word-spacing:0.2em] leading-[1.25] lg:leading-[1.18] text-white uppercase font-light drop-shadow-lg space-y-1.5 sm:space-y-2.5 break-words">
            <div className="whitespace-normal sm:whitespace-nowrap">{titleLine1}</div>
            <div className="whitespace-normal sm:whitespace-nowrap">{titleLine2}</div>
          </h1>

          <div className="pt-2 sm:pt-4 md:pt-6">
            <h2 className="font-reem text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl min-[1921px]:text-[clamp(2.5rem,2.5vw,4rem)] tracking-[0.03em] sm:tracking-[0.02em] [word-spacing:0.15em] sm:[word-spacing:0.2em] leading-[1.3] lg:leading-[1.18] text-white uppercase font-light drop-shadow-md whitespace-normal sm:whitespace-nowrap break-words">
              {subHeadline}
            </h2>
            <div className="font-larken text-[3rem] xs:text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] min-[1921px]:text-[clamp(6rem,7vw,10rem)] text-zinc-100 font-normal italic tracking-normal mt-1 lg:mt-0 select-none leading-none drop-shadow-lg break-words">
              {italicWord}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Features Highlight Bar */}
      <div className="relative z-20 w-full mt-auto">
        <NatureFeaturesBar featuresData={data?.features} />
      </div>
    </section>
  );
};

export default NatureHero;
