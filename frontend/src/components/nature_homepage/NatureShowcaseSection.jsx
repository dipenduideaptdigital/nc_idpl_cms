import React, { useRef } from 'react';
import DOMPurify from 'dompurify';
import { Link } from 'react-router-dom';
import Reveal from '../../animations/Reveal';
import ImageCarousel from '../../animations/ImageCarousel';
import SwimmingFish from '../../animations/SwimmingFish';
import brush1Img from '../../assets/nc_logo/brush1.png';

// Fallback Default Images
import defaultLogoImg from '../../assets/nc_logo/WebsiteLogoWhite03.png';
import defaultRipplesLogo from '../../assets/nc_logo/ripples.png';
import defaultGulmoLogo from '../../assets/nc_logo/gulmo.png';
import defaultGallery1 from '../../assets/nc_home/gallery1.png';
import defaultGallery2 from '../../assets/nc_home/gallery2.png';
import defaultGallery3 from '../../assets/nc_home/gallery3.png';
import defaultFishImg from '../../assets/nc_home/fish.png';
import defaultPlantBoxImg from '../../assets/nc_home/plant_box.png';

// Helper to resolve the correct image URL from your backend
const getAssetUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http') || path.startsWith('data:')) return path;
  const baseUrl = import.meta.env.VITE_API_URL
    ? import.meta.env.VITE_API_URL.replace('/api/v1', '')
    : 'http://localhost:5000';
  return `${baseUrl}${path}`;
};

