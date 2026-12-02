import fallbackBannerImage from '../../assets/nc_home/aqua2.png';
import { resolveAssetUrl } from '../../utils/assetResolver';

const LegalPageBanner = ({ title, image }) => {
  const bannerImage = image ? resolveAssetUrl(image) : fallbackBannerImage;

  return (
    <section
      aria-labelledby="legal-page-title"
      className="relative -mt-24 flex h-[320px] w-full items-center justify-center overflow-hidden bg-black px-6 pt-8 font-kanit text-white xs:pt-12 sm:h-[380px] sm:px-12 sm:pt-16 md:h-[420px] lg:px-20"
    >
    <img
      src={bannerImage}
      alt=""
      aria-hidden="true"
      className="absolute inset-0 h-full w-full scale-105 object-cover object-center brightness-90 contrast-105"
    />
    <div className="absolute inset-0 bg-black/40" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
    <div className="relative z-10 mx-auto w-full max-w-[1200px] text-center">
      <h1 id="legal-page-title" className="font-larken-medium text-3xl font-normal tracking-wide drop-shadow-md xs:text-4xl sm:text-5xl md:text-6xl">
        {title || 'Legal Information'}
      </h1>
    </div>
  </section>
  );
};

export default LegalPageBanner;
