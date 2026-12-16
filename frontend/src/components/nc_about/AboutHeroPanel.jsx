import React, { useEffect, useRef, useState } from 'react';

// Subhaakritee Counter Animation Component
const AnimatedCounter = ({ text }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof text !== 'string') return;
    const match = text.match(/^(.*?)(\d+)(.*)$/);
    if (!match) return;

    const targetNum = parseInt(match[2], 10);
    if (!isVisible || targetNum === 0) return;

    let start = 0;
    const duration = 1800;
    const increment = targetNum / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= targetNum) {
        clearInterval(timer);
        setCount(targetNum);
      } else {
        setCount(Math.ceil(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, text]);

  if (typeof text !== 'string') return text;
  const match = text.match(/^(.*?)(\d+)(.*)$/);
  if (!match) return <span>{text}</span>;

  const prefix = match[1];
  const suffix = match[3];

  return (
    <span ref={ref}>
      {isVisible ? `${prefix}${count}${suffix}` : `${prefix}0${suffix}`}
    </span>
  );
};

const AboutHeroPanel = ({ data }) => {
  const headlineLine1 = data?.headlineLine1 || "LOOK DEEP INTO NATURE, AND THEN YOU WILL";
  const subtext = data?.subtext || "We are evolving the landscape of how nature and science bringing peace in your inner world.";
  const yearsExp = data?.yearsExp || "25+";
  const sinceYear = data?.sinceYear || "SINCE 2010";
  const clientCount = data?.clientCount || "+100K SATISFIED CLIENTS";

  return (
    <div className="w-screen min-w-[100vw] h-full bg-white text-zinc-900 flex-shrink-0 relative flex flex-col justify-between pt-[124px] pb-[82px] px-5 sm:px-8 sm:pt-[134px] md:pt-24 md:pb-16 md:px-12 lg:px-20 z-10 select-none font-kanit overflow-hidden">

      {/* Top Headline & Subtext */}
      <div className="max-w-4xl space-y-2.5 sm:space-y-4 my-auto">
        <h1 className="leading-tight">
          <span className="font-reem-fun text-[#6A6A6A] font-semibold text-xl sm:text-3xl lg:text-[34px] tracking-tight block uppercase">
            {headlineLine1}
          </span>
        </h1>

        <div 
          className="text-[#6A6A6A] font-medium text-[13px] sm:text-lg lg:text-xl max-w-xl leading-relaxed pt-1 md:pt-2 [&>p]:mb-0 tiptap-content [overflow-wrap:anywhere]"
          dangerouslySetInnerHTML={{ __html: subtext }}
        />
      </div>

      {/* Bottom Badges Section (right-padded on mobile to stay clear of the seam tank overlay) */}
      <div className="w-full flex items-center justify-between gap-3 sm:gap-4 pr-[26vw] md:pr-0 mb-0 sm:mb-4 md:mb-8 relative z-20">
        {/* Left: 25+ Years Experience Badge */}
        <div className="bg-[#6CA844] text-white p-3.5 sm:p-6 md:p-8 w-24 sm:w-40 md:w-52 aspect-square flex flex-col justify-center shadow-lg flex-shrink-0 font-kanit font-normal">
          <span className="font-kanit font-normal text-2xl sm:text-5xl lg:text-6xl leading-none">
            <AnimatedCounter text={yearsExp} />
          </span>
          <span className="font-kanit font-normal text-[10px] sm:text-sm tracking-wider uppercase mt-1.5 sm:mt-3">
            YEARS OF
          </span>
          <span className="font-kanit font-normal text-[10px] sm:text-sm tracking-wider uppercase">
            EXPERIENCE
          </span>
        </div>

        {/* Center Part: SINCE 2010 */}
        <div className="flex-1 min-w-0 flex flex-col justify-center items-start text-left space-y-1 sm:space-y-1.5 px-0 sm:px-6 lg:px-8 xl:px-24 2xl:px-90 mb-0 md:mb-25 font-kanit font-normal">
          <span className="text-[#111827] font-kanit font-normal text-base sm:text-2xl lg:text-[25px] tracking-tight uppercase md:whitespace-nowrap">
            <AnimatedCounter text={sinceYear} />
          </span>
          <span className="text-[#7BA641] font-kanit font-normal text-xs sm:text-lg lg:text-xl tracking-wide uppercase md:whitespace-nowrap [overflow-wrap:anywhere]">
            <AnimatedCounter text={clientCount} />
          </span>
        </div>

        {/* Right Spacer for layout balance */}
        <div className="w-44 sm:w-52 flex-shrink-0 hidden lg:block" />
      </div>

    </div>
  );
};

export default AboutHeroPanel;
