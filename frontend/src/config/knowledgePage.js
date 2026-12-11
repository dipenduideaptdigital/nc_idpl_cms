export const KNOWLEDGE_PAGE_KEY = 'knowledge_page';

export const DEFAULT_KNOWLEDGE_PAGE = {
  heading: 'our blog',
  // null keeps the original bundled image; an empty string removes it.
  backgroundImage: null,
};

export function normalizeKnowledgePage(content) {
  return {
    heading: typeof content?.heading === 'string'
      ? content.heading : DEFAULT_KNOWLEDGE_PAGE.heading,
    backgroundImage: typeof content?.backgroundImage === 'string'
      ? content.backgroundImage : DEFAULT_KNOWLEDGE_PAGE.backgroundImage,
  };
}
