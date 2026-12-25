import React, { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { pagesApi } from '../api/pages';
import { ArrowLeft } from 'lucide-react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import PageRenderer from '../components/shared/PageRenderer';
import SEOHead from '../components/shared/SEOHead'; 
import MainLayout from '../components/layout/MainLayout';
import WhatsAppButton from '../components/shared/WhatsAppButton';
import { TemplateRenderer } from '../templates/shared/runtime/TemplateRenderer';
import LegalPageBanner from '../components/shared/LegalPageBanner';

const DynamicPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname; 
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useScrollAnimation();

  useEffect(() => {
    const fetchPage = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const slugToFetch = currentPath.startsWith('/') ? currentPath.slice(1) : currentPath;
        const response = await pagesApi.getPublicPageBySlug(slugToFetch);
        setPage(response.data);
        
      } catch (err) {
        console.error('Failed to load page:', err);
        if (err.response?.status === 301 && err.response?.data?.data?.redirect) {
          navigate(err.response.data.data.newUrl, { replace: true });
          return;
        }
        setError(err.response?.status === 404 ? 'not-found' : 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchPage();
  }, [currentPath, navigate]); 

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#070e06]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
      </div>
    );
  }

  if (error === 'not-found') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-white">
        <h1 className="text-6xl font-bold text-zinc-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-zinc-800 mb-2">Page Not Found</h2>
        <p className="text-zinc-500 mb-8 max-w-md mx-auto">The page you are looking for doesn't exist.</p>
        <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 bg-[#7BA641] text-white rounded-md font-medium shadow-lg hover:-translate-y-0.5 transition-transform">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </div>
    );
  }

  if (error || !page) return null;

  if (page.templateKey) {
    return (
      <MainLayout showBreadcrumb={false}>
        <SEOHead data={page} type="page" />
        <TemplateRenderer page={page} />
      </MainLayout>
    );
  }

  const blocks = page.content?.blocks || [];
  const isLegalPage = ['/privacy', '/terms'].includes(page.fullPath);

  const isCareerPage = blocks.some(
    block =>
      block.type === 'careerPage' &&
      block.data?.isVisible !== false
  );

  const hasAboutHorizontalBlock = blocks.some(
    block => block.type === 'aboutHorizontalScroll'
  );

  const hasMandalaHorizontalBlock = blocks.some(
    block => block.type === 'mandalaHorizontalScroll'
  );

  const resolvedTemplate = hasAboutHorizontalBlock
    ? 'about-page'
    : hasMandalaHorizontalBlock
      ? 'mandala-page'
      : page.template;

  const isFullScreenTemplate = [
    'about-page',
    'mandala-page',
  ].includes(resolvedTemplate);

  if (isFullScreenTemplate) {
    return (
      <>
        <SEOHead data={page} type="page" />

        <PageRenderer
          blocks={blocks}
          template={resolvedTemplate}
        />

        <WhatsAppButton />
      </>
    );
  }

  return (
    <MainLayout
      showBreadcrumb={false}
      lightBackground={isCareerPage}
    >
      <SEOHead data={page} type="page" />
      {isLegalPage && <LegalPageBanner title={page.title} image={page.featuredImage?.url} />}
      <PageRenderer
        blocks={page.content?.blocks}
        template={page.template}
        pageTitle={page.title}
        lightBackground={isLegalPage}
      />
    </MainLayout>
  );
};

export default DynamicPage;
