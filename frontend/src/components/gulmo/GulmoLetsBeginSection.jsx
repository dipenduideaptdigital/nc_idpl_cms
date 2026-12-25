import React from 'react';
import { LazyMotion, domAnimation } from 'motion/react';
import * as m from 'motion/react-m';
import useStoreSectionAnimation from '../../animations/useStoreSectionAnimation';
import gallery1 from '../../assets/nc_home/gallery1.png';
import gallery2 from '../../assets/nc_home/gallery2.png';

const GulmoLetsBeginSection = ({ data }) => {
  const { sectionRef, slide, appear, revealOnFocus } = useStoreSectionAnimation();

  return (
    <LazyMotion features={domAnimation} strict>
    <section ref={sectionRef} onFocusCapture={revealOnFocus} className="w-full bg-white text-[#1f2937] py-8 sm:py-10 md:py-24 lg:py-32 px-4 sm:px-10 lg:px-16 overflow-hidden select-none font-kanit">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-6 md:gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Intro & Store CTA */}
          <div className="w-full min-w-0 md:w-1/2 space-y-6 md:space-y-8 md:pr-4">
            <m.h2 {...slide()} className="text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-reem font-normal  tracking-tight text-[#333] leading-none">
              {data?.title || "Let's begin"}
            </m.h2>

            <m.p {...slide()} className="text-sm sm:text-base md:text-[17px] text-[#555a60] font-kanit font-light leading-relaxed max-w-[420px] whitespace-pre-wrap">
              {data?.description || 'Founded in 2014 with a vision of promoting ethical fish keeping, Ripples brings over 40 years of expertise to hobbyists in Kolkata and India.'}
            </m.p>

            {/* Store Link & Button */}
            <div className="flex flex-wrap items-center justify-between w-full max-w-[420px] gap-4 pt-4 sm:pt-6 md:flex-nowrap">
              <m.span {...slide()} className="text-lg sm:text-xl md:text-[22px] font-medium tracking-tight text-zinc-500">
                {data?.storeUrlText || 'naturecube.store'}
              </m.span>

              <m.a {...appear}
                href="/store"
                className="bg-[#7BA641] hover:bg-[#6b9337] text-white text-sm sm:text-sm font-normal tracking-widest px-8 py-3 rounded-none uppercase transition-[background-color,box-shadow] duration-300 shadow-sm hover:shadow-[0_4px_14px_rgba(123,166,65,0.4)] cursor-pointer inline-block"
              >
                {data?.btnText || 'STORE'}
              </m.a>
            </div>
          </div>

          {/* Right Column: 2 Overlapping Gallery Image Frames (Fluid Responsive Layout) */}
          <div className="w-full min-w-0 md:w-1/2 flex justify-center md:justify-start pt-4 md:pt-0 md:pl-2 lg:pl-6 xl:pl-10">
            {/* The mobile frame reserves space for both overlapping images. */}
            <div className="relative w-full max-w-[550px] aspect-[550/650] md:aspect-auto md:w-[230px] lg:w-[300px] xl:w-[380px] md:h-[270px] lg:h-[355px] xl:h-[450px]">
              
              {/* Primary Main Image Frame */}
              <m.div {...slide(0.1, '100vw')} className="absolute left-0 top-0 w-[70%] aspect-[380/450] rounded-xs overflow-hidden shadow-xl md:relative md:h-full md:w-full md:aspect-auto bg-zinc-100 transition-[scale] duration-500 hover:scale-[1.01]">
                <img
                  src={data?.imageMain || gallery1}
                  alt="Nature Cube Terrarium Showcase 1"
                  className="w-full h-full object-cover"
                />
              </m.div>

              {/* Secondary overlapping image frame */}
              <m.div {...slide(0.45, '100vw')} className="absolute bottom-0 right-[7%] w-[54%] aspect-[280/300] rounded-xs md:bottom-auto md:right-auto md:top-[50%] md:left-[50%] md:w-[75%] md:aspect-square overflow-hidden shadow-2xl bg-zinc-100 z-10 transition-[scale] duration-500 hover:scale-[1.02]">
                <img
                  src={data?.imageOverlay || gallery2}
                  alt="Nature Cube Terrarium Showcase 2"
                  className="w-full h-full object-cover"
                />
              </m.div>

            </div>
          </div>


        </div>
      </div>
    </section>
    </LazyMotion>
  );
};

export default GulmoLetsBeginSection;
