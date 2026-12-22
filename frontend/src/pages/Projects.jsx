import React, { useState, useEffect } from 'react';
import SEOHead from '../components/shared/SEOHead';
import NatureNavbar from '../components/nature_homepage/NatureNavbar';
import NatureFooter from '../components/nature_homepage/NatureFooter';
import PageRenderer from '../components/shared/PageRenderer';
import { pagesApi } from '../api/pages';
import useScrollAnimation from '../hooks/useScrollAnimation';
import { getProjectsPageContent } from '../utils/projectsPage';

const Projects = () => {
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);

  useScrollAnimation();

  useEffect(() => {
    document.title = 'Our Projects | NatureCube';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    let active = true;
    pagesApi.getPublicPageBySlug('projects')
      .then(({ data }) => { if (active) setPageData(data); })
      .catch(() => { if (active) setPageData(null); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  if (loading) {
    return (
      <div className="w-full h-screen bg-white flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-zinc-200 border-t-[#7BA641] rounded-full animate-spin"></div>
      </div>
    );
  }

  const { blocks } = getProjectsPageContent(pageData?.content);
  const hasBanner = blocks.some((block) => block.type === 'projectsBanner' && block.data?.isVisible !== false);

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-kanit flex flex-col antialiased">
      <SEOHead
        data={{
          title: pageData?.metaTitle || 'Our Projects | NatureCube',
          metaDescription: pageData?.metaDescription || 'Explore our bespoke aquascape, paludarium, and living art projects.'
        }}
        type="page"
      />

      {!hasBanner && <NatureNavbar solidBackground />}
      <div className={hasBanner ? undefined : 'pt-24'}>
        {blocks.length > 0 && <PageRenderer blocks={blocks} lightBackground fillViewport={false} />}
      </div>

      <NatureFooter />
    </div>
  );
};

export default Projects;
