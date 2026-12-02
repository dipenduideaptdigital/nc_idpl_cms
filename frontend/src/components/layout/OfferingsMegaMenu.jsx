import React, { useEffect, useState } from 'react';
import apiClient from '../../api/client';
import OfferingsMegaMenuPanel from './OfferingsMegaMenuPanel';
import { getCachedOfferingsMegaMenu, preloadOfferingsMegaMenu } from '../../api/offeringsMegaMenu';

const defaultLinks = {
  ripple: '/ripples',
  gulmo: '/gulmo',
  prakriti: '/prakriti-lab',
};

export default function OfferingsMegaMenu({ links, ...props }) {
  const [content, setContent] = useState(getCachedOfferingsMegaMenu);
  useEffect(() => {
    let active = true;
    preloadOfferingsMegaMenu().then((nextContent) => {
      if (active) setContent(nextContent);
    });
    return () => { active = false; };
  }, []);
  const [resolvedLinks, setResolvedLinks] = useState(defaultLinks);

  useEffect(() => {
    if (links) return;
    let active = true;
    apiClient.get('/pages/public').then((response) => {
      const pages = response.data?.data || response.data || [];
      if (!Array.isArray(pages) || !active) return;
      const nextLinks = { ...defaultLinks };
      const templates = { 'ripple-page': 'ripple', 'gulmo-page': 'gulmo', 'prakriti-page': 'prakriti' };
      pages.forEach((page) => {
        const key = templates[page.template];
        if (key && page.slug) nextLinks[key] = `/${page.slug}`;
      });
      setResolvedLinks(nextLinks);
    }).catch((error) => {
      console.error('Failed to fetch mega menu links, using defaults.', error);
    });
    return () => { active = false; };
  }, [links]);

  return <OfferingsMegaMenuPanel {...props} content={content} isLoading={!content} links={{ ...resolvedLinks, ...links }} />;
}
