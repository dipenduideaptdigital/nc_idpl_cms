import React from 'react';
import { LazyMotion, domAnimation } from 'motion/react';
import * as m from 'motion/react-m';
import useStoreSectionAnimation from '../../animations/useStoreSectionAnimation';
import gallery1 from '../../assets/nc_home/gallery1.png';
import gallery2 from '../../assets/nc_home/gallery2.png';

const getAssetUrl = (path) => {
  if (!path) return '';
  if (typeof path === 'object' && path.url) return getAssetUrl(path.url);
  const pathStr = String(path);
  if (
    pathStr.startsWith('http') || 
    pathStr.startsWith('data:') || 
    pathStr.startsWith('blob:') || 
    pathStr.startsWith('/src/') || 
    pathStr.startsWith('/assets/') ||
    pathStr.startsWith('/@fs/')
  ) {
    return pathStr;
  }
  
  const baseUrl = import.meta.env.VITE_API_URL 
    ? import.meta.env.VITE_API_URL.replace('/api/v1', '') 
    : 'http://localhost:5000';
    
  const slash = pathStr.startsWith('/') ? '' : '/';
  return `${baseUrl}${slash}${pathStr}`;
};

const RipplesGulmoLetsBeginSection = ({ data }) => {
  const { sectionRef, slide, appear, revealOnFocus } = useStoreSectionAnimation();
  const mainImgSrc = data?.imageMain ? getAssetUrl(data.imageMain) : gallery1;
  const overlayImgSrc = data?.imageOverlay ? getAssetUrl(data.imageOverlay) : gallery2;

  return (
    <LazyMotion features={domAnimation} strict>
    <section ref={sectionRef} onFocusCapture={revealOnFocus} className="w-full bg-white text-[#1f2937] pt-12 pb-6 sm:pt-24 sm:pb-8 lg:pt-32 px-4 sm:px-10 lg:px-16 overflow-hidden select-none font-kanit">
      <div className="max-w-6xl mx-auto">
        <div className="relative flex flex-col md:flex-row gap-8 md:gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Intro & Store CTA */}
          
          <div className="w-full md:w-1/2 min-w-0 space-y-6 md:space-y-8 md:pr-4 text-left">
            <m.h2 {...slide()} className="text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-reem tracking-tighter text-[#1c2826] leading-none">
              {data?.title || "Let's begin"}
            </m.h2>

            <m.p {...slide()} className="text-sm sm:text-base md:text-[17px] text-[#555a60] font-kanit font-light leading-relaxed max-w-[500px] whitespace-pre-wrap">
              {data?.description || 'Founded in 2014 with a vision of promoting ethical fish keeping, Ripples brings over 40 years of expertise to hobbyists in Kolkata and India.'}
            </m.p>

            {/* Store Link & Button */}
            <div className="flex items-center justify-between w-full max-w-[500px] gap-4 pt-4 sm:pt-6 flex-wrap">
              <m.span {...slide()} className="text-lg sm:text-xl md:text-[22px] font-black tracking-tight text-[#1c2826]">
                {data?.storeUrlText || 'naturecube.store'}
              </m.span>

              <m.a {...appear}
                href="/shop"
                className="bg-[#7BA641] hover:bg-[#6b9337] text-white text-xs sm:text-sm font-bold tracking-widest px-8 py-3 rounded-none uppercase transition-[background-color,box-shadow] duration-300 shadow-sm hover:shadow-[0_4px_14px_rgba(123,166,65,0.4)] cursor-pointer inline-block"
              >
                {data?.btnText || 'STORE'}
              </m.a>
              </div>
          
              
          </div>

          {/* Right Column: 2 Overlapping Gallery Image Frames (Fluid Responsive Layout) */}
          <div className="relative flex justify-center w-full md:w-1/2 min-w-0 pt-4 md:pt-0">
            <div className="relative w-full max-w-[550px] aspect-[550/650]">
              
              {/* Primary Main Image Frame */}
              <m.div {...slide(0.1, '100vw')} className="absolute top-0 left-0 w-[70%] aspect-[380/450] rounded-xs overflow-hidden shadow-xl bg-zinc-100 transition-[scale] duration-500 hover:scale-[1.01]">
                <img
                  src={mainImgSrc}
                  alt="Nature Cube Terrarium Showcase 1"
                  className="w-full h-full object-cover"
                />
              </m.div>

              {/* Secondary Overlapping Image Frame */}
              <m.div {...slide(0.45, '100vw')} className="absolute bottom-0 right-[7%] w-[54%] aspect-[280/300] rounded-xs overflow-hidden shadow-2xl bg-zinc-100 z-10 border-2 border-white transition-[scale] duration-500 hover:scale-[1.02]">
                <img
                  src={overlayImgSrc}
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

export default RipplesGulmoLetsBeginSection;
