import React, { useEffect } from 'react';
import GulmoHero from '../components/gulmo/GulmoHero';
import RipplesIntroSection from '../components/ripples/RipplesIntroSection';
import GulmoTerrariumSection from '../components/gulmo/GulmoTerrariumSection';
import GulmoQuoteSection from '../components/gulmo/GulmoQuoteSection';
import GulmoForestOrganismSection from '../components/gulmo/GulmoForestOrganismSection';
import GulmoOurProjectsSection from '../components/gulmo/GulmoOurProjectsSection';
import GulmoLetsBeginSection from '../components/gulmo/GulmoLetsBeginSection';
import RipplesNatureAquariumSection from '../components/ripples/RipplesNatureAquariumSection';
import RipplesLetsBeginSection from '../components/ripples/RipplesLetsBeginSection';
import GetStartedCtaSection from '../components/nature_homepage/GetStartedCtaSection';

const GulmoPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#070e06] text-white font-sans antialiased">
      <GulmoHero />

      <RipplesIntroSection showQuoteBanner={false} />

      <GulmoTerrariumSection />

      <GulmoQuoteSection />

      <GulmoForestOrganismSection />

      <GulmoOurProjectsSection />

      <GulmoLetsBeginSection />

      <GetStartedCtaSection />
    </div>
  );
};

export default GulmoPage;