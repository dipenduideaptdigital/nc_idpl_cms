import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DOMPurify from 'dompurify';
import Reveal from '../../animations/Reveal';
import bush3 from '../../assets/nc_logo/bush3.png';
import card1 from '../../assets/nc_home/plab3.png';
import card2 from '../../assets/nc_home/plab4.png';
import card3 from '../../assets/nc_home/card3.png';

const getAssetUrl = (path) => {
  if (!path) return '';
  let urlPath = path;
  if (typeof path === 'object') {
    urlPath = path.url || path.src || path.path || '';
  }
  if (typeof urlPath !== 'string' || !urlPath) return '';
  if (urlPath.startsWith('http') || urlPath.startsWith('data:')) return urlPath;
  if (urlPath.startsWith('/src/') || urlPath.startsWith('/assets/') || urlPath.startsWith('/@fs/')) {
    return urlPath;
  }
  const baseUrl = import.meta.env.VITE_API_URL
    ? import.meta.env.VITE_API_URL.replace('/api/v1', '')
    : 'http://localhost:5000';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  const cleanPath = urlPath.startsWith('/') ? urlPath : `/${urlPath}`;
  return `${cleanBaseUrl}${cleanPath}`;
};

const defaultWorkshops = [
  { id: 1, title: "TERRARIUM WORKSHOP", image: card1 },
  { id: 2, title: "NATURE AQUARIUM WORKSHOP", image: card2 },
  { id: 3, title: "BIOPHILIC ART WORKSHOP", image: card3 }
];

