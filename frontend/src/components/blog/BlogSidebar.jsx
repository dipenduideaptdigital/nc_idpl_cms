import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Reveal from '../../animations/Reveal';
import { Search } from 'lucide-react';
import { resolveAssetUrl } from '../../utils/assetResolver';
import defaultThumbnailPlaceholder from '../../assets/blog/sample1.png';

export const SearchWidget = ({ onSearchSubmit, localSearchInputTerm, setLocalSearchInputString }) => (
  <div>
    <h3 className="font-kanit text-[28px] md:text-[36px] lg:text-[43px] font-medium leading-none text-zinc-900 mb-3 md:mb-6">Search</h3>
    <form 
      onSubmit={(e) => {
        e.preventDefault();
        if (onSearchSubmit) onSearchSubmit(localSearchInputTerm.trim());
      }} 
      role="search"
      className="relative w-full min-w-0"
    >
      <input 
        type="search"
        aria-label="Search articles"
        placeholder="Search...." 
        value={localSearchInputTerm}
        onChange={(e) => setLocalSearchInputString(e.target.value)}
        className="w-full border border-zinc-200 rounded-full py-3.5 px-6 pr-12 focus:outline-none focus:border-[#6CA844] focus:ring-1 focus:ring-[#6CA844] transition-all text-base font-extralight text-zinc-600 placeholder-zinc-400 font-kanit"
      />
      <button type="submit" aria-label="Submit search" className="absolute right-1 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-zinc-600 transition-colors hover:text-[#6CA844] md:right-2">
        <Search className="w-5 h-5" />
      </button>
    </form>
  </div>
);

