import { requirePermission } from "../../shared/middlewares/permission.middleware.js";

const PAGE_EDITOR_KEYS = new Set([
  "global_offerings_mega_menu",
  "nc_contact_page",
  "knowledge_page",
  "shop_coming_soon",
  "nc_homepage_hero",
  "nc_homepage_mandalas",
  "nc_homepage_living_art",
  "nc_homepage_showcase",
  "nc_homepage_plant_display",
  "nc_homepage_services",
  "nc_homepage_learn_together",
  "nc_homepage_partners",
  "nc_homepage_blogs",
  "nc_homepage_what_they_say",
  "nc_homepage_cta",
  "gulmo_hero",
  "gulmo_terrarium",
  "gulmo_quote",
  "gulmo_forest_organism",
  "gulmo_our_projects",
  "gulmo_lets_begin",
  "gulmo_concept",
]);

export const requireCmsSectionPermission = (req, res, next) => {
  if (req.params.sectionKey === "faq_banner") {
    return requirePermission("faq.edit")(req, res, next);
  }
  const permission = PAGE_EDITOR_KEYS.has(req.params.sectionKey)
    ? "page.edit"
    : "settings.manage";
  return requirePermission(permission)(req, res, next);
};
