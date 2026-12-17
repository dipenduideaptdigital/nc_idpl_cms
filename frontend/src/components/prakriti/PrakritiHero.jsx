import React from 'react';
import Reveal from '../../animations/Reveal';
import SiteBreadcrumb from '../shared/SiteBreadcrumb';
import brush2Img from '../../assets/nc_logo/brush2.png';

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
  return `${baseUrl}${pathStr.startsWith('/') ? pathStr : `/${pathStr}`}`;
};

const PrakritiHero = ({ data }) => {
  const defaultHeadlineLines = [
    { line: "Learning" },
    { line: "through" },
    { line: "experience," },
    { line: "not through" },
    { line: "lectures" }
  ];

  const headlineLines = (data?.headlineLines && data.headlineLines.length > 0) 
    ? data.headlineLines 
    : defaultHeadlineLines;

  const joinedLineIndex = headlineLines.findIndex(({ line }, index) =>
    /\bthrough\s*$/i.test(line ?? "") && /^\s*lectures\b/i.test(headlineLines[index + 1]?.line ?? ""));

  const heroImage = getAssetUrl(data?.rightImage);
  const brushBg = data?.brushImage ? getAssetUrl(data.brushImage) : brush2Img;

  return (
    <section data-prakriti-step="hero" data-nav-theme="light" className="relative w-full md:min-h-[100svh] -mt-24 bg-[#FAFAF7] overflow-hidden select-none flex items-center pt-40 pb-3 md:pb-8 lg:pb-10 px-4 sm:px-8 md:px-12 lg:px-20 xl:px-24">
      <div className="absolute inset-x-0 top-24 z-20">
        <SiteBreadcrumb transparent />
      </div>
      {/* Background Radial Ambient Glow */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          background: 'radial-gradient(circle at 75% 40%, rgba(240, 245, 235, 0.8) 0%, rgba(250, 250, 247, 0) 65%)'
        }}
      />
      
      {/* Bottom-Left Watercolor Brush Element */}
      <Reveal direction="fade" amount={0.15} duration={1.5} className="absolute bottom-0 -left-20 sm:-bottom-16 sm:-left-20 md:-bottom-20 md:-left-24 lg:-bottom-4 lg:-left-24 w-[260px] sm:w-[400px] md:w-[520px] lg:w-[400px] aspect-square pointer-events-none z-0">
        <img
          src={brushBg}
          alt=""
          className="w-full h-full object-contain object-left-bottom opacity-80 sm:opacity-90 -rotate-12"
        />
      </Reveal>

      {/* Main Hero Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-4 md:gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-8">
        <Reveal direction="left" amount={0.3} duration={1.4} delay={0.15} className="min-w-0 pl-2 sm:pl-4 lg:pl-6">
          <h1 className="font-kanit font-bold text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[58px] text-[#363636] leading-[1.08] tracking-tight space-y-1 sm:space-y-1.5 md:space-y-2">
            {headlineLines.map(({ line }, idx) => {
              if (joinedLineIndex >= 0 && idx === joinedLineIndex + 1) return null;
              if (idx === joinedLineIndex) {
                const nextLine = headlineLines[idx + 1].line;
                return (
                  <span key={idx} className="block md:space-y-2">
                    <span className="md:hidden">{line.trimEnd() + "\u00a0" + nextLine.trimStart()}</span>
                    <span className="hidden md:block">{line}</span>
                    <span className="hidden md:block">{nextLine}</span>
                  </span>
                );
              }
              return <span key={idx} className="block">{line}</span>;
            })}
          </h1>
        </Reveal>

        <div className="w-full min-w-0 bg-transparent lg:order-first">
          {heroImage && (
            <img src={heroImage} alt="" decoding="async" className="block h-auto max-h-[max(120px,calc(100svh-22rem))] w-full object-contain sm:max-h-[max(120px,calc(100svh-26rem))] md:max-h-[max(120px,calc(100svh-36rem))] lg:max-h-[max(140px,calc(100svh-12.5rem))]" />
          )}
        </div>
      </div>
    </section>
  );
};

export default PrakritiHero;