export const CategoriesWidget = ({ categories, activeCategorySlug, onCategorySelect }) => {
  if (!categories || categories.length === 0) return null;
  return (
    <div>
      <h3 className="font-kanit text-[28px] md:text-[36px] lg:text-[43px] font-medium leading-none text-zinc-900 mb-3 md:mb-6">Categories</h3>
      <ul className="flex flex-col border-t border-zinc-200">
        {categories.map((category) => {
          const isSelectedNode = activeCategorySlug === category.slug;
          return (
            <li key={category.id} className="border-b border-zinc-200">
              <button
                type="button"
                aria-pressed={isSelectedNode}
                onClick={() => onCategorySelect?.(category.slug)}
                className={`flex min-h-11 w-full items-center justify-between gap-3 py-2 text-left font-kanit text-base font-medium capitalize transition-colors focus-visible:outline-2 focus-visible:outline-[#6CA844] md:py-4 md:text-[22px] ${
                  isSelectedNode ? "text-[#6CA844]" : "text-zinc-600 hover:text-[#6CA844]"
                }`}
              >
                <span className="min-w-0 break-words">{category.name}</span>
                <span className="shrink-0 rounded-full border border-zinc-200/60 bg-zinc-100 px-2.5 py-1 font-kanit text-xs font-bold tabular-nums text-zinc-500">
                  {category._count?.blogs || 0}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const BlogSidebar = ({ sidebarData, onSearchSubmit, activeCategorySlug, onCategorySelect, onTagSelect, isMobileTop = false, animateText = false }) => {
  const [searchParams] = useSearchParams();
  const currentSearch = searchParams.get('search') || '';

  const [localSearchInputTerm, setLocalSearchInputString] =
    useState(currentSearch);

  const navigate = useNavigate();

  useEffect(() => {
    setLocalSearchInputString(currentSearch);
  }, [currentSearch]);

  const structuralCategoriesList = sidebarData?.categories || [];
  const structuralRecentPostsList = sidebarData?.recentPosts || [];
  const structuralPopularTagsList = sidebarData?.popularTags || [];

  if (isMobileTop) {
    return (
      <div className="grid min-w-0 grid-cols-1 items-start gap-4 font-kanit md:grid-cols-2 md:gap-12">
        <SearchWidget 
          onSearchSubmit={onSearchSubmit} 
          localSearchInputTerm={localSearchInputTerm} 
          setLocalSearchInputString={setLocalSearchInputString} 
        />
        <CategoriesWidget 
          categories={structuralCategoriesList} 
          activeCategorySlug={activeCategorySlug} 
          onCategorySelect={onCategorySelect} 
        />
      </div>
    );
  }

  return (
    <div className="space-y-8 font-kanit md:space-y-12">
      {/* Desktop Search & Categories */}
      <Reveal enabled={animateText} direction="left" duration={0.4} amount="some" className="hidden lg:block" contentClassName="space-y-12">
        <SearchWidget 
          onSearchSubmit={onSearchSubmit} 
          localSearchInputTerm={localSearchInputTerm} 
          setLocalSearchInputString={setLocalSearchInputString} 
        />
        <CategoriesWidget 
          categories={structuralCategoriesList} 
          activeCategorySlug={activeCategorySlug} 
          onCategorySelect={onCategorySelect} 
        />
      </Reveal>

      {/* Dynamic Recent Posts Timeline Feeds */}
      {structuralRecentPostsList.length > 0 && (
        <div className="space-y-6 pt-4">
          <Reveal enabled={animateText} direction="left" duration={0.4} amount="some"><h3 className="font-kanit text-[28px] font-medium leading-none text-zinc-900 mb-3 md:mb-6">Recent Posts</h3></Reveal>
          {structuralRecentPostsList.map((post) => {
            const computedThumbImgLink = resolveAssetUrl(post.featuredImage?.thumbnailUrl || post.featuredImage?.url, defaultThumbnailPlaceholder);
            const categoryName = post.categories?.[0]?.name;
            return (
              <div 
                key={post.id || post.slug} 
                onClick={() => navigate(`/blog/${post.slug}`)} 
                className="flex items-center gap-4 sm:gap-5 group cursor-pointer border-b border-zinc-100 pb-5 last:border-0"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden flex-shrink-0 border border-zinc-100 bg-zinc-50 shadow-sm">
                  <img 
                    src={computedThumbImgLink} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=300';
                    }}
                  />
                </div>
                <Reveal enabled={animateText} direction="left" duration={0.4} amount="some" className="flex-1 min-w-0" contentClassName="flex flex-col justify-center">
                  <h4 className="font-kanit font-medium text-zinc-900 text-base sm:text-lg mb-3 leading-snug line-clamp-2 text-left">
                    {post.title}
                  </h4>
                  <div className="flex items-center gap-3 flex-wrap">
                    {categoryName && (
                      <span className="px-3.5 py-1 bg-[#6CA844] text-white text-xs font-normal rounded-full tracking-wide">
                        {categoryName}
                      </span>
                    )}
                    <span className="text-zinc-600 text-xs sm:text-sm font-kanit">
                      {new Date(post.publishedAt || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      )}

      {/* Dynamic Taxonomies Tags Matrix Cloud */}
      {structuralPopularTagsList.length > 0 && (
        <Reveal enabled={animateText} direction="left" duration={0.4} amount="some">
          <h3 className="font-kanit text-[32px] md:text-[43px] font-medium leading-none text-zinc-900 mb-6 mt-6">Popular Tags</h3>
          <div className="flex flex-wrap justify-center gap-2.5">
            {structuralPopularTagsList.map((tag) => (
              <span 
                key={tag.id} 
                onClick={() => onTagSelect && onTagSelect(tag.slug)}
                className="px-4 py-2 border border-zinc-200 rounded-full text-[12px] md:text-[13px] font-medium text-zinc-600 hover:border-[#6CA844] hover:text-[#6CA844] cursor-pointer bg-white hover:bg-green-50/20 transition-all shadow-sm font-kanit"
              >
                {tag.name}
              </span>
            ))}
          </div>
        </Reveal>
      )}
    </div>
  );
};

export default BlogSidebar;
