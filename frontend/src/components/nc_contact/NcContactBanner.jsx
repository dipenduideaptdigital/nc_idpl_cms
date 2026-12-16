import React from 'react';
import heroBg from '../../assets/nc_home/aqua2.png';
import { resolveAssetUrl } from '../../utils/assetResolver';

const NcContactBanner = ({ data }) => {
  const bgImg = data?.bannerImage ? resolveAssetUrl(data.bannerImage) : heroBg;
  const title = data?.bannerTitle || 'Contact Us';

  return (
    <div className="-mt-24 w-full min-h-[320px] sm:min-h-[380px] md:h-[420px] flex items-center justify-center font-kanit relative overflow-hidden bg-black text-white">
      <img
        src={bgImg}
        alt="NatureCube Banner"
        className="absolute inset-0 w-full h-full object-cover object-center filter brightness-90 contrast-105 scale-105"
      />

      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

      <div className="relative z-10 w-full max-w-5xl text-center px-5 pb-8 pt-16 sm:px-6 sm:pt-20 md:pb-0 md:pt-16">
        <h1 
          className="font-larken-medium font-normal text-3xl xs:text-4xl sm:text-5xl md:text-6xl text-white tracking-wide drop-shadow-md [overflow-wrap:anywhere]"
          style={{ fontFamily: "'Larken-Medium', 'Larken', 'Cormorant Garamond', serif", fontWeight: 400 }}
        >
          {title}
        </h1>
      </div>
    </div>
  );
};

export default NcContactBanner;