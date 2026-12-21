import apiClient from './client';
import { DEFAULT_MEGA_MENU, MEGA_MENU_KEY, mergeMegaMenu } from '../config/offeringsMegaMenu';

let cachedMegaMenuContent = null;
let megaMenuRequest = null;

export const preloadOfferingsMegaMenu = () => {
  if (cachedMegaMenuContent) return Promise.resolve(cachedMegaMenuContent);
  if (megaMenuRequest) return megaMenuRequest;

  megaMenuRequest = apiClient.get(`/cms/section/${MEGA_MENU_KEY}`)
    .then((res) => {
      cachedMegaMenuContent = mergeMegaMenu(res.data?.data?.content);
      return cachedMegaMenuContent;
    })
    .catch((error) => {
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
