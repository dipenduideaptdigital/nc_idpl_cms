import { Router } from "express";
import { authenticate } from "../../shared/middlewares/authenticate.middleware.js";
import { authorizeSystemRoles } from "../../shared/middlewares/authorize.middleware.js";
import { validate } from "../../shared/middlewares/validate.middleware.js";
import { dashboardChartQuerySchema, dashboardRecentEntriesQuerySchema } from "./dashboard.validation.js";
import * as controller from "./dashboard.controller.js";

const router = Router();

router.use(authenticate, authorizeSystemRoles("SUPER_ADMIN"));
router.get("/metrics", controller.getDashboardStatsController);
router.get(
  "/chart", 
  validate(dashboardChartQuerySchema, "query"), 
  controller.getDashboardChartController
);
router.get("/activity", controller.getDashboardActivityController);
router.get("/recent-entries",validate(dashboardRecentEntriesQuerySchema, "query"),controller.getRecentEntriesController);
router.get("/export-leads", controller.exportLeadsController);

router.get(
  "/report",
  authorizeSystemRoles("SUPER_ADMIN"),
  controller.getDashboardReportController
);

export default router;