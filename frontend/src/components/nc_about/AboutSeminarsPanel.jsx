import React from 'react';
import tank2Img from '../../assets/nc_about/tank2.png';
import tank3Img from '../../assets/nc_about/tank3.png';
import { resolveAssetUrl } from '../../utils/assetResolver';

const AboutSeminarsPanel = ({ data }) => {
  const year2011Title = data?.year2011Title || "2011";
  const seminarHeading = data?.seminarHeading || "FIRST NATURE AQUARIUM SEMINAR ORGANIZED";
  const seminarText = data?.seminarText || "The Seminar offers lots to both retailers as well as hobbyists. It becomes instrumental in generating interest in planted aquarium as a hobby, as well as a new business line.";

  const year2014Title = data?.year2014Title || "2014";
  const cuttakHeading = data?.cuttakHeading || "FIRST PUBLIC AQUARIUM SETUP IN CUTTAK";
  const cuttakText = data?.cuttakText || "Nature Cube plays an active role in setting up a state-of-the-art public aquarium in Cuttak, Odisha, with the key exhibits being an eight feet Nature Aquarium.";

  return (
    <div className="w-auto flex-shrink-0 h-full bg-white text-zinc-900 relative flex flex-col justify-center pt-[124px] pb-[82px] sm:pt-[134px] md:pt-20 md:pb-10 xl:pt-24 xl:pb-16 px-0 z-10 select-none font-kanit overflow-hidden">
      <div className="relative z-10 flex flex-row items-center my-auto font-kanit mt-0 md:mt-6 xl:mt-16 2xl:mt-28">
        
        {/* Card Column 4: 2011 Text (top) & Tank 2 Image (bottom) */}
        <div className="w-[245px] sm:w-[290px] md:w-[290px] lg:w-[320px] xl:w-[380px] 2xl:w-[400px] flex-shrink-0 flex flex-col space-y-0 font-kanit">
          <div className="bg-white p-4 sm:p-6 md:p-8 h-[min(28dvh,185px)] md:h-auto md:aspect-[1.5/1] flex flex-col justify-center space-y-1 md:space-y-2 overflow-hidden">
            <span className="font-kanit font-semibold text-2xl sm:text-3xl md:text-4xl tracking-tight leading-none text-[#1E293B]">
              {year2011Title}
            </span>
            <span className="font-kanit font-semibold text-[11px] sm:text-xs md:text-sm tracking-wider uppercase text-[#1E293B] leading-tight">
              {seminarHeading}
            </span>
            <p className="font-kanit font-normal text-[9.5px] sm:text-[10.5px] md:text-[11px] text-zinc-500 pt-0.5 leading-snug md:leading-relaxed uppercase">
              {seminarText}
            </p>
          </div>

          <div className="bg-zinc-900 h-[min(28dvh,185px)] md:h-auto md:aspect-[1.5/1] overflow-hidden relative">
            <img
              src={data?.image1 ? resolveAssetUrl(data.image1) : tank2Img}
              alt="First Nature Aquarium Seminar 2011"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Card Column 5: 2014 Text (top) & Tank 3 Image (bottom) */}
        <div className="w-[245px] sm:w-[290px] md:w-[290px] lg:w-[320px] xl:w-[380px] 2xl:w-[400px] flex-shrink-0 flex flex-col space-y-0 font-kanit">
          <div className="bg-white p-4 sm:p-6 md:p-8 h-[min(28dvh,185px)] md:h-auto md:aspect-[1.5/1] flex flex-col justify-center space-y-1 md:space-y-2 overflow-hidden">
            <span className="font-kanit font-semibold text-2xl sm:text-3xl md:text-4xl tracking-tight leading-none text-[#1E293B]">
              {year2014Title}
            </span>
            <span className="font-kanit font-semibold text-[11px] sm:text-xs md:text-sm tracking-wider uppercase text-[#1E293B] leading-tight">
              {cuttakHeading}
            </span>
            <p className="font-kanit font-normal text-[9.5px] sm:text-[10.5px] md:text-[11px] text-zinc-500 pt-0.5 leading-snug md:leading-relaxed uppercase">
              {cuttakText}
            </p>
          </div>

          <div className="bg-zinc-900 h-[min(28dvh,185px)] md:h-auto md:aspect-[1.5/1] overflow-hidden relative">
            <img
              src={data?.image2 ? resolveAssetUrl(data.image2) : tank3Img}
              alt="First Public Aquarium Setup Cuttak 2014"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutSeminarsPanel;