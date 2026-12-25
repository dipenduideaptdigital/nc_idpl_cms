export const SHOP_COMING_SOON_KEY = 'shop_coming_soon';

export const DEFAULT_SHOP_COMING_SOON = {
  seoTitle: 'Store — Coming Soon',
  seoDescription: 'Good things take root. The NatureCube online store is growing. Living art for your space is on its way.',
  eyebrow: 'Store / Coming soon',
  headingLine1: 'Good things',
  headingAccent: 'Grow Slowly.',
  description: 'Our online store is on its way. Bring a little more nature into your space, soon.',
  primaryButtonText: 'Explore NatureCube',
  primaryButtonLink: '/',
  secondaryButtonText: 'Get in touch',
  secondaryButtonLink: '/contact',
  // null keeps the bundled artwork; an empty string explicitly removes the image.
  image: null,
  imageAlt: 'A lush glass aquascape with ferns, moss, driftwood and small fish on a limestone plinth',
  backgroundImage: '',
  isFooterVisible: true,
  footerTagline: 'Nature, closer than ever.',
  footerItems: ['Aquascapes', 'Terrariums', 'Living art'],
};

const TEXT_FIELDS = [
  'seoTitle',
  'seoDescription',
  'eyebrow',
  'headingLine1',
  'headingAccent',
  'description',
  'primaryButtonText',
  'primaryButtonLink',
  'secondaryButtonText',
  'secondaryButtonLink',
  'imageAlt',
  'footerTagline',
];

/**
 * Merges saved CMS values onto defaults while preserving intentional empty removals.
 */
export function normalizeShopComingSoon(content) {
  const source = content && typeof content === 'object' ? content : {};
  const result = { ...DEFAULT_SHOP_COMING_SOON };

  for (const field of TEXT_FIELDS) {
    if (typeof source[field] === 'string') {
      result[field] = source[field];
    }
  }

  if (source.image === null || typeof source.image === 'string') {
    result.image = source.image;
  }

  if (source.backgroundImage === null || typeof source.backgroundImage === 'string') {
    result.backgroundImage = source.backgroundImage ?? '';
  }

  if (typeof source.isFooterVisible === 'boolean') {
    result.isFooterVisible = source.isFooterVisible;
  }

  if (Array.isArray(source.footerItems)) {
    result.footerItems = source.footerItems
      .filter((item) => typeof item === 'string')
      .slice(0, 10);
  }

  return result;
}

/**
 * Sanitizes CTA links to safe internal paths or HTTP/HTTPS URLs.
 */
export function safeShopLink(value, fallback = '/') {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (!trimmed) return fallback;
  if (/^\/(?![/\\])[^\\\s]*$/.test(trimmed)) return trimmed;
  if (/^https?:\/\/[^\s]+$/i.test(trimmed)) return trimmed;
  return fallback;
}
