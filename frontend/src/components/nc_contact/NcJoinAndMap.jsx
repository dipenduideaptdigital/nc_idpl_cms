import React from 'react';
import DOMPurify from 'dompurify';
import teamBanner from '../../assets/nc_contact/team_banner.png';
import { resolveAssetUrl } from '../../utils/assetResolver';

const NcJoinAndMap = ({ data }) => {
  const teamImg = data?.teamBannerImage ? resolveAssetUrl(data.teamBannerImage) : teamBanner;

  const defaultMapEmbed = `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117996.95037632997!2d88.26363953503943!3d22.455246413280048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0277f3e8c07659%3A0x6b4458fcc3df8131!2sDhakuria%2C%20Kolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;

  const extractMapSrc = (html) => {
    const fragment = DOMPurify.sanitize(
      typeof html === 'string' ? html : '',
      {
        ALLOWED_TAGS: ['iframe'],
        ALLOWED_ATTR: ['src'],
        RETURN_DOM_FRAGMENT: true,
      }
    );
    const src = fragment.querySelector('iframe')?.getAttribute('src');
    if (!src) return null;
    try {
      const url = new URL(src);
      if (url.origin === 'https://www.google.com' &&
          url.pathname === '/maps/embed') return url.href;
    } catch {}
    return null;
  };
  const mapSrc = extractMapSrc(data?.mapEmbedCode) ||
    extractMapSrc(defaultMapEmbed);

  return (
    <div className="w-full font-kanit select-none">
      
      <section className="relative w-full py-10 sm:py-14 md:py-24 min-h-[280px] sm:min-h-[340px] md:min-h-[480px] flex items-center overflow-hidden">
        
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700"
          style={{ backgroundImage: `url(${teamImg})` }}
        >
          <div className="absolute inset-0 bg-black/25 sm:bg-black/20" />
        </div>

        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10 w-full text-white">
          <div className="max-w-xl">
            
            <h2 className="font-reem font-bold text-3xl xs:text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.15] mb-3.5 sm:mb-5 drop-shadow-lg">
              Join Our Team
            </h2>

            <p className="font-kanit font-normal text-sm sm:text-base md:text-lg text-zinc-100/95 leading-relaxed mb-6 sm:mb-8 max-w-lg">
              We work alongside our clients as one team with a shared ambition to achieve extraordinary results, outperform the competition and redefine industries.
            </p>

            <div>
              <a
                href="/career"
                className="inline-flex items-center justify-center bg-[#7BA641] hover:bg-[#6b9535] active:scale-95 text-white font-medium text-xs sm:text-sm tracking-widest uppercase px-8 py-3.5 sm:px-9 sm:py-4 rounded-full sm:rounded-sm transition-all duration-300 shadow-[0_4px_20px_rgba(123,166,65,0.4)] cursor-pointer"
              >
                JOIN NOW
              </a>
            </div>

          </div>
        </div>
      </section>

      <section className="w-full h-[clamp(260px,70vw,420px)] md:h-[520px] relative overflow-hidden bg-zinc-100">
        {mapSrc && (
          <iframe
            title="NatureCube location"
            src={mapSrc}
            className="block h-full w-full min-w-0 border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer"
          />
        )}
      </section>


    </div>
  );
};

export default NcJoinAndMap;