import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
// import NatureNavbar from '../components/nature_homepage/NatureNavbar';
import SEOHead from '../components/shared/SEOHead';
// import SiteBreadcrumb from '../components/shared/SiteBreadcrumb';
import aquascape from '../assets/shop/aquascape.png';
import apiClient from '../api/client';
import { resolveAssetUrl } from '../utils/assetResolver';
import {
  DEFAULT_SHOP_COMING_SOON,
  SHOP_COMING_SOON_KEY,
  normalizeShopComingSoon,
  safeShopLink,
} from '../config/shopComingSoon';

function ActionLink({ href, className, children }) {
  if (/^https?:\/\//i.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link
      to={href}
      state={href === '/' ? { scrollToTop: true } : undefined}
      className={className}
    >
      {children}
    </Link>
  );
}

export default function ShopComingSoon() {
  const [data, setData] = useState(DEFAULT_SHOP_COMING_SOON);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    apiClient
      .get(`/cms/section/${SHOP_COMING_SOON_KEY}`, { signal: controller.signal })
      .then((res) => {
        if (!controller.signal.aborted && res.data?.data?.content) {
          setData(normalizeShopComingSoon(res.data.data.content));
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.error('Could not load Store Coming Soon settings:', error);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const imageSrc =
    data.image === null
      ? aquascape
      : data.image.trim()
        ? resolveAssetUrl(data.image, aquascape)
        : '';
  const backgroundSrc =
    typeof data.backgroundImage === 'string' && data.backgroundImage.trim()
      ? resolveAssetUrl(data.backgroundImage.trim(), '')
      : '';

  const eyebrow = data.eyebrow.trim();
  const headingLine1 = data.headingLine1.trim();
  const headingAccent = data.headingAccent.trim();
  const hasVisibleHeading = Boolean(headingLine1 || headingAccent);
  const description = data.description.trim();
  const primaryText = data.primaryButtonText.trim();
  const primaryHref = safeShopLink(data.primaryButtonLink, '/');
  const secondaryText = data.secondaryButtonText.trim();
  const secondaryHref = safeShopLink(data.secondaryButtonLink, '/contact');
  const footerTagline = data.footerTagline.trim();
  const footerItems = data.footerItems.map((item) => item.trim()).filter(Boolean);
  const showFooter = data.isFooterVisible && (Boolean(footerTagline) || footerItems.length > 0);

  return (
    <div
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#070e06] font-kanit text-white min-[901px]:h-[100svh] min-[901px]:min-h-0"
      aria-busy={loading}
    >
      <SEOHead
        data={{
          title: data.seoTitle.trim() || DEFAULT_SHOP_COMING_SOON.seoTitle,
          metaDescription: data.seoDescription.trim() || DEFAULT_SHOP_COMING_SOON.seoDescription,
        }}
      />
      {/* <NatureNavbar solidBackground /> */}
      {/* <SiteBreadcrumb /> */}

      {loading ? (
        <div className="flex flex-1 items-center justify-center">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-white/25 border-t-white" />
        </div>
      ) : (
        <>
          {backgroundSrc && (
            <img
              src={backgroundSrc}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
            />
          )}

          <main
            className="relative z-10 flex min-h-0 w-full flex-1 overflow-hidden"
            aria-labelledby="shop-heading"
          >
            <div
              className={`relative z-10 mx-auto grid min-h-0 w-full max-w-[1536px] flex-1 items-center gap-2 px-[clamp(24px,4vw,64px)] py-[clamp(16px,2vw,32px)] min-[901px]:overflow-hidden max-[900px]:grid-cols-1 max-[900px]:gap-9 max-[900px]:pt-11 max-[480px]:gap-8 max-[480px]:px-5 max-[480px]:py-8 ${
                imageSrc ? 'grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]' : 'grid-cols-1 justify-items-center text-center'
              }`}
            >
              <div
                className={`relative z-10 max-w-[520px] max-[900px]:mx-auto max-[900px]:text-center ${
                  !imageSrc ? 'mx-auto text-center' : ''
                }`}
              >
                {hasVisibleHeading ? (
                  <h1
                    id="shop-heading"
                    className="m-0 font-kanit text-[clamp(42px,4.8vw,76px)] font-medium leading-[1.2] tracking-[-0.025em] text-white"
                  >
                    {headingLine1}
                    {headingAccent && (
                      <span className="block font-normal text-white">{headingAccent}</span>
                    )}
                  </h1>
                ) : (
                  <h1 id="shop-heading" className="sr-only">
                    {data.seoTitle.trim() || DEFAULT_SHOP_COMING_SOON.seoTitle}
                  </h1>
                )}

                {description && (
                  <p
                    className={`mt-6 max-w-[420px] text-base sm:text-lg font-light leading-[1.75] text-white max-[900px]:mx-auto ${
                      !imageSrc ? 'mx-auto' : ''
                    }`}
                  >
                    {description}
                  </p>
                )}

                {(primaryText || secondaryText) && (
                  <div
                    className={`mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm sm:text-base max-[900px]:justify-center ${
                      !imageSrc ? 'justify-center' : ''
                    }`}
                  >
                    {primaryText && (
                      <ActionLink
                        href={primaryHref}
                        className="inline-flex items-center justify-center gap-3 rounded-sm border border-white/25 bg-[#06232B] px-5 py-3 font-medium text-white transition-colors duration-200 hover:bg-[#0b3843] focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#6CA844]"
                      >
                        {primaryText} <ArrowRight size={18} aria-hidden="true" />
                      </ActionLink>
                    )}
                    {secondaryText && (
                      <ActionLink
                        href={secondaryHref}
                        className="py-2.5 font-medium text-white underline decoration-[#6CA844] decoration-[1px] underline-offset-[7px] hover:text-[#6CA844] focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#6CA844]"
                      >
                        {secondaryText}
                      </ActionLink>
                    )}
                  </div>
                )}

                {eyebrow && (
                  <p className="mt-6 text-sm sm:text-base font-medium uppercase leading-relaxed tracking-[0.16em] text-white">
                    {eyebrow}
                  </p>
                )}
              </div>

              {imageSrc && (
                <figure className="relative z-10 m-0 min-[901px]:flex min-[901px]:h-full min-[901px]:items-center min-[901px]:justify-center max-[900px]:mx-auto max-[900px]:w-full max-[900px]:max-w-[560px]">
                  <img
                    src={imageSrc}
                    alt={data.imageAlt || 'NatureCube Store Preview'}
                    width="1254"
                    height="1254"
                    fetchPriority="high"
                    className="block h-auto w-full min-[901px]:max-h-[calc(100svh-300px)] min-[901px]:w-auto min-[901px]:max-w-full min-[901px]:object-contain"
                  />
                </figure>
              )}
            </div>
          </main>

          {showFooter && (
            <footer className="relative z-10 flex shrink-0 flex-wrap items-center justify-between gap-5 border-t border-[#6CA844] px-[clamp(24px,4vw,64px)] py-6 text-xs font-medium tracking-[0.16em] text-white max-[900px]:justify-center max-[900px]:text-center max-[480px]:text-[10px] max-[480px]:tracking-[0.12em]">
              {footerTagline && <p className="m-0 uppercase">{footerTagline}</p>}
              {footerItems.length > 0 && (
                <ul
                  className="m-0 flex flex-wrap gap-4 p-0 [&>li+li]:before:mr-4 [&>li+li]:before:text-[#6CA844] [&>li+li]:before:content-['/'] max-[480px]:gap-2.5 max-[480px]:[&>li+li]:before:mr-2.5"
                  aria-label="Living art collections"
                >
                  {footerItems.map((item, idx) => (
                    <li key={`${item}-${idx}`}>{item}</li>
                  ))}
                </ul>
              )}
            </footer>
          )}
        </>
      )}
    </div>
  );
}
