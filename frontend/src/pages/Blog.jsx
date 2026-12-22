import { useEffect, useLayoutEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import BlogHero from '../components/blog/BlogHero';
import BlogContent from '../components/blog/BlogContent';
import GetStartedCtaSection from '../components/nature_homepage/GetStartedCtaSection';
import apiClient from '../api/client';
import useScrollAnimation from '../hooks/useScrollAnimation';
import SiteBreadcrumb from '../components/shared/SiteBreadcrumb';
import SEOHead from '../components/shared/SEOHead';
import { KNOWLEDGE_PAGE_KEY, DEFAULT_KNOWLEDGE_PAGE, normalizeKnowledgePage } from '../config/knowledgePage';

const KnowledgeSEO = ({ heroData }) => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('categorySlug');
  const search = searchParams.get('search');
  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const baseTitle = heroData.heading.trim() || 'Knowledge';
  const title = search ? `Search: "${search}" - ${baseTitle}`
    : category ? `${category} - ${baseTitle}` : baseTitle;
  const canonical = new URL('/knowledge', window.location.origin);
  for (const key of ['categorySlug', 'tagSlug']) {
    if (searchParams.get(key)) canonical.searchParams.set(key, searchParams.get(key));
  }
  if (page > 1) canonical.searchParams.set('page', String(page));

  return (
    <SEOHead data={{
      title: page > 1 ? `${title} - Page ${page}` : title,
      metaDescription: 'Explore NatureCube articles on aquariums, terrariums, plants and bringing nature into your space.',
      canonicalUrl: canonical.href,
      noIndex: Boolean(search),
      ...(heroData.backgroundImage ? { ogImage: { url: heroData.backgroundImage } } : {}),
    }} />
  );
};

const Blog = () => {
  const [ctaData, setCtaData] = useState(null);
  const [heroData, setHeroData] = useState(DEFAULT_KNOWLEDGE_PAGE);
  const [heroLoading, setHeroLoading] = useState(true);
  useScrollAnimation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    apiClient.get(`/cms/section/${KNOWLEDGE_PAGE_KEY}`, { signal: controller.signal })
      .then(res => {
        if (!controller.signal.aborted) setHeroData(normalizeKnowledgePage(res.data?.data?.content));
      })
      .catch(error => {
        if (!controller.signal.aborted) console.error('Could not load Knowledge banner:', error);
      })
      .finally(() => { if (!controller.signal.aborted) setHeroLoading(false); });
    apiClient.get('/cms/section/nc_homepage_cta', { signal: controller.signal })
      .then(res => setCtaData(res.data?.data?.content))
      .catch(error => { if (!controller.signal.aborted) console.error(error); });
    return () => controller.abort();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 pb-10 md:pb-24 font-kanit">
      <KnowledgeSEO heroData={heroData} />
      <BlogHero data={heroData} loading={heroLoading} />
      <SiteBreadcrumb />
      <BlogContent />
      <GetStartedCtaSection data={ctaData} />
    </div>
  );
};

export default Blog;
