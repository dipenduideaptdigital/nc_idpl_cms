import { Router } from "express";
import { getDynamicSectionController, updateDynamicSectionController, getMultipleDynamicSectionsController } from "./cms.controller.js";
import { authenticate } from "../../shared/middlewares/authenticate.middleware.js";
import { authorizeSystemRoles } from "../../shared/middlewares/authorize.middleware.js";
import { dynamicCmsValidator } from "../../shared/middlewares/dynamicValidate.middleware.js";

const router = Router();

import { requirePermission } from "../../shared/middlewares/permission.middleware.js";
import { requireCmsSectionPermission } from "./cms.permissions.js";

const privateRouting = [
  authenticate,
  authorizeSystemRoles("SUPER_ADMIN", "ADMIN"),
  requirePermission("settings.manage")
];

router.get("/sections", (req, res, next) => {
  const keys = req.query.keys;
  if (typeof keys === "string" && keys.split(",").some(k => k.trim() === "contact_routing_settings")) {
    return res.status(403).json({ success: false, message: "Use the protected routing endpoint." });
  }
  next();
}, getMultipleDynamicSectionsController);

router.get("/section/:sectionKey", (req, res, next) => {
  if (req.params.sectionKey !== "contact_routing_settings") return next("route");
  next();
}, ...privateRouting, getDynamicSectionController);

router.put("/section/:sectionKey", (req, res, next) => {
  if (!["contact_routing_settings", "snowfall_settings"].includes(req.params.sectionKey)) {
    return next("route");
  }
  next();
}, ...privateRouting, dynamicCmsValidator, updateDynamicSectionController);
router.get("/section/:sectionKey", getDynamicSectionController);

router.use(authenticate, authorizeSystemRoles("SUPER_ADMIN", "ADMIN"));

router.put(
  "/section/:sectionKey", 
  requireCmsSectionPermission,
  dynamicCmsValidator, 
  updateDynamicSectionController
);

export default router;