import React from 'react';

const NcProjectsSectionHeader = ({
  title = "OUR PROJECTS",
  subHeadline = "It is a long established fact that a reader will be distracted.\nAt Naturecube, we take students from schools and colleges on extensive field tours to natural surroundings\nand nature reserves,",
  description = "At Naturecube, we take students from schools and colleges on extensive field tours to natural surroundings and nature reserves, teaching them about nature, conservation, and ecosystem functions. Using both outdoor environments and our gallery’s aquariums and terrariums as models.",
  categories = ['ALL', 'HOME', 'OFFICE', 'COMMERCIAL SPACE', 'OTHERS'],
  selectedCategory = 'OFFICE',
  onSelectCategory
}) => {
  return (
    <section className="w-full bg-white pt-10 sm:pt-16 md:pt-24 pb-8 sm:pb-12 px-4 sm:px-8 md:px-16 font-reem">
      <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6 md:space-y-9">

        {title && (
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-black tracking-wider uppercase leading-tight font-reem">
            {title}
          </h2>
        )}

        {subHeadline && (
          <div className="text-base sm:text-xl md:text-2xl font-medium text-zinc-500 leading-snug sm:leading-normal max-w-3xl mx-auto font-kanit whitespace-pre-line">
            {subHeadline}
          </div>
        )}

        {description && (
          <p className="text-xs sm:text-base md:text-lg font-light text-zinc-500 leading-relaxed max-w-3xl mx-auto font-kanit">
            {description}
          </p>
        )}

        {categories.length > 0 && <div className="pt-4 sm:pt-8 max-w-3xl mx-auto">
          <div role="group" aria-label="Project categories" className="flex flex-wrap items-center justify-center gap-2 border-y border-[#C5DCAC] py-3 font-kanit md:gap-8 md:py-4">
            {categories.map((cat, index) => {
              const isActive = (selectedCategory || '').toUpperCase() === cat.toUpperCase();
              return (
                <React.Fragment key={cat}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onSelectCategory && onSelectCategory(cat)}
                    className={`min-h-10 min-w-0 basis-[calc((100%-1rem)/3)] rounded-sm border border-[#dce5d3] px-1 text-[11px] uppercase tracking-wide transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6CA844] sm:text-sm md:min-h-0 md:basis-auto md:rounded-none md:border-0 md:px-0 md:text-base md:tracking-widest ${isActive
                      ? 'bg-[#eef5e8] text-[#456c31] font-medium md:bg-transparent md:text-[#6CA844]'
                      : 'text-zinc-900 font-light hover:text-[#6CA844]'
                      }`}
                  >
                    {cat}
                  </button>
                  {index < categories.length - 1 && (
                    <span aria-hidden="true" className="hidden text-[#C5DCAC] font-normal select-none text-base md:inline">|</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>}

      </div>
    </section>
  );
};

export default NcProjectsSectionHeader;
