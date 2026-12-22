import { useEffect, useRef, useState } from 'react';
import DOMPurify from 'dompurify';
import { Link } from 'react-router-dom';
import Reveal from '../../animations/Reveal';
import useHomepageBlogs from '../../hooks/useHomepageBlogs';
import { resolveAssetUrl } from '../../utils/assetResolver';
import defaultThumbnail from '../../assets/nc_about/tank2.png';

// Each desktop card rises by exactly 60px; smaller screens use level rows.
const stepClasses = ['lg:mt-[180px]', 'lg:mt-[120px]', 'lg:mt-[60px]', 'lg:mt-0'];

const OurBlogsSection = ({ data }) => {
  const { posts, loading, error } = useHomepageBlogs();
  const sectionTriggerRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia('(min-width: 1024px)').matches);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const updateLayout = () => setIsDesktop(media.matches);
    media.addEventListener('change', updateLayout);
    return () => media.removeEventListener('change', updateLayout);
  }, []);

  // Dynamic Data Bindings
  const tagline = data?.tagline || "knowledge";
  const mainTitle = data?.mainTitle || "OUR";
  const italicTitle = data?.italicTitle || "blogs";
  const subText = data?.subText || "It is a long established fact that a reader will be distracted.";
  const headline = data?.headline || "It is a long established fact that a reader will be distracted.";
  if (data?.isVisible === false) return null;
  return (
    <section className="relative w-full bg-white py-8 sm:py-12 lg:py-10 px-6 sm:px-12 lg:px-10 xl:px-20 overflow-hidden select-none">
      {/* Cap the stationary trigger on short screens so 50% is always reachable. */}
      <div ref={sectionTriggerRef} aria-hidden="true" className="absolute inset-0 max-h-[150svh] pointer-events-none" />
      <div className="max-w-[1440px] mx-auto">
        
        {/* Header Block */}
        <Reveal direction="right" subtle clip={false} amount={0.3} duration={1.25} triggerRef={isDesktop ? sectionTriggerRef : undefined} className="max-w-[400px]">
          {/* Tag */}
          <span className="font-kanit text-[20px] sm:text-[30px] font-medium text-[#7BA641] tracking-wide block lowercase mb-4 sm:mb-5">
            {tagline}
          </span>

          {/* Section Title */}
          <h2 className="mb-4 flex items-baseline">
            <span 
              className="font-reem font-bold text-3xl sm:text-4xl lg:text-[48px] text-black leading-[100%] tracking-[0%] uppercase align-middle"
              style={{ fontWeight: 700, verticalAlign: 'middle' }}
            >
              {mainTitle}
            </span>
            <span 
              className="font-reem font-bold text-3xl sm:text-4xl lg:text-[48px] leading-[100%] tracking-[0%] align-middle"
              style={{ fontWeight: 700, verticalAlign: 'middle' }}
            >
              &nbsp;
            </span>
            <span 
              className="font-larken font-normal italic text-4xl sm:text-6xl lg:text-[64px] text-[#6CA844] leading-[100%] tracking-[0%] lowercase align-middle"
              style={{ fontWeight: 700, verticalAlign: 'middle' }}
            >
              {italicTitle}
            </span>
          </h2>

          <div 
            className="font-kanit font-light text-base sm:text-xl text-[#6A6A6A] leading-relaxed mb-4 pt-2 [&>p]:m-0"
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(subText) }}
          />

          <div 
            className="font-kanit font-medium text-xl sm:text-2xl lg:text-[28px] text-zinc-900 leading-snug [&>p]:m-0"
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(headline) }}
          />
        </Reveal>

        {/* Restore the reference's staircase, lifting the row to keep the intro gap compact. */}
        {loading && <p role="status" className="sr-only">Loading latest blogs...</p>}
        {!loading && posts.length === 0 && (
          <p role="status" className="mt-8 font-kanit text-[#6A6A6A]">
            {error ? 'Blogs could not be loaded. ' : 'New articles are coming soon. '}
            <Link to="/knowledge" className="text-[#6CA844] underline underline-offset-4">Visit our blog</Link>
          </p>
        )}
        <div aria-busy={loading} className="mt-6 lg:mt-4 xl:-mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
          {loading && stepClasses.map((step, index) => (
            <div key={index} aria-hidden="true" className={`p-3 -mx-3 ${step}`}>
              <div className="border border-zinc-100/90 bg-white p-5 sm:p-3">
                <div className="mb-4 h-[150px] sm:h-[180px] bg-zinc-100 motion-safe:animate-pulse" />
                <div className="h-[84px] sm:h-[90px] mb-2.5 mx-4 bg-zinc-100" />
                <div className="h-24 mx-4 bg-zinc-100" />
              </div>
            </div>
          ))}
          {posts.map((card, index) => {
            const cardImg = resolveAssetUrl(card.featuredImage?.url, defaultThumbnail);
              
            return (
              <Reveal
                key={card.id}
                direction="up"
                subtle={false}
                clip
                amount={0.5}
                triggerRef={isDesktop ? sectionTriggerRef : undefined}
                duration={1.6}
                delay={isDesktop ? index * 0.25 : 0}
                className={`p-3 -mx-3 ${stepClasses[index] || 'lg:mt-0'}`}
              >
                <Link to={`/knowledge/${card.slug}`} className="bg-white p-5 sm:p-3 border border-zinc-100/90 shadow-[0_8px_30px_rgba(0,0,0,0.08)] flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6CA844] motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-2">
                  <div className="w-full h-[150px] sm:h-[180px] shrink-0 overflow-hidden mb-4 bg-zinc-100">
                    <img
                      src={cardImg}
                      alt={card.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-105"
                    />
                  </div>

                  <h3 title={card.title} className="font-reem font-bold text-lg sm:text-xl text-zinc-900 mb-2.5 px-2 xl:px-4 leading-[28px] sm:leading-[30px] h-[84px] sm:h-[90px] shrink-0 line-clamp-3 break-words">
                    {card.title}
                  </h3>

                  <p className="font-kanit font-light text-sm sm:text-base text-zinc-900 leading-6 px-2 xl:px-4 h-24 shrink-0 line-clamp-4 break-words">
                    {card.excerpt || ''}
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default OurBlogsSection;
