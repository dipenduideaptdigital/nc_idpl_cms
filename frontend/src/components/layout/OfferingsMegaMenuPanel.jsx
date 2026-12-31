import React, { useState, useEffect } from 'react';
import { resolveAssetUrl } from '../../utils/assetResolver';
import { mergeMegaMenu, megaMenuDescriptionHtml } from '../../config/offeringsMegaMenu';
import { Link } from 'react-router-dom';
import rippleImage from '../../assets/nc_home/aqua2.png';
import gulmoImage from '../../assets/nc_mandala/gulmo_tank.png';
import prakritiCardImage from '../../assets/nc_mandala/prakriti-lab-card.png';

function FallbackImage({ image, fallback, className }) {
  return <img src={resolveAssetUrl(image, fallback)} alt="" className={className}
    onError={event => { if (event.currentTarget.getAttribute('src') !== fallback) event.currentTarget.src = fallback; }} />;
}

function MenuCardLogo({
  logo,
  label,
  className = "block w-full max-w-[140px] h-[64px] object-contain object-center",
  fallbackClassName = "text-lg",
  fallbackTag: FallbackTag = "span",
}) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [logo]);

  if (!logo || imageFailed) {
    return (
      <FallbackTag className={fallbackClassName}>
        {label}
      </FallbackTag>
    );
  }

  return (
    <img
      src={resolveAssetUrl(logo)}
      alt={`${label} logo`}
      className={className}
      onError={() => setImageFailed(true)}
      draggable={false}
    />
  );
}
const descriptionClass = "min-w-0 w-full break-words [&_p]:m-0 [&_p+p]:mt-2 [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-5 [&_ol]:pl-5 [&_strong]:font-semibold [&_a]:underline [&_h1]:font-semibold [&_h1]:text-[1.2em] [&_h2]:font-semibold [&_h2]:text-[1.1em] [&_blockquote]:border-l-2 [&_blockquote]:pl-3 [&_table]:w-full [&_table]:table-fixed [&_td]:border [&_th]:border [&_td]:p-1 [&_th]:p-1 [&_pre]:whitespace-pre-wrap";
const safePath = (value, fallback) => /^\/(?![/\\])[^\\\s]*$/.test(value || '') ? value : fallback;

