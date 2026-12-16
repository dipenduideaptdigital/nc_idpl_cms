import React from 'react';
import adaLogo from '../../assets/nc_logo/ada.jpg';
import person2 from '../../assets/nc_about/person2.png';
// import naturecubeLogo from '../../assets/nc_logo/WebsiteLogoWhite03.png';
import naturecubeLogo from '../../assets/nc_logo/image 14.png';
import { resolveAssetUrl } from '../../utils/assetResolver';

const AboutHistoryPanel = ({ data }) => {
  const title = data?.title || "OUR HISTORY";
  const image1 = data?.image1 ? resolveAssetUrl(data.image1) : adaLogo;
  const image2 = data?.image2 ? resolveAssetUrl(data.image2) : person2;
  const smallText = data?.smallText || "EVOLVING FROM ARTIFICIAL DECOR TO NATURAL AQUASCAPING, OUR JOURNEY WAS SHAPED BY ENCOUNTERS WITH LEGENDARY AQUARIST TAKASHI AMANO, INSPIRED BY HIS VISION, WE FOUNDED NATURECUBE IN 2010,";
  const boldText = data?.boldText || "EVOLVING FROM ARTIFICIAL DECOR TO NATURAL AQUASCAPING, OUR JOURNEY WAS SHAPED BY ENCOUNTERS";

  return (
    <div className="w-auto flex-shrink-0 h-full bg-white text-zinc-900 relative flex flex-col justify-center pt-[124px] pb-[82px] sm:pt-[134px] md:pt-20 md:pb-10 xl:pt-24 xl:pb-16 pl-5 sm:pl-8 lg:pl-12 pr-0 z-10 select-none font-kanit overflow-hidden">

      <div className="relative z-10 flex flex-row items-center my-auto font-kanit">

        {/* Column 1: Header & Left Description */}
        <div className="w-[240px] sm:w-[290px] md:w-[280px] lg:w-[310px] xl:w-[360px] flex-shrink-0 flex flex-col justify-between py-2 pr-4 sm:pr-6 lg:pr-10 font-reem font-normal">
          <div className="mb-4 sm:mb-6 md:mb-6 lg:mb-12 xl:mb-24 2xl:mb-40 pt-1 md:pt-2">
            <h2 className="font-reem font-bold text-[#1E293B] text-2xl sm:text-4xl md:text-3xl lg:text-4xl xl:text-5xl tracking-tight uppercase leading-none whitespace-nowrap">
              {title}
            </h2>
          </div>

          <div className="space-y-2.5 sm:space-y-4 pt-2 sm:pt-6 font-reem font-normal">
            <p className="font-reem font-normal text-[#8492A6] text-[10.5px] sm:text-xs leading-relaxed uppercase tracking-wider max-w-xs">
              {smallText}
            </p>

            <p className="font-reem font-normal text-[#475569] text-xs sm:text-base lg:text-lg leading-snug uppercase tracking-tight max-w-xs">
              {boldText}
            </p>
          </div>
        </div>

        {/* 3 Columns of Cards (2008, 2009, 2010) */}
        <div className="flex flex-row gap-0 overflow-hidden font-kanit mt-0 md:mt-6 xl:mt-16 2xl:mt-28">

          {/* Card Column 1: ADA Logo & 2008 Box */}
          <div className="w-[245px] sm:w-[290px] md:w-[290px] lg:w-[320px] xl:w-[380px] 2xl:w-[400px] flex-shrink-0 flex flex-col space-y-0 font-kanit">
            <div className="bg-white p-4 sm:p-6 md:p-8 h-[min(28dvh,185px)] md:h-auto md:aspect-[1.5/1] flex items-center justify-center">
              <img
                src={image1}
                alt="ADA Aqua Design Amano"
                className="max-h-16 sm:max-h-20 md:max-h-24 w-auto object-contain"
              />
            </div>

            <div className="bg-[#0c181c] text-white p-4 sm:p-6 md:p-8 h-[min(28dvh,185px)] md:h-auto md:aspect-[1.5/1] flex flex-col justify-center space-y-1 md:space-y-2 overflow-hidden">
              <span className="font-kanit font-semibold text-2xl sm:text-3xl md:text-4xl tracking-tight leading-none text-white">
                2008
              </span>
              <span className="font-kanit font-semibold text-[11px] sm:text-xs md:text-sm tracking-wider uppercase text-white leading-tight">
                ADA LAUNCHED IN KOLKATA
              </span>
              <p className="font-kanit font-normal text-[9.5px] sm:text-[10.5px] md:text-[11px] tracking-wide uppercase text-zinc-300 pt-0.5 md:pt-1 leading-snug md:leading-relaxed">
                THE PRODUCTS GET TESTED AND SOME INITIAL LEARNING IS GATHERED.
              </p>
            </div>
          </div>

          {/* Card Column 2: Takashi Amano Image & 2009 Box */}
          <div className="w-[245px] sm:w-[290px] md:w-[290px] lg:w-[320px] xl:w-[380px] 2xl:w-[400px] flex-shrink-0 flex flex-col space-y-0 font-kanit">
            <div className="bg-zinc-900 h-[min(28dvh,185px)] md:h-auto md:aspect-[1.5/1] overflow-hidden relative">
              <img
                src={image2}
                alt="Mr. Takashi Amano"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="bg-white text-zinc-900 p-4 sm:p-6 md:p-8 h-[min(28dvh,185px)] md:h-auto md:aspect-[1.5/1] flex flex-col justify-center space-y-1 md:space-y-2 overflow-hidden">
              <span className="font-kanit font-semibold text-2xl sm:text-3xl md:text-4xl tracking-tight leading-none text-zinc-900">
                2009
              </span>
              <span className="font-kanit font-semibold text-[11px] sm:text-xs md:text-sm tracking-wider uppercase text-zinc-800 leading-tight">
                MENTOR MR. GAUTAMGUPTA MEETS MR. TAKASHI AMANO
              </span>
              <p className="font-kanit font-normal text-[9.5px] sm:text-[10.5px] md:text-[11px] text-zinc-500 pt-0.5 leading-snug md:leading-relaxed uppercase">
                Mr. Gautam Gupta participates in India&apos;s first ever Nature Aquarium Seminar.
              </p>
            </div>
          </div>

          {/* Card Column 3: 2010 Box & NatureCube Logo */}
          <div className="w-[245px] sm:w-[290px] md:w-[290px] lg:w-[320px] xl:w-[380px] 2xl:w-[400px] flex-shrink-0 flex flex-col space-y-0 font-kanit">
            <div className="bg-[#0c181c] text-white p-4 sm:p-6 md:p-8 h-[min(28dvh,185px)] md:h-auto md:aspect-[1.5/1] flex flex-col justify-center space-y-1 md:space-y-2 overflow-hidden">
              <span className="font-kanit font-semibold text-2xl sm:text-3xl md:text-4xl tracking-tight leading-none text-white">
                2010
              </span>
              <span className="font-kanit font-semibold text-[11px] sm:text-xs md:text-sm tracking-wider uppercase text-white leading-tight">
                OUR JOURNEY STARTED
              </span>
            </div>

            <div className="bg-white p-4 sm:p-6 md:p-8 h-[min(28dvh,185px)] md:h-auto md:aspect-[1.5/1] flex items-center justify-center">
              <img
                src={naturecubeLogo}
                alt="NatureCube Living Art Under Water"
                className="max-h-16 sm:max-h-20 md:max-h-24 w-auto object-contain"
              />
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default AboutHistoryPanel;
