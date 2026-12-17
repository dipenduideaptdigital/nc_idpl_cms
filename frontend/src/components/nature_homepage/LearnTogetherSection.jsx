import React from 'react';
import { Link } from 'react-router-dom';
import brush2Img from '../../assets/nc_logo/brush2.png';
import { resolveAssetUrl } from '../../utils/assetResolver';
import PlusIcon from '../shared/PlusIcon';

const LearnTogetherSection = ({ data }) => {
  const tagline = data?.tagline || "learn together";
  const logoImage = data?.logoImage ? resolveAssetUrl(data.logoImage) : "";
  const rightImage = data?.rightImage ? resolveAssetUrl(data.rightImage) : '';
  const mainTitle = data?.mainTitle || "LIVING";
  const italicTitle = data?.italicTitle || "art";
  const subHeadline = data?.subHeadline || "It is a long established fact that a reader will be distracted.";
  const paragraph = data?.paragraph || "It is a long established fact that a reader will be distracted.";
  const buttonText = data?.buttonText || "explore the art";
  const buttonLink = data?.buttonLink || "/explore";

  if (data?.isVisible === false) return null;

  return (
    <section className="relative w-full bg-white pt-6 pb-3 sm:pt-8 md:pb-10 lg:pt-10 lg:pb-12 px-6 sm:px-12 lg:px-24 overflow-hidden select-none">
      {/* Background Graphic */}
      <div className="absolute right-[-40px] bottom-[50px] pointer-events-none z-0 opacity-100 transform -scale-x-100">
        <img src={brush2Img} alt="" className="w-[200px] lg:w-[400px] h-auto object-contain" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-y-4 md:gap-y-6 lg:grid-cols-[minmax(0,36%)_minmax(0,1fr)] lg:gap-x-2">
        <div className="flex min-w-0 flex-col items-start space-y-6 lg:col-start-1 lg:row-start-1">
          {/* Tagline */}
          <span className="font-kanit text-[20px] sm:text-[30px] font-medium text-[#6CAB44] tracking-wide lowercase">
            {tagline}
          </span>

          {/* CMS-managed logo: intentionally rendered without a surrounding card. */}
          {logoImage && (
            <div className="-ml-6 mb-2 flex w-[270px] max-w-full items-center sm:-ml-8 sm:w-[330px] lg:-ml-10 lg:w-[380px]">
              <img
                src={logoImage}
                alt={tagline}
                className="h-auto w-full max-h-[125px] object-contain object-left sm:max-h-[150px] lg:max-h-[175px]"
              />
            </div>
          )}

        </div>

        <div className="min-w-0 space-y-6 lg:col-start-1 lg:row-start-2">
          {/* Titles */}
          <h2 className="font-reem text-5xl sm:text-6xl lg:text-[64px] font-normal tracking-wide text-[#0f2329] leading-none uppercase pt-2">
            {mainTitle} <span className="font-larken font-bold italic text-[#6CAB44] lowercase ml-1">{italicTitle}</span>
          </h2>

          {/* Subheadline */}
          <h3 className="font-kanit text-2xl sm:text-3xl lg:text-[32px] font-medium text-[#363636] leading-[1.2] max-w-md pt-2">
            {subHeadline}
          </h3>

          {/* Paragraph */}
          <p className="font-kanit text-base sm:text-lg lg:text-xl text-zinc-500 font-light leading-relaxed max-w-md">
            {paragraph}
          </p>

        </div>

        {/* Button */}
        <div className="flex w-full max-w-md justify-end pt-4 lg:col-start-1 lg:row-start-3">
          <Link to={buttonLink} className="group inline-flex items-center gap-3.5 text-[#505A5C] hover:text-[#48682E] transition-colors cursor-pointer">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#DFDFDF] group-hover:bg-[#4A712E] text-[#6CA844] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm group-hover:shadow-[0_2px_12px_rgba(72,104,46,0.35)] group-active:scale-95">
              <PlusIcon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
            </div>
            <span className="font-kanit text-[15px] sm:text-[16px] font-medium tracking-normal lowercase text-[#505A5C] group-hover:text-[#48682E] transition-colors">
              {buttonText}
            </span>
          </Link>
        </div>

        <div className="relative flex min-w-0 md:aspect-square items-center justify-center overflow-hidden bg-transparent max-md:-mx-4 sm:max-md:-mx-8 lg:col-start-2 lg:row-start-2 lg:aspect-auto lg:self-stretch lg:-translate-x-[15px]">
          {rightImage && (
            <img src={rightImage} alt="" loading="lazy" decoding="async" className="block h-auto w-full object-contain md:h-full lg:absolute lg:inset-0 lg:object-left" />
          )}
        </div>
      </div>
    </section>
  );
};

export default LearnTogetherSection;
