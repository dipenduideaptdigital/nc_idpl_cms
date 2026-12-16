import React from 'react';
import team2Img from '../../assets/nc_about/team2.png';
import team3Img from '../../assets/nc_about/team3.png';
import team4Img from '../../assets/nc_about/team4.png';
import team5Img from '../../assets/nc_about/team5.png';
import topLeaf from '../../assets/nc_logo/bush3.png';
import { resolveAssetUrl } from '../../utils/assetResolver';

const AboutTeamMembersPanel = ({ data }) => {
  const leader1Name = data?.leader1Name || "COL. BASUDEV MITRA";
  const leader1Bio = data?.leader1Bio || "Colonel Basudev Mitra retired from the army in 2008 after 23 years with the Gurkha Rifles and then worked with Aditya Birla Group for 12 years overseeing mine security and corporate liaison. Now superannuated, he pursues his passion for gardening, particularly bonsais, and enjoys road travel.";

  const leader2Name = data?.leader2Name || "PARTHA CHAKRABORTY";
  const leader2Bio = data?.leader2Bio || "Partha, a management graduate with expertise in Telecom Infrastructure and Value Retail, has spent 15 years mastering aquascaping. An internationally awarded nature-style aquarium artist, he leads our venture with creative vision, ecological expertise, and bespoke sustainable designs.";

  const leader3Name = data?.leader3Name || "SANJOY DUTTA";
  const leader3Bio = data?.leader3Bio || "Colonel Basudev Mitra served 23 years with the Gurkha Rifles before retiring in 2008, followed by 12 years with the Aditya Birla Group in mine security and corporate liaison. He now heads the finance team at Naturecube while pursuing his passion for bonsai gardening and road travel.";

  return (
    <div className="w-auto flex-shrink-0 h-full bg-white text-zinc-900 relative flex flex-col justify-center pt-[124px] pb-[82px] sm:pt-[134px] md:pt-20 md:pb-10 xl:pt-24 xl:pb-16 px-4 sm:px-6 md:px-0 z-10 select-none font-kanit overflow-hidden">

      {/* Top-Right Decorative Leaf */}
      <div className="absolute top-[-150px] right-[-100px] pointer-events-none opacity-35 md:opacity-100 z-0">
        <img
          src={topLeaf}
          alt="Leaf Decoration"
          className="w-72 sm:w-96 md:w-[360px] rotate-90 h-auto object-contain"
        />
      </div>

      {/* Main Content Container starting at mt-28 on desktop to match card grid */}
      <div className="relative z-10 flex flex-row items-center my-auto font-kanit mt-0 md:mt-6 xl:mt-16 2xl:mt-28 pl-2 sm:pl-4 md:pl-6 lg:pl-2 pr-6 md:pr-12 lg:pr-16 gap-6 md:gap-8 lg:gap-12">

        {/* Left Section: 3 Core Team Leaders (Horizontal cards on mobile, stacked rows on desktop) */}
        <div className="w-auto md:w-[460px] lg:w-[500px] xl:w-[580px] 2xl:w-[600px] flex-shrink-0 flex flex-row md:flex-col gap-5 md:gap-0 md:space-y-3">

          {/* Member 1: Col. Basudev Mitra */}
          <div className="w-[66vw] max-w-[245px] md:w-auto md:max-w-none flex-shrink-0 flex flex-col md:flex-row items-start gap-2.5 md:gap-0 md:space-x-6">
            <img
              src={data?.image1 ? resolveAssetUrl(data.image1) : team2Img}
              alt="Col. Basudev Mitra"
              className="w-20 h-20 sm:w-24 sm:h-24 md:w-24 md:h-24 lg:w-28 lg:h-28 xl:w-36 xl:h-36 2xl:w-44 2xl:h-44 aspect-square object-cover flex-shrink-0 shadow-sm border border-zinc-100"
            />
            <div className="min-w-0 md:max-w-[390px] md:-translate-y-1 xl:-translate-y-3">
              <h3 className="font-kanit font-semibold text-sm sm:text-base md:text-lg lg:text-xl text-[#7BA641] tracking-wide uppercase mb-1 sm:mb-2">
                {leader1Name}
              </h3>
              <p className="text-zinc-600 text-[11px] sm:text-xs md:text-[13px] leading-snug md:leading-relaxed font-normal whitespace-pre-wrap [overflow-wrap:anywhere]">
                {leader1Bio}
              </p>
            </div>
          </div>

          {/* Member 2: Partha Chakraborty */}
          <div className="w-[66vw] max-w-[245px] md:w-auto md:max-w-none flex-shrink-0 flex flex-col md:flex-row items-start gap-2.5 md:gap-0 md:space-x-6">
            <img
              src={data?.image2 ? resolveAssetUrl(data.image2) : team3Img}
              alt="Partha Chakraborty"
              className="w-20 h-20 sm:w-24 sm:h-24 md:w-24 md:h-24 lg:w-28 lg:h-28 xl:w-36 xl:h-36 2xl:w-44 2xl:h-44 aspect-square object-cover flex-shrink-0 shadow-sm border border-zinc-100"
            />
            <div className="min-w-0 md:max-w-[390px] md:-translate-y-1 xl:-translate-y-3">
              <h3 className="font-kanit font-semibold text-sm sm:text-base md:text-lg lg:text-xl text-[#7BA641] tracking-wide uppercase mb-1 sm:mb-2">
                {leader2Name}
              </h3>
              <p className="text-zinc-600 text-[11px] sm:text-xs md:text-[13px] leading-snug md:leading-relaxed font-normal whitespace-pre-wrap [overflow-wrap:anywhere]">
                {leader2Bio}
              </p>
            </div>
          </div>

          {/* Member 3: Sanjoy Dutta */}
          <div className="w-[66vw] max-w-[245px] md:w-auto md:max-w-none flex-shrink-0 flex flex-col md:flex-row items-start gap-2.5 md:gap-0 md:space-x-6">
            <img
              src={data?.image3 ? resolveAssetUrl(data.image3) : team4Img}
              alt="Sanjoy Dutta"
              className="w-20 h-20 sm:w-24 sm:h-24 md:w-24 md:h-24 lg:w-28 lg:h-28 xl:w-36 xl:h-36 2xl:w-44 2xl:h-44 aspect-square object-cover flex-shrink-0 shadow-sm border border-zinc-100"
            />
            <div className="min-w-0 md:max-w-[390px] md:-translate-y-1 xl:-translate-y-3">
              <h3 className="font-kanit font-semibold text-sm sm:text-base md:text-lg lg:text-xl text-[#7BA641] tracking-wide uppercase mb-1 sm:mb-2">
                {leader3Name}
              </h3>
              <p className="text-zinc-600 text-[11px] sm:text-xs md:text-[13px] leading-snug md:leading-relaxed font-normal whitespace-pre-wrap [overflow-wrap:anywhere]">
                {leader3Bio}
              </p>
            </div>
          </div>

        </div>

        {/* Right Section: Wide Cut-Out Team Group Photo */}
        <div className="w-[82vw] max-w-[360px] sm:w-[480px] sm:max-w-none md:w-[480px] lg:w-[600px] xl:w-[820px] 2xl:w-[980px] flex-shrink-0 relative flex items-end justify-start h-full pb-0 ml-0 md:-ml-8 lg:-ml-12 xl:-ml-24 overflow-visible mr-6 md:mr-24 lg:mr-36 xl:mr-60">
          <img
            src={data?.groupImage ? resolveAssetUrl(data.groupImage) : team5Img}
            alt="NatureCube Team Group"
            className="w-full h-auto max-h-[54dvh] md:max-h-[100vh] object-contain object-bottom drop-shadow-xl scale-100 md:scale-105 lg:scale-110 xl:scale-125 2xl:scale-138 md:origin-bottom-left"
          />
        </div>

      </div>

    </div>
  );
};

export default AboutTeamMembersPanel;
