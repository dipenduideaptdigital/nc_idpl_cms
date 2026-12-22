export const PROJECTS_LISTING_DEFAULTS = {
  title: 'OUR PROJECTS',
  subHeadline: 'It is a long established fact that a reader will be distracted.\nAt Naturecube, we take students from schools and colleges on extensive field tours to natural surroundings\nand nature reserves,',
  description: 'At Naturecube, we take students from schools and colleges on extensive field tours to natural surroundings and nature reserves, teaching them about nature, conservation, and ecosystem functions. Using both outdoor environments and our gallery’s aquariums and terrariums as models.',
  categories: ['ALL', 'RESIDENTIAL', 'COMMERCIAL', 'LANDSCAPE', 'INTERIOR'],
  layout: 'mosaic',
};

export function getProjectCategoryRows(categories) {
  if (Array.isArray(categories)) return categories;
  return typeof categories === 'string' && categories.trim() ? categories.split(/\r?\n/) : [];
}

export function getProjectCategories(categories) {
  const names = getProjectCategoryRows(categories).map((category) => category.trim().toUpperCase()).filter(Boolean);
  return [...new Set(names)];
}

const PROJECTS_CTA_DEFAULTS = {
  titlePart1: 'LIVING',
  titlePart2: 'art',
  headline: 'It is a long established<br />fact that a reader will be<br />distracted.',
  subtext: 'It is a long established fact that a reader will be distracted.',
  buttonText: "LET'S GET STARTED",
  buttonLink: '/contact',
};

export function getProjectsPageContent(content) {
  if (content?.projectsLayout === true) return content;

  const blocks = [...(content?.blocks || [])];
  const firstBanner = blocks.findIndex((block) => block.type === 'projectsBanner');
  if (firstBanner === -1) blocks.unshift({ type: 'projectsBanner', data: {} });

  if (!blocks.some((block) => block.type === 'projectsListing')) {
    const cta = blocks.findIndex((block) => block.type === 'getStartedCta');
    const banner = blocks.findLastIndex((block) => block.type === 'projectsBanner');
    const listingIndex = cta > banner ? cta : banner + 1;
    blocks.splice(listingIndex, 0, { type: 'projectsListing', data: { ...PROJECTS_LISTING_DEFAULTS } });
  }

  if (!blocks.some((block) => block.type === 'getStartedCta')) {
    blocks.push({ type: 'getStartedCta', data: { ...PROJECTS_CTA_DEFAULTS } });
  }

  return { ...content, blocks, projectsLayout: true };
}
