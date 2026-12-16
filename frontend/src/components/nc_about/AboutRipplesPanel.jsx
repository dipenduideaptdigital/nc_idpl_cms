import React from 'react';
import booksImg from '../../assets/nc_about/books.png';
import ripplesLogo from '../../assets/nc_logo/ripples.png';
import { resolveAssetUrl } from '../../utils/assetResolver';

const AboutRipplesPanel = ({ data }) => {
  const year2015Title = data?.year2015Title || "2015";
  const shopHeading = data?.shopHeading || "RIPPLES STARTS SHOP";
  const shopText = data?.shopText || "RIPPLES, THE RETAIL STORE CUM GALLERY OF NATURE CUBE GETS INAUGURATED. IT GENERATES FURTHER INTERESTS OF NATURE AQUARIUM AMONG SEVERAL AQUARIUM HOBBYISTS.";

  const year2016Title = data?.year2016Title || "2016";
  const journalHeading = data?.journalHeading || "RIPPLES FEATURED IN THE ADA AQUA JOURNAL";

  return (
    <div className="w-auto flex-shrink-0 h-full bg-white text-zinc-900 relative flex flex-col justify-center pt-[124px] pb-[82px] sm:pt-[134px] md:pt-20 md:pb-10 xl:pt-24 xl:pb-16 px-0 z-10 select-none font-kanit overflow-hidden">
      <div className="relative z-10 flex flex-row items-center my-auto font-kanit mt-0 md:mt-6 xl:mt-16 2xl:mt-28">

        {/* Card Column 6: 2015 Text (top) & Ripples Logo (bottom) */}
        <div className="w-[245px] sm:w-[290px] md:w-[290px] lg:w-[320px] xl:w-[380px] 2xl:w-[400px] flex-shrink-0 flex flex-col space-y-0 font-kanit">
          <div className="bg-[#0c181c] text-white p-4 sm:p-6 md:p-8 h-[min(28dvh,185px)] md:h-auto md:aspect-[1.5/1] flex flex-col justify-center space-y-1 md:space-y-2 overflow-hidden">
            <span className="font-kanit font-semibold text-2xl sm:text-3xl md:text-4xl tracking-tight leading-none text-white">
              {year2015Title}
            </span>
            <span className="font-kanit font-semibold text-[11px] sm:text-xs md:text-sm tracking-wider uppercase text-white leading-tight">
              {shopHeading}
            </span>
            <p className="font-kanit font-normal text-[9.5px] sm:text-[10.5px] md:text-[11px] tracking-wide uppercase text-zinc-300 pt-0.5 md:pt-1 leading-snug md:leading-relaxed">
              {shopText}
            </p>
          </div>

          <div className="bg-white p-4 sm:p-6 md:p-8 h-[min(28dvh,185px)] md:h-auto md:aspect-[1.5/1] flex items-center justify-center">
            <img
              src={data?.image2 ? resolveAssetUrl(data.image2) : ripplesLogo}
              alt="Ripples Aquatic Studio Logo"
              className="max-h-16 sm:max-h-20 md:max-h-24 w-auto object-contain"
            />
          </div>
        </div>

        {/* Card Column 7: ADA Aqua Journal Image (top) & 2016 Text (bottom) */}
        <div className="w-[245px] sm:w-[290px] md:w-[290px] lg:w-[320px] xl:w-[380px] 2xl:w-[400px] flex-shrink-0 flex flex-col space-y-0 font-kanit">
          <div className="bg-zinc-900 h-[min(28dvh,185px)] md:h-auto md:aspect-[1.5/1] overflow-hidden relative">
            <img
              src={data?.image1 ? resolveAssetUrl(data.image1) : booksImg}
              alt="ADA Aqua Journal Books"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="bg-[#0c181c] text-white p-4 sm:p-6 md:p-8 h-[min(28dvh,185px)] md:h-auto md:aspect-[1.5/1] flex flex-col justify-center space-y-1 md:space-y-2 overflow-hidden">
            <span className="font-kanit font-semibold text-2xl sm:text-3xl md:text-4xl tracking-tight leading-none text-white">
              {year2016Title}
            </span>
            <span className="font-kanit font-semibold text-[11px] sm:text-xs md:text-sm tracking-wider uppercase text-white leading-tight">
              {journalHeading}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutRipplesPanel;