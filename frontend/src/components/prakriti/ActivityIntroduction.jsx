import React from 'react';
import { resolveAssetUrl } from '../../utils/assetResolver';

export default function ActivityIntroduction({ title, data }) {
  if (data?.visible === false) return null;

  const customHeading = data?.heading?.trim();
  const description =
    data?.description?.trim() ||
    'Discover nature through practical experiences, shared learning, and activities that bring people closer to the natural world.';
  
  const rawLogos = Array.isArray(data?.logos) && data.logos.length > 0 ? data.logos : [];
  const slots = [0, 1, 2, 3].map((i) => rawLogos[i] || null);

  return (
    <section className="bg-white px-6 py-20 sm:px-12 lg:px-20 lg:py-36 font-outfit text-[#09242b]">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] md:gap-12 lg:gap-20">
        <div className="md:pt-12">
          <h2 className="max-w-[380px] text-[28px] sm:text-[32px] lg:text-[36px] font-semibold uppercase leading-[1.2] tracking-normal whitespace-pre-line">
            {customHeading ? (
              customHeading
            ) : (
              <>
                Introduction of
                <br />
                {title}
              </>
            )}
          </h2>
          <p className="mt-10 sm:mt-14 lg:mt-16 max-w-[340px] text-[20px] sm:text-[22px] lg:text-[24px] font-semibold text-[#727272] leading-[1.22] tracking-normal whitespace-pre-line">
            {description}
          </p>
        </div>
        
        <div
          className="grid grid-cols-2 gap-3"
          aria-label="Activity highlights"
        >
          {slots.map((logoObj, index) => {
            const imgUrl = logoObj?.image
              ? resolveAssetUrl(logoObj.image)
              : '';

            const label = logoObj?.label?.trim() || '';

            return (
              <div
                key={index}
                className="flex aspect-square min-w-0 flex-col items-center justify-center gap-3 sm:gap-5 lg:gap-6 rounded-sm bg-[#477230] px-3 py-4 sm:p-6 text-center text-white"
              >
                {imgUrl && (
                  <img
                    src={imgUrl}
                    alt={label ? '' : logoObj?.alt || `Icon ${index + 1}`}
                    className="block w-[65%] max-w-[120px] h-[56px] sm:h-[80px] lg:h-[110px] shrink-0 object-contain object-center"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                )}

                {(label || !imgUrl) && (
                  <span className="block w-full font-outfit font-semibold text-[14px] sm:text-[18px] lg:text-[24px] leading-[1.25] whitespace-pre-line break-words">
                    {label || 'LOGO'}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}