export default function OfferingsMegaMenuPanel({ links, content, isLoading = false, onClose, onMouseEnter, onMouseLeave }) {
  if (isLoading) {
    return (
      <div
        id="offerings-mega-menu"
        className="absolute inset-x-0 top-full z-[100] border-t-2 border-[#6ca844] bg-[#f6faef] font-outfit shadow-[0_16px_24px_rgb(0_0_0_/_8%)] max-lg:hidden"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        aria-busy="true"
        aria-label="Loading offerings"
      >
        <div className="mx-auto grid w-[89.4%] max-w-[1600px] grid-cols-[1fr_1.16fr_1.02fr] gap-[clamp(28px,5.5vw,88px)] py-[clamp(24px,2.5vw,44px)] motion-safe:animate-pulse">
          <div className="space-y-6 pt-2"><span className="block h-[5px] w-[86px] bg-[#6ca844]/45" /><span className="block h-10 w-4/5 rounded bg-[#dce8d1]" /><span className="block h-6 w-full rounded bg-[#dce8d1]/70" /></div>
          <div className="space-y-6"><span className="block h-[138px] rounded bg-white/70" /><span className="block h-[138px] rounded bg-white/70" /></div>
          <span className="block min-h-[300px] rounded bg-[#06232b]/75" />
        </div>
      </div>
    );
  }

  const menu = mergeMegaMenu(content);
  return (
    <div
      id="offerings-mega-menu"
      className="absolute inset-x-0 top-full z-[100] max-h-[calc(100dvh-88px)] overflow-y-auto overscroll-contain border-t-2 border-[#6ca844] bg-[#f6faef] font-outfit text-[#24383b] shadow-[0_16px_24px_rgb(0_0_0_/_8%)] motion-safe:animate-offerings-menu-reveal max-lg:hidden"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      aria-label={menu.label}
    >
      <div className="mx-auto grid w-[89.4%] max-w-[1600px] grid-cols-[1fr_1.16fr_1.02fr] items-stretch gap-[clamp(28px,5.5vw,88px)] py-[clamp(24px,2.5vw,44px)] lg:max-xl:w-[92%] lg:max-xl:grid-cols-[1fr_1.1fr_1fr] lg:max-xl:gap-7">
        <div className="flex flex-col items-start">
          <span className="h-[5px] w-[86px] bg-[#6ca844]" aria-hidden="true" />
          <p className="mb-4 mt-6 text-base font-medium lg:max-xl:mb-3 lg:max-xl:mt-5">{menu.label}</p>
          <h2 className="m-0 text-[clamp(24px,2vw,34px)] font-normal leading-[1.28] text-[#363636] lg:max-xl:text-[24px]"><strong className="font-semibold">{menu.headingLine1}</strong><br />{menu.headingLine2}</h2>
          <div
            className={`mt-5 text-[clamp(15px,1.15vw,19px)] font-medium leading-[1.5] ${descriptionClass}`}
            dangerouslySetInnerHTML={{ __html: megaMenuDescriptionHtml(menu.description) }}
          />
          <p className="mt-6 text-[clamp(14px,1.1vw,18px)] font-semibold tracking-[0.025em] text-[#4a712e]">{menu.tagline}</p>
        </div>

        <div className="grid grid-rows-2 gap-[clamp(16px,1.5vw,24px)]">
          {[
            {
              id: 'ripple',
              label: menu.ripple.title,
              href: safePath(menu.ripple.href, links.ripple),
              image: menu.ripple.image,
              logo: menu.ripple.logo,
              fallback: rippleImage
            },
            {
              id: 'gulmo',
              label: menu.gulmo.title,
              href: safePath(menu.gulmo.href, links.gulmo),
              image: menu.gulmo.image,
              logo: menu.gulmo.logo,
              fallback: gulmoImage
            },
          ].map(({ id, label, href, image, logo, fallback }) => (
            <Link key={id} to={href} onClick={onClose} className="grid min-h-[132px] xl:min-h-[144px] grid-cols-[56.3%_1fr] overflow-hidden rounded-[3px] bg-white text-[#24383b] no-underline shadow-[0_2px_12px_rgb(0_0_0_/_24%)] transition-[box-shadow,color] duration-[250ms] ease-in-out hover:text-[#4a712e] hover:shadow-[0_4px_16px_rgb(0_0_0_/_28%)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#6ca844] motion-reduce:transition-none">
              <div className="relative min-w-0 after:absolute after:inset-0 after:bg-[linear-gradient(110deg,transparent_35%,rgb(6_35_43_/_70%))]">
                <FallbackImage image={image} fallback={fallback} className="absolute size-full object-cover" />
              </div>
              <div className="flex min-w-0 items-center justify-center px-4 py-3 xl:px-5">
                <MenuCardLogo
                  logo={logo}
                  label={label}
                />
              </div>
            </Link>
          ))}
        </div>

        <Link
            to={safePath(menu.prakriti.href, links.prakriti)}
            onClick={onClose}
            className="relative isolate flex flex-col justify-start gap-6 overflow-hidden rounded-[3px] bg-[#06232b] p-[clamp(20px,2.2vw,36px)] text-white lg:max-xl:p-5 no-underline cursor-pointer transition-colors duration-[250ms] hover:text-[#a4cf86] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#6ca844] motion-reduce:transition-none"
          >
            <div className="absolute inset-0 -z-10 pointer-events-none" aria-hidden="true">
              <FallbackImage
                image={menu.prakriti.image}
                fallback={prakritiCardImage}
                className="size-full object-cover object-center brightness-[.58]"
              />
            </div>

            <div className="flex flex-col items-start w-full text-[clamp(25px,2vw,34px)] font-semibold leading-[1.25]">
              <MenuCardLogo
                logo={menu.prakriti.logo}
                label={menu.prakriti.title}
                className="block w-full max-w-[190px] h-[64px] object-contain object-left"
                fallbackClassName="font-semibold leading-[1.25]"
              />
            </div>

            <div
              className={`m-0 text-[clamp(16px,1.2vw,21px)] font-light leading-[1.45] tracking-[0.015em] text-[#d1dcdd] ${descriptionClass}`}
              dangerouslySetInnerHTML={{
                __html: megaMenuDescriptionHtml(menu.prakriti.description, { allowLinks: false })
              }}
            />
          </Link>
      </div>
    </div>
  );
}
