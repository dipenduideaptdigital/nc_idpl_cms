import React from 'react';
import heroVideo from '../../assets/nc_home/Naturecueb Header V03.mp4';
import heroShade from '../../assets/nc_home/hero-shade.svg';
import NatureFeaturesBar from './NatureFeaturesBar';

const NatureHero = ({ data }) => {
  const titleLine1 = data?.titleLine1 || "NATURE HAS";
  const titleLine2 = data?.titleLine2 || "ALWAYS BEEN CALLING.";
  const subHeadline = data?.subHeadline || "WE SIMPLY HELP YOU";
  const italicWord = data?.italicWord || "answer";

  if (data?.isVisible === false) return null;
  
  return (
    <section className="relative min-h-screen min-h-[100dvh] w-full flex flex-col justify-between bg-[#060e05] text-white overflow-hidden pt-24 xs:pt-28 md:pt-36 lg:pt-40">
      <div className="absolute inset-0 isolate z-0 transform-gpu scale-100 sm:scale-102 md:scale-105">
        <video
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 z-0 w-full h-full object-cover object-[center_35%] md:object-center"
        />
        {/* A single image keeps both gradients composited together over the video. */}
        <img
          src={heroShade}
          alt=""
          draggable={false}
          className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full object-cover object-center transform-gpu [backface-visibility:hidden] md:block"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 z-10 transform-gpu [backface-visibility:hidden] bg-[linear-gradient(180deg,rgba(3,18,8,0.9)_0%,rgba(3,18,8,0.4)_25%,rgba(3,18,8,0)_55%),linear-gradient(90deg,rgba(3,18,8,0.9)_0%,rgba(8,24,11,0.3)_50%,rgba(0,0,0,0.8)_100%)] md:hidden"
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl min-[1921px]:max-w-[70vw] mx-auto px-4 xs:px-6 sm:px-8 w-full my-auto py-8 sm:py-12 md:py-16 transition-all duration-500 flex-grow flex flex-col justify-center">
        <div className="max-w-full lg:max-w-4xl xl:max-w-5xl min-[1921px]:max-w-[55vw] lg:-translate-x-6 space-y-3 sm:space-y-4 lg:space-y-6">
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