const NatureShowcaseSection = ({ data }) => {
  // Each showcase row owns its trigger so the following row never starts just
  // because the previous one has entered the viewport.
  const ripplesTriggerRef = useRef(null);
  const gulmoharTriggerRef = useRef(null);

  // --- ROW 1 DATA ---
  const row1Logo = data?.row1Logo ? getAssetUrl(data.row1Logo) : defaultLogoImg;
  const row1Desc = data?.row1Desc || "NatureCube brings the beauty and tranquility of nature right into your living spaces. We offer a curated selection of products and services designed to create serene and vibrant natural environments within your home.";
  const gal1 = data?.galleryImages?.[0] ? getAssetUrl(data.galleryImages[0]) : defaultGallery1;
  const gal2 = data?.galleryImages?.[1] ? getAssetUrl(data.galleryImages[1]) : defaultGallery2;
  const gal3 = data?.galleryImages?.[2] ? getAssetUrl(data.galleryImages[2]) : defaultGallery3;

  // --- ROW 2 DATA ---
  const row2Logo = data?.row2Logo ? getAssetUrl(data.row2Logo) : defaultRipplesLogo;
  const row2Desc = data?.row2Desc || 'A <b>"Nature Aquarium"</b> To A Low Maintenance <b>"Biotope"</b>, We Have Everything Your Need To Enhance Your Space And Bring A Touch Of Nature To Your Life.';
  const row2BtnText = data?.row2BtnText || "explore";
  const row2FloatingImg = data?.row2FloatingImg ? getAssetUrl(data.row2FloatingImg) : defaultFishImg;

  // --- ROW 3 DATA ---
  const row3Logo = data?.row3Logo ? getAssetUrl(data.row3Logo) : defaultGulmoLogo;
  const row3Desc = data?.row3Desc || 'Their Impact Is Crucial. We <b>Offer State-Of-The-Art Semi-Aquatic And Terrestrial Terrarium Technologies</b> To Bring A Miniature Rainforest Into Your Living Room.';
  const row3BtnText = data?.row3BtnText || "explore";
  const row3FloatingImg = data?.row3FloatingImg ? getAssetUrl(data.row3FloatingImg) : defaultPlantBoxImg;
  if (data?.isVisible === false) return null;
  return (
    <section className="relative w-full bg-[#fcfdfc] py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-20 overflow-hidden select-none">

      {/* Background Soft Paint Splash */}
      <div className="absolute -top-10 sm:-top-16 lg:-top-50 -left-10 sm:-left-16 lg:-left-75 w-[320px] sm:w-[480px] lg:w-[580px] h-auto pointer-events-none z-0 opacity-100">
        <img src={brush1Img} alt="" className="w-full h-auto object-contain object-left-top" />
      </div>

      <div className="w-full relative z-10">

        {/* Row 1: NatureCube Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-6 md:space-y-8 pr-0 lg:pr-6 lg:text-left">
            <Reveal direction="right" className="w-[180px] sm:w-[240px] lg:w-[300px] mx-auto lg:mx-0 pt-2">
              <img src={row1Logo} alt="NatureCube Logo" className="w-full h-auto object-contain brightness-0" />
            </Reveal>
            <Reveal
              delay={0.1}
              className="font-kanit text-base sm:text-lg lg:text-[25px] font-light text-[#676767] leading-relaxed lg:leading-[37px] tracking-[0%] max-w-md lg:max-w-[420px] mx-auto lg:mx-0 lg:pl-11"
              contentClassName="[&>p]:m-0"
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(row1Desc) }}
            />
          </div>

          <Reveal
            direction="left"
            className="lg:col-span-8 min-w-0 -mx-4 sm:mx-0 lg:-mr-20"
          >
            <ImageCarousel images={[gal1, gal2, gal3]} />
          </Reveal>
        </div>

        {/* Row 2: Ripples Aquatic Studio */}
        <div ref={ripplesTriggerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center relative mt-12 lg:mt-16">
          <div className="lg:col-span-5 flex justify-center items-center">
            <Reveal direction="right" subtle clip={false} triggerRef={ripplesTriggerRef} amount={0.3} duration={1.25} className="w-[190px] sm:w-[230px] lg:w-[300px]">
              <img src={row2Logo} alt="Ripples Logo" className="w-full h-auto object-contain" />
            </Reveal>
          </div>

          <Reveal direction="left" subtle clip={false} triggerRef={ripplesTriggerRef} amount={0.3} delay={0.2} duration={1.25} className="lg:col-span-4 ml-0 lg:ml-12 text-center lg:text-left" contentClassName="space-y-4">
            <p
              className="font-kanit text-base sm:text-lg lg:text-[22px] text-[#676767] leading-relaxed lg:leading-[37px] tracking-[0%] font-light max-w-md lg:max-w-[450px] mx-auto lg:mx-0 [&>b]:font-medium [&>b]:text-[#676767] [&>strong]:font-bold [&>strong]:text-[#676767]"
              dangerouslySetInnerHTML={{ __html: row2Desc }}
            />

            <div className="flex justify-center pt-2">
              <Link to="/ripples" className="group inline-flex items-center gap-3.5 text-[#505A5C] hover:text-[#48682E] transition-colors cursor-pointer">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#EBF3DF] group-hover:bg-[#4A712E] text-[#6CA844] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm group-hover:shadow-[0_2px_12px_rgba(72,104,46,0.35)] group-active:scale-95">
                  <svg
                    className="w-6 h-6 transition-transform duration-300 group-hover:rotate-90"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </div>
                <span className="font-kanit text-[14.5px] sm:text-[15.5px] font-medium tracking-normal lowercase text-[#505A5C] group-hover:text-[#48682E] transition-colors">
                  {row2BtnText}
                </span>
              </Link>
            </div>
          </Reveal>

          <Reveal
            direction="left"
            subtle
            clip={false}
            triggerRef={ripplesTriggerRef}
            amount={0.3}
            delay={0.38}
            duration={1.25}
            className="hidden lg:block lg:col-span-3"
            contentClassName="relative flex min-h-[180px] items-center justify-end lg:-translate-y-10"
          >
            <SwimmingFish depth="background" className="absolute top-[-60px] right-[-20px] w-[220px] pointer-events-none opacity-30 filter blur-[2px] transform -translate-x-7 -scale-x-100">
              <img src={row2FloatingImg} alt="" className="w-full h-auto object-contain" />
            </SwimmingFish>
            <SwimmingFish className="relative z-10 w-[380px] pointer-events-none transform -translate-x-6 -scale-x-100">
              <img src={row2FloatingImg} alt="Floating Fish" className="w-full h-auto object-contain filter drop-shadow-lg" />
            </SwimmingFish>
          </Reveal>
        </div>

        {/* Row 3: Gulmohar Concept Gardening */}
        <div ref={gulmoharTriggerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start mt-12 lg:mt-18 pb-12 lg:pb-16">
          <div className="lg:col-span-4 flex justify-center lg:justify-start order-2 lg:order-1 lg:mt-20">
            <Reveal direction="right" subtle clip={false} triggerRef={gulmoharTriggerRef} amount={0.3} duration={1.25} className="w-[160px] sm:w-[200px] lg:w-[260px] xl:w-[280px] pointer-events-none">
              <img src={row3FloatingImg} alt="Terrarium" className="w-full h-auto object-contain filter drop-shadow-xl" />
            </Reveal>
          </div>

          <Reveal direction="left" subtle clip={false} triggerRef={gulmoharTriggerRef} amount={0.3} delay={0.2} duration={1.25} className="lg:col-span-8 lg:pl-6 text-center lg:text-left order-1 lg:order-2" contentClassName="space-y-4">
            <div className="w-[160px] sm:w-[220px] lg:w-[225px] mx-auto lg:mx-0">
              <img src={row3Logo} alt="Gulmohar Logo" className="w-full h-auto object-contain" />
            </div>

            <p
              className="font-kanit ml-0 lg:ml-32 text-base sm:text-lg lg:text-[22px] text-[#676767] leading-relaxed lg:leading-[37px] tracking-[0%] font-light max-w-md lg:max-w-[450px] mx-auto lg:mx-0 [&>b]:font-medium [&>b]:text-[#676767] [&>strong]:font-bold [&>strong]:text-[#676767]"
              dangerouslySetInnerHTML={{ __html: row3Desc }}
            />

            <div className="flex justify-center pr-0 lg:pr-16 pt-2">
              <Link to="/gulmo" className="group inline-flex items-center gap-3.5 text-[#505A5C] hover:text-[#48682E] transition-colors cursor-pointer">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#EBF3DF] group-hover:bg-[#4A712E] text-[#6CA844] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm group-hover:shadow-[0_2px_12px_rgba(72,104,46,0.35)] group-active:scale-95">
                  <svg
                    className="w-6 h-6 transition-transform duration-300 group-hover:rotate-90"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </div>
                <span className="font-kanit text-[14.5px] sm:text-[15.5px] font-medium tracking-normal lowercase text-[#505A5C] group-hover:text-[#48682E] transition-colors">
                  {row3BtnText}
                </span>
              </Link>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
};

export default NatureShowcaseSection;
