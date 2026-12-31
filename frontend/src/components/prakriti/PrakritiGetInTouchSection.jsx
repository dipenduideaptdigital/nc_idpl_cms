import React from 'react';
import DynamicFormRenderer from '../dynamic-forms/DynamicFormRenderer';
import { safeHtml } from '../../utils/safeHtml';
import trunk from '../../assets/nc_home/trunk.png';

const getAssetUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http') || path.startsWith('data:')) return path;
  const baseUrl = import.meta.env.VITE_API_URL
    ? import.meta.env.VITE_API_URL.replace('/api/v1', '')
    : 'http://localhost:5000';
  return `${baseUrl}${path}`;
};

const PrakritiGetInTouchSection = ({ data, isEditor = false }) => {
  const formSlug = typeof data?.formSlug === 'string' ? data.formSlug.trim() : '';

  const badgeText = data?.badgeText || "Our dedicated team is ready to assist you.";
  const phone = data?.phone || "+ 91-9830086975";
  const heading = data?.heading || "Get in touch.";
  const subtext = data?.subtext || "Reach out to us today to schedule your personalized design consultation and start bringing your vision of nature to life.";
  const imageSrc = data?.image ? getAssetUrl(data.image) : trunk;

  return (
    <section className="relative w-full bg-[#FAFAF7] text-zinc-900 py-10 sm:py-12 md:py-14 lg:py-16 px-6 sm:px-12 lg:px-20 xl:px-24 overflow-hidden select-none font-kanit">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 lg:gap-16 items-center">

        <div className="md:col-span-5 relative flex justify-center md:justify-start">
          <div className="relative w-full max-w-[460px] aspect-[3/4] sm:aspect-[4/5] rounded-lg overflow-hidden shadow-2xl border border-zinc-200/80 bg-zinc-100">
            <img
              src={imageSrc}
              alt="Naturecube Terrarium & Aquascape"
              className="w-full h-full object-cover object-center"
            />

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[340px] bg-[#FAF8F6] p-4 sm:p-4.5 rounded-2xl shadow-xl flex items-center gap-3.5 border border-white/60">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#E6ECE0] flex items-center justify-center flex-shrink-0 text-[#7CA64E]">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div className="space-y-0.5 font-kanit">
                <p className="text-[11.5px] sm:text-xs text-[#555555] font-semibold leading-snug">
                  {badgeText}
                </p>
                <p className="text-sm sm:text-base font-extrabold text-[#1E293B] tracking-wide">
                  {phone}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col justify-center space-y-6 max-w-2xl">
          <div className="space-y-3">
            <h2 className="font-kanit font-bold text-4xl sm:text-5xl lg:text-[50px] text-[#2D1E18] tracking-tight leading-tight">
              {heading}
            </h2>
            <div
              className="font-reem-fun text-sm sm:text-base text-[#6A6A6A] leading-relaxed max-w-xl tiptap-content"
              dangerouslySetInnerHTML={{ __html: safeHtml(subtext) }}
            />
          </div>

          {formSlug ? (
            <DynamicFormRenderer
              key={formSlug}
              slug={formSlug}
              readOnly={isEditor}
              showUnavailable
              className="pt-2"
            />
          ) : (
            <p className="text-sm text-zinc-500" role="status">
              {isEditor
                ? 'Select a published form from the right sidebar.'
                : 'The contact form is currently unavailable. Please contact us by phone.'}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default PrakritiGetInTouchSection;