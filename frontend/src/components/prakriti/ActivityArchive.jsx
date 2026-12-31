import React, { useEffect, useState } from 'react';
import { safeLinkUrl } from '../../utils/safeHtml';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { resolveAssetUrl } from '../../utils/assetResolver';

export default function ActivityArchive({ title, data, embedded = false, variant = 'archive' }) {
  const [page, setPage] = useState(1);
  useEffect(() => setPage(1), [data?.items]);
  if (data?.visible === false) return null;

  const isUpcoming = variant === 'upcoming';
  const label = isUpcoming ? 'Upcoming' : 'Archive';
  const heading = data?.heading?.trim() || `${label} ${title}`;
  const allItems = Array.isArray(data?.items) ? data.items : [];

  const itemsPerPage = 4;
  const totalPages = Math.max(1, Math.ceil(allItems.length / itemsPerPage));
  const currentPage = Math.min(page, totalPages);
  const itemsToRender = allItems.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <section id={`activity-${variant}`} className={`bg-white px-6 sm:px-12 lg:px-20 font-outfit text-[#09242b] ${embedded ? 'py-12 sm:py-16' : 'py-20 lg:py-28'}`}>
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 text-[28px] sm:text-[32px] lg:text-[36px] leading-[1.2] tracking-normal font-semibold uppercase">
          {heading}
        </h2>
        {!allItems.length && <p className="text-base sm:text-lg text-[#727272]">{isUpcoming ? 'New experiences will be announced soon. Explore the Archive to see our past events.' : 'No completed events to show yet.'}</p>}
        <div className="max-w-[1080px] space-y-10 lg:space-y-12">
          {itemsToRender.map((item, idx) => {
            const imgUrl = item?.image ? resolveAssetUrl(item.image) : '';
            const targetUrl = safeLinkUrl(item?.linkUrl || item?.url || item?.buttonUrl, '');
            const ImageWrapper = targetUrl ? Link : 'div';

            return (
              <article key={item.id || `${currentPage}-${idx}`} className="grid items-center gap-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-8 group">
                <ImageWrapper {...(targetUrl ? { to: targetUrl, 'aria-label': item.title || `${label} workshop` } : {})}
                  className="block w-full aspect-[16/9] max-h-[320px] bg-[#6CA844] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6CA844]">
                  {imgUrl && (
                    <img
                      src={imgUrl}
                      alt={item.alt || item.title || `${label} workshop`}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  )}
                </ImageWrapper>
                <div className="flex min-w-0 flex-col justify-center items-start gap-4 text-[#111]">
                  <h3 className="text-[20px] lg:text-[22px] leading-[1.2] tracking-[0.01em] font-semibold uppercase group-hover:text-[#477230] transition-colors">
                    {item.title || `${label} workshop`}
                  </h3>
                  <div className="space-y-2">
                    <p className="text-[14px] lg:text-[16px] leading-[1.25] font-semibold uppercase">Venue</p>
                    <p className="text-[12px] lg:text-[14px] leading-[1.3] font-medium text-[#727272]">
                      {item.venue || 'Details will be available here.'}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[14px] lg:text-[16px] leading-[1.25] font-semibold uppercase">Date</p>
                    <p className="text-[12px] lg:text-[14px] leading-[1.3] font-normal text-[#727272]">
                      {item.date || 'To be announced'}
                    </p>
                  </div>
                  {targetUrl && (
                    <Link to={targetUrl}
                      aria-label={`${isUpcoming ? 'View workshop' : 'Explore'}: ${item.title || title}`}
                      className="mt-1 inline-flex min-h-11 items-center gap-3 bg-[#6CA844] px-5 py-2.5 text-sm sm:text-base font-medium text-white transition-colors hover:bg-[#477230] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#477230]">
                      {isUpcoming ? 'View Workshop' : 'Explore'}
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        {totalPages > 1 && <nav aria-label={`${label} pages`} className="mt-16 flex flex-wrap items-center gap-4">
          {pageNumbers.map((number) => (
            <button
              key={number}
              type="button"
              onClick={() => setPage(number)}
              aria-current={page === number ? 'page' : undefined}
              className={`h-10 w-10 rounded-full text-sm font-semibold cursor-pointer ${
                page === number ? 'bg-[#477230] text-white' : 'bg-[#e5eee8] text-[#1b2425]'
              }`}
            >
              {number}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPage((current) => (current % totalPages) + 1)}
            aria-label={`Next ${variant} page`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#477230] text-white cursor-pointer"
          >
            <ArrowRight size={20} />
          </button>
        </nav>}
      </div>
    </section>
  );
}
