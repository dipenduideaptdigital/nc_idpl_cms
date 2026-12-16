import React, { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { blogsApi } from '../../api/blogs';
import { resolveAssetUrl } from '../../utils/assetResolver';
import BlogSidebar from './BlogSidebar';
import defaultThumbnail from '../../assets/blog/sample1.png';

const BlogContent = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const resultsRef = useRef(null);

  const [posts, setPosts] = useState([]);
  const [meta, setMeta] = useState(null);
  const [sidebarData, setSidebarData] = useState({ categories: [], popularTags: [], recentPosts: [] });
  const [loading, setLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const currentPage = parseInt(searchParams.get('page')) || 1;
  const currentCategory = searchParams.get('categorySlug') || '';
  const currentTag = searchParams.get('tagSlug') || '';
  const currentSearch = searchParams.get('search') || '';

  useEffect(() => {
    const controller = new AbortController();
    Promise.allSettled([
      blogsApi.getPublicCategories(),
      blogsApi.getPublicTags(),
      blogsApi.getPublicBlogs({ limit: 5 }, { signal: controller.signal }),
    ]).then(([categories, tags, recent]) => {
      if (controller.signal.aborted) return;
      setSidebarData({
        categories: categories.status === "fulfilled" ? categories.value.data || [] : [],
        popularTags: tags.status === "fulfilled" ? tags.value.data || [] : [],
        recentPosts: recent.status === "fulfilled" ? recent.value.data || [] : [],
      });
    });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setLoadFailed(false);
    blogsApi.getPublicBlogs({
      page: currentPage,
      limit: 3,
      categorySlug: currentCategory,
      tagSlug: currentTag,
      search: currentSearch,
    }, { signal: controller.signal })
      .then((response) => {
        if (controller.signal.aborted) return;
        setPosts(response.data || []);
        setMeta(response.meta);
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error("Failed to load blog results:", error);
        setPosts([]);
        setMeta(null);
        setLoadFailed(true);
      })
      .finally(() => {
        if (controller.signal.aborted) return;
        setLoading(false);
        setHasLoaded(true);
      });
    return () => controller.abort();
  }, [currentPage, currentCategory, currentTag, currentSearch, retryCount]);

  const updateFilters = (key, value) => {
    const newParams = new URLSearchParams(searchParams);

    const normalizedValue =
      typeof value === 'string' ? value.trim() : value;

    // Search across all blogs
    if (key === 'search') {
      newParams.delete('categorySlug');
      newParams.delete('tagSlug');
    }

    if (normalizedValue) {
      newParams.set(key, normalizedValue);
    } else {
      newParams.delete(key);
    }

    // Reset pagination whenever a filter changes
    if (key !== 'page') {
      newParams.delete('page');
    }

    if (newParams.toString() === searchParams.toString()) {
      if (loadFailed) setRetryCount(count => count + 1);
      return;
    }
    setSearchParams(newParams, { preventScrollReset: true });
    if (key === "page") resultsRef.current?.scrollIntoView({ block: "start" });
  };

  return (
    <div className="container mx-auto px-4 md:px-8 max-w-7xl mt-6 md:mt-16 mb-10 md:mb-24 md:min-h-[600px] font-kanit">

      <div className="mb-5 min-w-0 border-b border-zinc-200 pb-4 md:mb-12 md:pb-10 lg:hidden">
        <BlogSidebar
          sidebarData={sidebarData}
          activeCategorySlug={currentCategory}
          onSearchSubmit={(term) => updateFilters('search', term)}
          onCategorySelect={(slug) => updateFilters('categorySlug', slug)}
          isMobileTop={true}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">

        {/* Left Column: Blog Posts Engine */}
        <div ref={resultsRef} aria-busy={loading} className="scroll-mt-28 lg:col-span-8 space-y-9 md:space-y-16">
          <p role="status" className="sr-only">
            {loading ? "Updating articles" : !loadFailed && (posts.length ? posts.length + " articles shown" : "No articles found")}
          </p>
          {loading && !hasLoaded ? (
            // Zero Layout Shift (CLS) Skeleton Loaders
            [...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="w-full h-[400px] bg-zinc-200 rounded-none mb-6"></div>
                <div className="flex gap-2 mb-4">
                  <div className="h-6 w-24 bg-zinc-200 rounded-full"></div>
                  <div className="h-6 w-32 bg-zinc-200 rounded-full"></div>
                </div>
                <div className="h-10 bg-zinc-200 rounded-md w-3/4 mb-4"></div>
                <div className="h-4 bg-zinc-200 rounded-md w-full mb-2"></div>
                <div className="h-4 bg-zinc-200 rounded-md w-2/3"></div>
              </div>
            ))
          ) : posts.length > 0 ? (
            posts.map((post) => (
              <article key={post.id} className="group animate-in fade-in slide-in-from-bottom-4 duration-700">
                <Link
                    to={`/blog/${post.slug}`}
                    className="block rounded-none overflow-hidden mb-4 md:mb-6 bg-zinc-100 shadow-sm"
                  >
                    <img
                      src={resolveAssetUrl(post.featuredImage?.url, defaultThumbnail)}
                      alt={post.title}
                      className="block w-full h-auto object-contain"
                      loading="lazy"
                    />
                  </Link>

                <div className="flex items-center gap-4 mb-2.5 md:mb-4">
                  <div className="flex flex-wrap gap-2">
                    {post.categories?.map((cat) => (
                      <span key={cat.id} className="px-4 py-1.5 bg-[#6CA844] text-white text-[10px] sm:text-xs font-semibold rounded-full uppercase tracking-wider">
                        {cat.name}
                      </span>
                    ))}
                  </div>
                  <span className="text-zinc-500 text-sm font-medium">
                    {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>

                <Link to={`/blog/${post.slug}`} className="block">
                  <h2 className="font-kanit text-3xl sm:text-[43px] font-medium leading-[1.1] text-zinc-900 mb-2.5 md:mb-4 cursor-pointer line-clamp-2">
                    {post.title}
                  </h2>
                </Link>

                <p className="font-kanit font-normal text-zinc-500 mb-4 md:mb-6 leading-relaxed line-clamp-3 text-lg">
                  {post.excerpt || "Read the full article to explore deep insights and expert opinions on modern architectural and interior design concepts."}
                </p>

                <Link to={`/blog/${post.slug}`} className="inline-flex items-center text-zinc-900 text-sm font-bold border-b-[3px] border-zinc-900 pb-0.5 hover:text-[#6CA844] hover:border-[#6CA844] transition-colors uppercase tracking-wider">
                  Read More
                </Link>
              </article>
            ))
          ) : (
            // No Results Fallback UI
            <div className="text-center py-10 md:py-20 bg-white rounded-3xl border border-zinc-100 shadow-sm">
              <h3 className="text-2xl font-bold text-zinc-900 mb-2">{loadFailed ? "Articles could not be loaded" : "No Articles Found"}</h3>
              <p className="text-zinc-500 mb-6">{loadFailed ? "Try searching again or clear your filters." : "No posts match your current filters."}</p>
              <button
                onClick={() => {
                  if (loadFailed) setRetryCount(count => count + 1);
                  else setSearchParams({}, { preventScrollReset: true });
                }}
                className="px-6 py-2.5 bg-zinc-900 text-white rounded-full font-bold hover:bg-zinc-800 transition-colors"
              >
                {loadFailed ? "Retry" : "Clear all filters"}
              </button>
            </div>
          )}

          {/* Pagination Engine */}
          {meta && meta.totalPages > 1 && (
            <div className="flex justify-center items-center gap-3 md:gap-8 mt-6 md:mt-16 pt-2 md:pt-4 w-full mx-auto font-kanit">
              {/* Previous Page Arrow */}
              {currentPage > 1 && (
                <button 
                  onClick={() => updateFilters('page', currentPage - 1)}
                  className="w-10 h-10 sm:w-12 sm:h-12 aspect-square flex-shrink-0 rounded-full bg-[#6CA844] text-white flex items-center justify-center font-bold shadow-sm hover:bg-[#5b8f39] transition-all cursor-pointer"
                  aria-label="Previous Page"
                >
                  <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
                </button>
              )}
              
              {/* Numbered Page Buttons */}
              {Array.from({ length: meta.totalPages }, (_, index) => {
                const pageNum = index + 1;
                const isActive = pageNum === currentPage;
                
                return isActive ? (
                  <button
                    key={pageNum}
                    onClick={() => updateFilters('page', pageNum)}
                    className="w-10 h-10 sm:w-12 sm:h-12 aspect-square flex-shrink-0 rounded-full bg-[#6CA844] text-white flex items-center justify-center font-bold text-base sm:text-lg shadow-sm transition-all cursor-pointer font-kanit"
                  >
                    {pageNum}
                  </button>
                ) : (
                  <button
                    key={pageNum}
                    onClick={() => updateFilters('page', pageNum)}
                    className="px-3 sm:px-4 py-2 font-kanit font-bold text-zinc-900 text-base sm:text-lg hover:text-[#6CA844] transition-colors cursor-pointer flex-shrink-0"
                  >
                    {pageNum}
                  </button>
                );
              })}

              {/* Next Page Arrow */}
              {currentPage < meta.totalPages && (
                <button 
                  onClick={() => updateFilters('page', currentPage + 1)}
                  className="w-10 h-10 sm:w-12 sm:h-12 aspect-square flex-shrink-0 rounded-full bg-[#6CA844] text-white flex items-center justify-center font-bold shadow-sm hover:bg-[#5b8f39] transition-all cursor-pointer"
                  aria-label="Next Page"
                >
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Shared Relational Sidebar */}
        <div className="lg:col-span-4">
          <BlogSidebar
            sidebarData={sidebarData}
            activeCategorySlug={currentCategory}
            onSearchSubmit={(term) => updateFilters('search', term)}
            onCategorySelect={(slug) => updateFilters('categorySlug', slug)}
            onTagSelect={(slug) => updateFilters('tagSlug', slug)}
          />
        </div>
      </div>
    </div>
  );
};

export default BlogContent;