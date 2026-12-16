import React, { useEffect, useRef } from 'react';
import { useInView } from 'motion/react';
import * as m from 'motion/react-m';
import usePhilosophyMotion from '../../animations/usePhilosophyMotion';
import patternImg from '../../assets/nc_mandala/pattern.png';
import branchImg from '../../assets/nc_mandala/branch.png';
import treeVideo from '../../assets/nc_mandala/philosophy-tree.webm';
import { resolveAssetUrl } from '../../utils/assetResolver';
import brush1 from '../../assets/nc_logo/brush1.png';
const MandalaPanel2 = ({ data, scrollRoot }) => {
  const { panelRef, text, artwork } = usePhilosophyMotion(scrollRoot, 0.35);
  const videoRef = useRef(null);
  const videoInView = useInView(videoRef, { root: scrollRoot, amount: 0.15 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (videoInView) {
      // Load the original transparent clip only when its panel comes into view.
      if (!video.getAttribute('src')) video.src = treeVideo;
      video.play().catch(() => {});
    } else {
      video.pause();
    }

    return () => video.pause();
  }, [videoInView]);
  return (
    <div ref={panelRef} data-philosophy-panel className="w-screen min-w-[100vw] h-full bg-white text-zinc-800 flex-shrink-0 snap-start snap-always md:snap-align-none relative flex flex-col justify-center items-center overflow-hidden pt-[124px] sm:pt-[136px] pb-[84px] px-5 sm:px-8 md:pt-24 md:pb-10 md:px-10 lg:pt-28 lg:px-14 xl:px-24 select-none font-kanit">
      
      {/* Main Layout Container matching Second Design Image */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-3 sm:gap-5 md:gap-6 lg:gap-8 xl:gap-5 md:pl-8 lg:pl-14 xl:pl-32 md:pr-6 lg:pr-8">
        
        {/* Left Visual Composition: Top-Left Mandala Pattern + Diagonally Spanning Green Blob + Bottom-Right Plant Branch */}
        <m.div {...artwork(0.12)} className="relative flex-shrink-0 w-[min(62vw,225px)] sm:w-[275px] md:w-[270px] lg:w-[320px] xl:w-[380px] h-[min(27dvh,195px)] sm:h-[min(28dvh,225px)] md:h-[290px] lg:h-[310px] xl:h-[340px]">
          
          {/* Diagonally Spanning Soft Green Watercolor Blob Background */}
          <img src={brush1} alt="Brush1" className="w-full h-full md:h-auto object-contain filter drop-shadow-sm rotate-[12deg] pointer-events-none"/>

          {/* Top-Left Line Art Mandala Pattern Image (Dynamic) */}
          <div className="absolute top-0 left-0 z-10 w-[min(42vw,20dvh)] sm:w-[175px] md:w-[175px] lg:w-[210px] xl:w-[240px] aspect-square">
            <img
              src={data?.patternImage ? resolveAssetUrl(data.patternImage) : patternImg}
              alt="Line Art Mandala Pattern"
              className="w-full h-full object-contain filter drop-shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
            />
          </div>

          {/* Transparent tree loop, with the admin image as its poster. */}
          <div className="absolute bottom-0 right-2 sm:right-1 md:bottom-[-50px] md:right-[-10px] lg:bottom-[-60px] lg:right-[-14px] xl:bottom-[-80px] xl:right-[-20px] z-20 w-[min(28vw,14dvh)] sm:w-[130px] md:w-[140px] lg:w-[165px] xl:w-[190px]">
            <video
              ref={videoRef}
              muted
              loop
              playsInline
              preload="none"
              width={130}
              height={199}
              poster={data?.branchImage ? resolveAssetUrl(data.branchImage) : branchImg}
              aria-label="Animated plant branch artwork"
              className="w-full h-auto object-contain filter drop-shadow-sm"
            />
          </div>
        </m.div>

        {/* Right Content Area matching exact screenshot text design */}
        <div className="w-full min-w-0 md:w-auto md:max-w-sm lg:max-w-md space-y-2 sm:space-y-3 md:space-y-5 md:pt-16 md:ml-4">
          
          {/* Title: 2-Line "elements of balance" (Dynamic lowercase bold dark font) */}
          <m.h2 {...text(0, 'left')} className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold text-zinc-900 tracking-tight lowercase font-kanit leading-[0.95] md:max-w-[320px]">
            <div>{data?.titleLine1 || "elements of"}</div>
            <div>{data?.titleLine2 || "balance"}</div>
          </m.h2>

          <m.div {...text(0.28)} className="space-y-2.5 sm:space-y-3.5 md:space-y-6 md:pt-2">
            {/* Paragraph 1 (Dynamic Rich Text from TipTap) */}
            <div 
              className="text-[13px] leading-[1.45] sm:text-sm sm:leading-relaxed text-[#6A6A6A] font-normal text-left md:max-w-sm tiptap-content [overflow-wrap:anywhere] [&>p]:mb-0"
              dangerouslySetInnerHTML={{ 
                __html: data?.desc1 || "<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.</p>" 
              }} 
            />

            {/* Paragraph 2: Indented further to the right as shown in screenshot (Dynamic Rich Text) */}
            <div className="pl-4 sm:pl-8 md:pl-10 lg:pl-16 xl:pl-28">
              <div 
                className="text-[13px] leading-[1.45] sm:text-sm sm:leading-relaxed text-[#6A6A6A] font-normal md:max-w-xs tiptap-content [overflow-wrap:anywhere] [&>p]:mb-0"
                dangerouslySetInnerHTML={{ 
                  __html: data?.desc2 || "<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>" 
                }} 
              />
            </div>
          </m.div>

        </div>

      </div>

    </div>
  );
};

export default MandalaPanel2;
