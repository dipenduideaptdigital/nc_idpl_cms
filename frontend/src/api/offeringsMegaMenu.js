import apiClient from './client';
import { DEFAULT_MEGA_MENU, MEGA_MENU_KEY, mergeMegaMenu } from '../config/offeringsMegaMenu';

let cachedMegaMenuContent = null;
let megaMenuRequest = null;

// The menu is visible immediately on hover, so share one CMS request and warm
// it from the navbar before a visitor opens the panel.
export const preloadOfferingsMegaMenu = () => {
  if (cachedMegaMenuContent) return Promise.resolve(cachedMegaMenuContent);
  if (megaMenuRequest) return megaMenuRequest;

  megaMenuRequest = apiClient.get(`/cms/section/${MEGA_MENU_KEY}`)
    .then((res) => {
      cachedMegaMenuContent = mergeMegaMenu(res.data?.data?.content);
      return cachedMegaMenuContent;
    })
    .catch((error) => {
      // The designed fallback remains available only when the CMS cannot respond.
      console.warn('Mega menu fallback:', error.message);
      cachedMegaMenuContent = DEFAULT_MEGA_MENU;
      return cachedMegaMenuContent;
    })
    .finally(() => {
      megaMenuRequest = null;
    });

  return megaMenuRequest;
};

export const getCachedOfferingsMegaMenu = () => cachedMegaMenuContent;
