import React, { useState, useEffect, useLayoutEffect } from 'react';
import { useParams, Link, useNavigate, createSearchParams } from 'react-router-dom';
import { blogsApi } from '../api/blogs';
import Reveal from '../animations/Reveal';
import BlogDetailHero from '../components/blog/BlogDetailHero';
import BlogBlockParser from '../components/blog/BlogBlockParser';
import BlogSidebar from '../components/blog/BlogSidebar';
import BlogReviews from '../components/blog/BlogReviews';
import GetStartedCtaSection from '../components/nature_homepage/GetStartedCtaSection';
import apiClient from '../api/client';
import SEOHead from '../components/shared/SEOHead';
import SiteBreadcrumb from '../components/shared/SiteBreadcrumb';
import { normalizeKnowledgeCanonical, normalizeKnowledgePath } from '../utils/knowledgeRoutes';

const BlogDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [ctaData, setCtaData] = useState(null);
  const [loading, setLoading] = useState(true);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [slug]);

  useEffect(() => {
    let cancelled = false;

    const fetchPostDetails = async () => {
      setLoading(true);
      try {
        apiClient.get('/cms/section/nc_homepage_cta')
          .then(res => {
            if (!cancelled) setCtaData(res.data?.data?.content);
          })
          .catch(console.error);

        const response = await blogsApi.getPublicBlogBySlug(slug);
        if (cancelled) return;
        setData(response.data);
      } catch (error) {
        if (cancelled) return;
        console.error("Error fetching blog post:", error);

        if (error.response?.status === 301 && error.response?.data?.data?.redirect) {
          navigate(normalizeKnowledgePath(error.response.data.data.newUrl), { replace: true });
          return;
        }

        if (error.response?.status === 404) {
          navigate('/404', { replace: true });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchPostDetails();
    return () => {
      cancelled = true;
    };
  }, [slug, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#6CA844] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!data) return null;

  const { blog, sidebar, navigationSiblings } = data;
  const canonicalUrl = normalizeKnowledgeCanonical(blog.canonicalUrl, window.location.origin);
  const goToListing = (filter) => navigate({ pathname: '/knowledge', search: `?${createSearchParams(filter)}` });

  return (
    <div className="min-h-screen bg-white font-kanit">
      <SEOHead data={{ ...blog, canonicalUrl }} type="blog" />

      <BlogDetailHero post={blog} />
      <SiteBreadcrumb />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl mt-16 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          <div className="lg:col-span-8">
            <article className="bg-transparent">

              <Reveal direction="right" duration={0.4} amount="some" className="mb-6" contentClassName="flex flex-wrap items-center gap-4">
                {blog.categories?.map(cat => (
                  <span key={cat.id} className="px-4 py-1.5 bg-[#6CA844] text-white text-xs font-bold rounded-full uppercase tracking-widest">
                    {cat.name}
                  </span>
                ))}
                <span className="text-zinc-500 text-sm font-medium">
                  {new Date(blog.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
                <span className="text-zinc-400 text-sm font-medium">• {blog.readingTime} min read</span>
              </Reveal>

              <Reveal direction="right" duration={0.4} amount="some" className="mb-8">
                <h1 className="font-kanit text-[36px] md:text-[50px] font-medium text-zinc-900 leading-[1.1] tracking-tight">
                  {blog.title}
                </h1>
              </Reveal>

              <div className="blog-content-wrapper">
                <BlogBlockParser contentPayload={blog.content} animateText />
              </div>
              <div className="flex flex-col md:flex-row justify-between items-start border-y-2 border-zinc-200 pt-8 pb-8 mt-16 mb-8 gap-8">
                {navigationSiblings?.prev ? (
                  <Link to={`/knowledge/${navigationSiblings.prev.slug}`} className="group w-full md:w-1/2 flex flex-col items-start">
                    <div className="flex items-center gap-2 text-zinc-400 font-bold text-[13px] tracking-widest uppercase mb-3 group-hover:text-[#6CA844] transition-colors">
                      <span className="text-lg leading-none">&larr;</span> Previous Post
                    </div>
                    <div className="font-kanit font-bold text-lg md:text-xl leading-snug text-zinc-900 group-hover:text-[#6CA844] transition-colors pr-4">
                      {navigationSiblings.prev.title}
                    </div>
                  </Link>
                ) : <div className="w-full md:w-1/2" />}

                {navigationSiblings?.next && (
                  <Link to={`/knowledge/${navigationSiblings.next.slug}`} className="group w-full md:w-1/2 flex flex-col items-start md:items-end text-left md:text-right">
                    <div className="flex items-center gap-2 text-zinc-400 font-bold text-[13px] tracking-widest uppercase mb-3 group-hover:text-[#6CA844] transition-colors">
                      Next Post <span className="text-lg leading-none">&rarr;</span>
                    </div>
                    <div className="font-kanit font-bold text-lg md:text-xl leading-snug text-zinc-900 group-hover:text-[#6CA844] transition-colors md:pl-4">
                      {navigationSiblings.next.title}
                    </div>
                  </Link>
                )}
              </div>

              {blog.allowFeedback === true && (
                <BlogReviews key={blog.id} slug={blog.slug} />
              )}
            </article>
          </div>

          <div className="lg:col-span-4">
            <BlogSidebar animateText
              sidebarData={sidebar}
              onSearchSubmit={(term) => goToListing({ search: term })}
              onCategorySelect={(slug) => goToListing({ categorySlug: slug })}
              onTagSelect={(slug) => goToListing({ tagSlug: slug })}
            />
          </div>
        </div>
      </div>
      <GetStartedCtaSection data={ctaData} />
    </div>
  );
};

export default BlogDetail;