const PrakritiUpcomingWorkshopsSection = (props) => {
  const blockData = props?.data || props || {};
  const [currentIndex, setCurrentIndex] = useState(0);

  const heading = blockData.heading || "UPCOMING WORKSHOPS";
  const subtext = blockData.subtext || 'Learn together through hands-on experiences with nature.';

  const dynamicWorkshops = blockData.workshops || blockData.cards || blockData.items || [];
  const workshops = Array.isArray(dynamicWorkshops) ? dynamicWorkshops : [];
  const safeIndex = currentIndex >= workshops.length ? 0 : currentIndex;
  const currentWorkshop = workshops[safeIndex] || workshops[0];
  const currentWorkshopUrl = currentWorkshop?.url || currentWorkshop?.buttonUrl || '';

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % workshops.length);
  };

  if (!workshops.length) {
    return (
      <section className="bg-white px-6 py-12 sm:px-12 lg:px-20 font-kanit text-[#06232B]">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl sm:text-3xl font-semibold uppercase">{heading}</h2>
          <p className="mt-5 text-base sm:text-lg text-[#727272]">New experiences will be announced soon. Explore the Archive to see our past events.</p>
        </div>
      </section>
    );
  }

  return (
    <section data-prakriti-step="workshops" data-nav-theme="light" className={`relative w-full bg-[#FAFAF7] text-zinc-900 px-4 sm:px-12 lg:px-20 xl:px-24 overflow-hidden select-none font-kanit flex items-center ${props.embedded ? 'py-12 sm:py-16' : 'min-h-[100svh] pt-28 pb-10'}`}>
      
      {/* Top-Left Paint Splash */}
      <div className="absolute -top-20 -left-20 sm:-top-28 sm:-left-24 md:-top-32 md:-left-28 w-[320px] sm:w-[520px] md:w-[620px] aspect-square pointer-events-none z-0">
        <img
          src={bush3}
          alt="Paint Splash Accent"
          className="w-full h-full object-contain object-left-top opacity-55 filter brightness-105 contrast-105"
        />
      </div>

      <div className="w-full max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
        
        {/* Left Column */}
        <Reveal amount={0.3} duration={1.2} className="lg:col-span-4 pr-0 lg:pr-4" contentClassName="flex flex-col items-start space-y-6 sm:space-y-10">
          <h2 className="font-kanit font-bold text-3xl sm:text-4xl lg:text-[40px] xl:text-[42px] text-[#1E293B] tracking-tight uppercase leading-tight">
            {heading}
          </h2>
          
          <div 
            className="font-kanit font-bold text-xl sm:text-[28px] text-[#6A6A6A] leading-snug whitespace-pre-line tiptap-content"
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(subtext) }}
          />

        </Reveal>

        {/* Right Column: Dynamic Stacked Cards Loop */}
        <Reveal direction="fade" amount={0.3} duration={1.3} delay={0.1} className="lg:col-span-8 min-w-0" contentClassName="relative w-full flex flex-col items-center sm:items-stretch lg:items-end justify-center py-8 pl-8 sm:pr-[190px]">
          <div className="relative w-full max-w-[500px] lg:max-w-[min(540px,65svh)] aspect-[4/3] sm:aspect-[1.25/1]">
            
            {workshops.map((ws, index) => {
              const uploadedImgField = ws.image || ws.imageUrl || ws.src || ws.picture;
              const adminImg = uploadedImgField ? getAssetUrl(uploadedImgField) : '';
              const fallbackImg = defaultWorkshops[index % defaultWorkshops.length]?.image || card1;
              const finalImageSrc = adminImg || fallbackImg;
              const relativeIndex = (index - safeIndex + workshops.length) % workshops.length;
              
              let stackStyles = "";
              if (relativeIndex === 0) {
                stackStyles = "z-30 translate-y-0 translate-x-0 rotate-0 scale-100 opacity-100 shadow-2xl";
              } else if (relativeIndex === 1) {
                stackStyles = "z-20 -translate-y-3 -translate-x-4 rotate-1 scale-[0.97] opacity-90 shadow-lg";
              } else if (relativeIndex === 2) {
                stackStyles = "z-10 -translate-y-6 -translate-x-8 -rotate-1 scale-[0.94] opacity-70 shadow-md";
              } else {
                stackStyles = "z-0 -translate-y-8 -translate-x-10 scale-[0.9] opacity-0 pointer-events-none";
              }

              const targetUrl = ws.url || ws.buttonUrl || '';

              return (
                <div 
                  key={ws.id || index}
                  className={`absolute top-0 left-0 w-full h-full bg-white rounded-xs border border-zinc-200/90 p-2 sm:p-3 transition-all duration-700 ease-in-out origin-bottom-right ${stackStyles}`}
                >
                  {targetUrl ? (
                    <Link to={targetUrl} className="block w-full h-full group">
                      <img
                        src={finalImageSrc}
                        alt={ws.title || 'Workshop'}
                        className="w-full h-full object-cover rounded-xs group-hover:scale-[1.01] transition-transform duration-300"
                      />
                    </Link>
                  ) : (
                    <img
                      src={finalImageSrc}
                      alt={ws.title || 'Workshop'}
                      className="w-full h-full object-cover rounded-xs"
                    />
                  )}
                </div>
              );
            })}

            {/* Desktop Attached Dark Overlay Box */}
            <div className="hidden sm:flex absolute right-[-180px] bottom-8 z-40 bg-[#0C1A22] text-white p-5 w-[210px] rounded-xs shadow-2xl flex-col justify-between border border-zinc-800/80 min-h-[175px]">
              <Reveal direction="left" amount={0.2} duration={1.4} className="mb-4">
                {currentWorkshopUrl ? (
                  <Link to={currentWorkshopUrl} className="hover:text-[#7BA641] transition-colors">
                    <h3 className="font-kanit font-bold text-lg sm:text-xl tracking-wide uppercase text-white hover:text-[#7BA641] leading-tight transition-all duration-300">
                      {currentWorkshop?.title}
                    </h3>
                  </Link>
                ) : (
                  <h3 className="font-kanit font-bold text-lg sm:text-xl tracking-wide uppercase text-white leading-tight transition-all duration-500">
                    {currentWorkshop?.title}
                  </h3>
                )}
              </Reveal>
              
              {/* Pagination Counter & Navigation Button */}
              <div className="flex items-center justify-between pt-3 border-t border-zinc-700/60 font-kanit mt-auto">
                <span className="text-base sm:text-lg font-medium tracking-widest text-zinc-200">
                  {safeIndex + 1}/{workshops.length}
                </span>
                <button
                  onClick={handleNext}
                  aria-label="Next Workshop"
                  className="text-[#ffffff] hover:text-[#7BA641] transition-all duration-300 text-xl font-bold p-1 cursor-pointer flex items-center gap-1 group hover:scale-110 active:scale-95"
                >
                  <span className="transform group-hover:translate-x-1 transition-transform">&rarr;</span>
                </button>
              </div>
            </div>

          </div>

          {/* Mobile Black Card */}
          <div className="sm:hidden w-full max-w-[400px] mt-6 z-40 bg-[#0C1A22] text-white p-4.5 rounded-xl shadow-xl flex flex-col justify-between border border-zinc-800/80">
            <Reveal direction="left" amount={0.2} duration={1.4} className="mb-3">
              {currentWorkshopUrl ? (
                <Link to={currentWorkshopUrl}>
                  <h3 className="font-kanit font-bold text-base tracking-wide uppercase text-white hover:text-[#7BA641] leading-tight">
                    {currentWorkshop?.title}
                  </h3>
                </Link>
              ) : (
                <h3 className="font-kanit font-bold text-base tracking-wide uppercase text-white leading-tight">
                  {currentWorkshop?.title}
                </h3>
              )}
            </Reveal>

            <div className="flex items-center justify-between pt-3 border-t border-zinc-700/60 font-kanit">
              <span className="text-sm font-medium tracking-widest text-zinc-200">
                {safeIndex + 1}/{workshops.length}
              </span>
              <button
                onClick={handleNext}
                aria-label="Next Workshop"
                className="text-[#ffffff] hover:text-[#7BA641] transition-all duration-300 text-lg font-bold p-1 cursor-pointer flex items-center gap-2 group active:scale-95"
              >
                <span className="text-xs uppercase font-semibold tracking-wider text-[#7BA641]">Next</span>
                <span className="transform group-hover:translate-x-1 transition-transform">&rarr;</span>
              </button>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default PrakritiUpcomingWorkshopsSection;
