import React, { useRef } from 'react';
import DOMPurify from 'dompurify';
import { Link } from 'react-router-dom';
import Reveal from '../../animations/Reveal';
import ImageCarousel from '../../animations/ImageCarousel';
import SwimmingFish from '../../animations/SwimmingFish';
import brush1Img from '../../assets/nc_logo/brush1.png';
import PlusIcon from '../shared/PlusIcon';

// Fallback Default Images
import leaveIcon from '../../assets/nc_logo/leave.png';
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
  const row1Desc = data?.row1Desc || "NatureCube brings the beauty and tranquility of nature right into your living spaces. We offer a curated selection of products and services designed to create serene and vibrant natural environments within your home.";
  const galleryImages = Array.isArray(data?.galleryImages)
    ? data.galleryImages.filter(image => typeof image === 'string' && image.trim()).map(getAssetUrl)
    : [defaultGallery1, defaultGallery2, defaultGallery3];

  // --- ROW 2 DATA ---
  const row2Logo = data?.row2Logo ? getAssetUrl(data.row2Logo) : defaultRipplesLogo;
  const row2Desc = data?.row2Desc || 'A <b>"Nature Aquarium"</b> To A<br/>Low Maintenance <b>"Biotope"</b>,<br/>We Have Everything Your<br/>Need To Enhance Your Space<br/>And Bring A Touch Of Nature<br/>To Your Life.';
  const row2BtnText = data?.row2BtnText || "explore";
  const row2FloatingImg = data?.row2FloatingImg ? getAssetUrl(data.row2FloatingImg) : defaultFishImg;

  // --- ROW 3 DATA ---
  const row3Logo = data?.row3Logo ? getAssetUrl(data.row3Logo) : defaultGulmoLogo;
  const row3Desc = 'Their Impact Is Crucial. We <b>Offer State-Of-<br/>The-Art Semi-Aquatic And Terrestrial<br/>Terrarium Technologies</b><br/>To Bring A Miniature Rain Forest Into Your<br/>Living Room.';
  const row3BtnText = data?.row3BtnText || "explore";
  const row3FloatingImg = data?.row3FloatingImg ? getAssetUrl(data.row3FloatingImg) : defaultPlantBoxImg;
  if (data?.isVisible === false) return null;
  return (
    <section className="relative w-full bg-[#fcfdfc] py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-12 xl:px-20 overflow-hidden select-none">

      {/* Background Soft Paint Splash */}
      <div className="absolute -top-10 sm:-top-16 lg:-top-50 -left-10 sm:-left-16 lg:-left-75 w-[320px] sm:w-[480px] lg:w-[580px] h-auto pointer-events-none z-0 opacity-100">
        <img src={brush1Img} alt="" className="w-full h-auto object-contain object-left-top" />
      </div>

      <div className="w-full relative z-10">

        {/* Row 1: NatureCube Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-start">
          <div className="lg:col-span-4 xl:col-span-3 space-y-6 md:space-y-8 pr-0 lg:pr-4 xl:pr-6 lg:text-left">
            <Reveal direction="fade" className="mx-auto w-fit lg:mx-0">
              <div aria-label="NatureCube — Living Art Under Water" className="inline-flex flex-col text-[#363636]">
                <span className="flex items-center font-century-gothic uppercase tracking-[0.055em] leading-none">
                  <span className="text-3xl sm:text-4xl lg:text-[32px] xl:text-[40px] font-light">NATURE</span>
                  <span className="ml-0.5 text-3xl sm:text-4xl lg:text-[32px] xl:text-[40px] font-normal">C</span>
                  <img src={leaveIcon} alt="" aria-hidden="true" className="mx-0.5 inline-block h-6 w-6 object-contain sm:h-7 sm:w-7 xl:h-8 xl:w-8" />
                  <span className="text-3xl sm:text-4xl lg:text-[32px] xl:text-[40px] font-normal">BE</span>
                  <sup className="relative -top-3 ml-px text-[8px] sm:text-[9px] xl:text-[10px] font-normal leading-none normal-case">™</sup>
                </span>
                <span className="-mt-px mr-2 self-end whitespace-nowrap font-century-gothic text-[8px] sm:text-[9px] xl:text-[10px] font-normal uppercase leading-none tracking-[0.06em] text-[#363636]/90">
                  LIVING ART UNDER WATER
                </span>
              </div>
            </Reveal>
            <Reveal
              delay={0.1}
              className="font-kanit text-base sm:text-lg lg:text-[18px] xl:text-[22px] font-light text-[#676767] leading-relaxed lg:leading-[28px] xl:leading-[34px] tracking-[0%] max-w-md lg:max-w-[340px] mx-auto lg:mx-0"
              contentClassName="[&>p]:m-0"
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(row1Desc) }}
            />
          </div>

          {galleryImages.length > 0 && (
            <Reveal direction="fade" className="mx-auto w-full min-w-0 max-w-lg lg:relative lg:left-0 xl:-left-6 lg:col-span-8 xl:col-span-9 lg:mx-0 lg:mr-0 xl:-mr-20 lg:w-auto lg:max-w-none">
              <ImageCarousel images={galleryImages} />
            </Reveal>
          )}
        </div>

        {/* Row 2: Ripples Aquatic Studio */}
        <div ref={ripplesTriggerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4 items-center relative mt-12 lg:mt-16">
          <div className="lg:col-span-4 flex justify-center items-center lg:translate-x-2 xl:translate-x-5">
            <Reveal direction="fade" triggerRef={ripplesTriggerRef} amount={0.3} duration={1.25} className="w-[190px] sm:w-[230px] lg:w-[230px] xl:w-[300px] lg:translate-y-10">
              <img src={row2Logo} alt="Ripples Logo" className="w-full h-auto object-contain" />
            </Reveal>
          </div>

          <Reveal direction="left" subtle clip={false} triggerRef={ripplesTriggerRef} amount={0.3} delay={0.2} duration={1.25} className="lg:col-span-5 ml-0 lg:ml-2 text-center lg:text-left lg:translate-x-2 xl:translate-x-5 lg:translate-y-12 xl:translate-y-16" contentClassName="space-y-4">
            <p
              className="font-kanit text-base sm:text-lg lg:text-[18px] xl:text-[22px] text-[#676767] leading-relaxed lg:leading-[30px] xl:leading-[37px] tracking-[0%] font-light max-w-md lg:max-w-[300px] mx-auto lg:mx-0 [&>b]:font-medium [&>b]:text-[#676767] [&>strong]:font-bold [&>strong]:text-[#676767]"
              dangerouslySetInnerHTML={{ __html: row2Desc }}
            />

            <div className="flex justify-center pt-2">
              <Link to="/ripples" className="group inline-flex items-center gap-3.5 text-[#505A5C] hover:text-[#48682E] transition-colors cursor-pointer">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#DFDFDF] group-hover:bg-[#4A712E] text-[#6CA844] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm group-hover:shadow-[0_2px_12px_rgba(72,104,46,0.35)] group-active:scale-95">
                  <PlusIcon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
                </div>
                <span className="font-kanit text-[14.5px] sm:text-[15.5px] font-medium tracking-normal lowercase text-[#505A5C] group-hover:text-[#48682E] transition-colors">
                  {row2BtnText}
                </span>
              </Link>
            </div>
          </Reveal>

          <Reveal
            direction="fade"
            subtle
            clip={false}
            triggerRef={ripplesTriggerRef}
            amount={0.3}
            delay={0.38}
            duration={1.25}
            className="hidden lg:col-span-3 lg:block"
            contentClassName="relative flex min-h-[180px] items-center justify-end lg:-translate-y-10"
          >
            <SwimmingFish depth="background" className="absolute top-[-60px] right-[-20px] w-[220px] pointer-events-none opacity-30 filter blur-[2px] transform -translate-x-7 -scale-x-100">
              <img src={row2FloatingImg} alt="" className="w-full h-auto object-contain" />
            </SwimmingFish>
            <SwimmingFish className="relative z-10 w-[260px] xl:w-[380px] pointer-events-none transform -translate-x-12 xl:-translate-x-40 -scale-x-100">
              <img src={row2FloatingImg} alt="Floating Fish" className="w-full h-auto object-contain filter drop-shadow-lg" />
            </SwimmingFish>
          </Reveal>
        </div>

        {/* Row 3: Gulmohar Concept Gardening */}
        <div ref={gulmoharTriggerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 xl:gap-12 items-start mt-12 lg:mt-32 pb-12 lg:pb-16">
          <div className="lg:col-span-4 flex justify-center lg:justify-start lg:mt-20">
            <Reveal direction="fade" triggerRef={gulmoharTriggerRef} amount={0.3} duration={1.25} className="w-[180px] sm:w-[220px] lg:w-[270px] xl:w-[380px] pointer-events-none">
              <img src={row3FloatingImg} alt="Terrarium" className="w-full h-auto object-contain filter drop-shadow-xl" />
            </Reveal>
          </div>

          <div className="lg:col-span-8 lg:pl-6 text-center lg:text-left space-y-4">
            <div className="w-[160px] sm:w-[220px] lg:w-[260px] xl:w-[280px] mx-auto lg:mx-0">
              <img src={row3Logo} alt="Gulmohar Logo" className="w-full h-auto object-contain" />
            </div>

            <Reveal direction="left" triggerRef={gulmoharTriggerRef} amount={0.3} delay={0.2} duration={1.25} contentClassName="space-y-4">
            <p
              className="font-kanit ml-0 lg:ml-8 xl:ml-32 text-base sm:text-lg lg:text-[19px] xl:text-[22px] text-[#676767] leading-relaxed lg:leading-[32px] xl:leading-[37px] tracking-[0%] font-light max-w-md lg:max-w-[450px] mx-auto lg:mx-0"
              dangerouslySetInnerHTML={{ __html: row3Desc }}
            />

            <div className="flex justify-center pr-0 lg:pr-8 xl:pr-16 pt-2">
              <Link to="/gulmo" className="group inline-flex items-center gap-3.5 text-[#505A5C] hover:text-[#48682E] transition-colors cursor-pointer">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#DFDFDF] group-hover:bg-[#4A712E] text-[#6CA844] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm group-hover:shadow-[0_2px_12px_rgba(72,104,46,0.35)] group-active:scale-95">
                  <PlusIcon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
                </div>
                <span className="font-kanit text-[14.5px] sm:text-[15.5px] font-medium tracking-normal lowercase text-[#505A5C] group-hover:text-[#48682E] transition-colors">
                  {row3BtnText}
                </span>
              </Link>
            </div>
            </Reveal>
          </div>
        </div>

      </div>
    </section>
  );
};

export default NatureShowcaseSection;
