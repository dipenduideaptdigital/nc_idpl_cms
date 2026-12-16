import React from 'react';
import { useLocation } from 'react-router-dom';
import personImg from '../../assets/nc_home/person.png';
import PlusIcon from '../shared/PlusIcon';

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

const RipplesIntroSection = ({ data, showQuoteBanner }) => {
  const location = useLocation();
  const isGulmoPage = location?.pathname?.toLowerCase().includes('gulmo') || 
                      (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('gulmo'));

  const personImageSrc = data?.personImage ? getAssetUrl(data.personImage) : personImg;
  const shouldShowQuote = !isGulmoPage && showQuoteBanner !== false && data?.showQuoteBanner !== false && data?.hideQuoteBanner !== true;

  return (
    <section className="w-full bg-white select-none font-kanit pb-0 overflow-hidden">
      {/* Top Intro Section */}
      <div className={`flex flex-col justify-start max-w-7xl mx-auto py-16 md:min-h-[80vh] lg:min-h-screen lg:py-20 px-5 sm:px-8 md:px-12 lg:px-20 ${shouldShowQuote ? "max-md:pt-10 max-md:pb-8" : isGulmoPage ? "max-md:py-8" : "min-h-[80vh]"}`}>
        <div className={`grid grid-cols-1 lg:grid-cols-12 md:gap-16 items-start ${isGulmoPage ? "gap-5" : "gap-8 sm:gap-10"}`}>
          
          {/* Main Title (Left Column) */}
          <div className="lg:col-span-6 pr-0">
            <div 
              className="font-kanit lg:mt-10 text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-[80px] font-medium text-[#363636] leading-[1.1] tracking-tight whitespace-pre-line [&>p]:m-0"
              dangerouslySetInnerHTML={{ __html: data?.mainTitle || 'It is a long<br/>established<br/>fact that a<br/>reader will be<br/>distracted.' }}
            />
          </div>

          {/* Subtitle, Description & Explore Action (Right Column) */}
          <div className="lg:col-span-6 lg:col-start-8 space-y-4 sm:space-y-6 lg:pt-4">
            <div 
              className="font-kanit text-base sm:text-xl md:text-2xl lg:text-[35px] font-medium text-[#666666] leading-snug whitespace-pre-line [&>p]:m-0"
              dangerouslySetInnerHTML={{ __html: data?.subTitle || 'It is a long established fact<br/>that a reader will be<br/>distracted.' }}
            />

            <div 
              className="font-kanit text-xs sm:text-sm md:text-base lg:text-[23px] font-light text-[#777777] max-w-lg [&>p]:m-0"
              dangerouslySetInnerHTML={{ __html: data?.description || "Founded in 2014 with a vision of promoting ethical fish keeping, Ripples brings over 40 years of expertise to hobbyists in Kolkata and India. Specializing in setting up 'Nature Aquariums' and 'Biotopes' that mimic actual fish habitats, we offer international quality brands and exceptional customer service, helping you build and maintain your dream aquarium." }}
            />

            {/* Explore Button */}
            <div className="pt-4 lg:pt-6">
              <button 
                onClick={() => {
                  const event = new CustomEvent('open-consultation-modal');
                  window.dispatchEvent(event);
                }}
                className="group inline-flex items-center gap-4 lg:gap-5 cursor-pointer"
              >
                <div className="w-8 h-8 md:w-14 md:h-14 rounded-full bg-[#DFDFDF] text-[#6CA844] flex items-center justify-center transition-all duration-300 group-hover:bg-[#4A712E] group-hover:text-white group-hover:shadow-[0_4px_14px_rgba(123,166,65,0.4)] group-active:scale-95">
                  <PlusIcon className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 group-hover:rotate-90" />
                </div>
                <span className="font-kanit text-lg md:text-[20px] font-normal tracking-wide lowercase text-[#111827] group-hover:text-[#7BA641] transition-colors">
                  explore
                </span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Navy Banner: Prominent Overlapping Image & Spacious Quote */}
      {shouldShowQuote && (
        <div className="w-full bg-[#0e222b] mt-6 sm:mt-8 md:mt-24 mb-6 py-8 sm:py-10 md:mb-24 md:py-0 md:min-h-[204px] lg:min-h-[260px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-20 relative">
            <div className="grid grid-cols-12 items-center gap-6 sm:gap-10 md:flex md:gap-12">
              
              {/* Portrait with the original in-flow mobile positioning. */}
              <div className="relative z-10 col-span-5 -my-10 min-w-0 xs:-my-12 sm:-my-18 md:contents">
                <div className="w-full max-w-[200px] xs:max-w-[250px] sm:max-w-[340px] md:absolute md:left-12 md:top-1/2 md:-translate-y-1/2 md:max-w-[300px] lg:left-20 lg:max-w-[400px] xl:max-w-[480px] overflow-hidden shadow-[0_15px_35px_rgba(0,0,0,0.4)] rounded-xs border border-white/15">
                  <img
                    src={personImageSrc}
                    alt={data?.authorName || "Takashi Amano"}
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </div>

              {/* Quote & Author Signature (Right Side - Elegant Typography) */}
              <div className="col-span-7 min-w-0 space-y-2 py-2 pl-1 text-left text-white xs:space-y-3 sm:space-y-4 sm:py-6 sm:pl-4 md:w-full md:min-h-[204px] md:py-10 md:pl-[336px] lg:min-h-[260px] lg:pl-[440px] xl:pl-[36rem] flex flex-col justify-center">
                <blockquote 
                  className="font-kanit text-sm xs:text-base sm:text-2xl md:text-2xl lg:text-[30px] xl:text-[34px] font-normal leading-snug sm:leading-tight md:font-light tracking-wide whitespace-pre-line [&>p]:m-0"
                  dangerouslySetInnerHTML={{ __html: data?.quote || '“To know Mother Nature is to love her smallest creations.”' }}
                />
                <div 
                  className="font-kanit text-xs xs:text-sm sm:text-xl md:text-xl lg:text-2xl font-normal italic tracking-wide text-[#8CB84D] sm:text-zinc-200 whitespace-pre-line pt-1 [&>p]:m-0"
                  dangerouslySetInnerHTML={{ __html: data?.authorName || '–Takashi Amano' }}
                />
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default RipplesIntroSection;
