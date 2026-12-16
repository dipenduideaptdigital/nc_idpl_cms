import React from 'react';
import team1Img from '../../assets/nc_about/team1.png';
import singleBush from '../../assets/nc_logo/bush3.png';
import { resolveAssetUrl } from '../../utils/assetResolver';

const AboutTeamPanel = ({ data }) => {
  const title = data?.title || "OUR TEAM";
  const statement = data?.statement || "EVOLVING FROM ARTIFICIAL DECOR TO NATURAL AQUASCAPING, OUR JOURNEY WAS SHAPED BY ENCOUNTERS WITH LEGENDARY AQUARIST TAKASHI AMANO.";
  const name = data?.name || "GAUTAM GUPTA";
  const role = data?.role || "MENTOR";

  const description = data?.description || "<p>Gautam Gupta is a committed Nature Advocate, environmental steward, and lifelong aquascaping enthusiast, whose deep-rooted passion for ecological harmony continues to shape the vision and direction of Nature Cube.</p><p>As a core mentor to NatureCube, his guidance and vision play a pivotal role in driving the organisation's mission to introduce living, regenerative ecosystems into modern urban environments through Nature Aquariums, Terrariums, and Indoor Gardens.</p><p>Leveraging his expertise in aquatic ecology, ecosystem design, and sustainable habitat creation, he has been instrumental in establishing Kolkata's first Natural Aquarium gallery and in forging collaborations with global leaders such as Aqua Design Amano (Japan) and 2Hr Aquarist (Singapore).</p><p>Through outreach programs, workshops, his YouTube channel, he has built a vibrant community of students, hobbyists, and environmentally conscious individuals, inspiring them to appreciate, recreate, and responsibly care for natural ecosystems across diverse environments.</p><p>With 28+ years of corporate experience in IT consulting, he add immense values in terms of business, leadership and strategy.</p>";

  return (
    <div className="w-auto min-w-[100vw] lg:min-w-[100vw] xl:min-w-[85vw] 2xl:min-w-[75vw] h-full bg-white text-zinc-900 flex-shrink-0 relative flex flex-col justify-center pt-[124px] pb-[82px] sm:pt-[134px] md:pt-24 md:pb-16 pl-5 sm:pl-10 lg:pl-16 pr-6 sm:pr-8 lg:pr-10 xl:pr-6 2xl:pr-0 z-10 select-none font-kanit overflow-hidden">

      {/* Background Single Bush Decor (Bottom Left) */}
      <div className="absolute bottom-[-100px] -left-[110px] pointer-events-none opacity-30 lg:opacity-100 z-0">
        <img
          src={singleBush}
          alt="Bush Decoration"
          className="w-72 sm:w-96 md:w-[380px] h-auto object-contain rotate-[-160deg]"
        />
      </div>

      {/* Main Content Container: Horizontal columns on mobile/tablet, 12-col grid on lg+ */}
      <div className="max-w-7xl mx-auto w-auto lg:w-full flex flex-row items-center gap-6 sm:gap-8 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-start relative z-10 my-auto pt-0 lg:pt-10">

        {/* Left Column: OUR TEAM Title & Bold Statement (Reem Kufi Ink) */}
        <div className="w-[68vw] max-w-[260px] lg:w-auto lg:max-w-none lg:col-span-4 flex-shrink-0 space-y-3 sm:space-y-6 flex flex-col justify-between font-reem">
          <h2 className="font-reem font-bold mb-2 lg:mb-8 text-2xl sm:text-4xl lg:text-3xl xl:text-[44px] text-[#1E293B] tracking-tight uppercase leading-none whitespace-nowrap">
            {title}
          </h2>
          <p className="font-kanit font-normal text-xs sm:text-base lg:text-lg text-[#475569] leading-snug uppercase tracking-tight max-w-sm">
            {statement}
          </p>
        </div>

        {/* Center Column: Portrait Photo with Overlapping Name Badge */}
        <div className="flex-shrink-0 lg:col-span-4 relative flex justify-center">
          <div className="relative h-[min(52dvh,310px)] sm:h-[min(54dvh,360px)] lg:h-auto lg:w-full lg:max-w-md aspect-[0.75/1] overflow-visible shadow-lg">
            <img
              src={data?.image ? resolveAssetUrl(data.image) : team1Img}
              alt="Gautam Gupta - Mentor"
              className="w-full h-full object-cover object-top"
            />
            {/* White Badge: inside bottom-left on mobile/tablet, overhanging on lg+ */}
            <div className="absolute left-2.5 bottom-2.5 sm:left-3 sm:bottom-3 lg:-left-10 xl:-left-20 2xl:-left-30 lg:bottom-6 bg-white px-4 py-2 sm:px-6 sm:py-3 shadow-xl z-20 flex flex-col items-end border border-zinc-100">
              <span className="block font-reem font-bold text-sm sm:text-xl lg:text-[22px] text-[#7BA641] tracking-wide uppercase leading-none">
                {name}
              </span>
              <span className="block font-kanit font-normal text-[10px] sm:text-[13px] text-zinc-500 tracking-widest uppercase mt-1 text-right">
                {role}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Narrative Body Paragraphs (2-col on mobile/tablet so it fits cleanly without vertical scroll) */}
        <div
          className="w-[480px] sm:w-[540px] lg:w-auto flex-shrink-0 columns-2 lg:columns-1 gap-5 lg:gap-0 lg:col-span-4 lg:flex lg:flex-col font-kanit font-normal text-[11px] sm:text-xs lg:text-xs xl:text-[13px] text-zinc-500 leading-[1.45] lg:leading-relaxed lg:max-w-lg lg:space-y-3 [&>p]:mb-2.5 lg:[&>p]:mb-3 [overflow-wrap:anywhere]"
          dangerouslySetInnerHTML={{ __html: description }}
        />

      </div>

    </div>
  );
};

export default AboutTeamPanel;