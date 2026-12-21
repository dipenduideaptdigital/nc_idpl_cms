import { Router } from "express";
import { authenticate } from "../../shared/middlewares/authenticate.middleware.js";
import { authorizeSystemRoles } from "../../shared/middlewares/authorize.middleware.js";
import { requirePermission } from "../../shared/middlewares/permission.middleware.js";
import { validate } from "../../shared/middlewares/validate.middleware.js";
import { requireManageableRole, requireDelegablePermissionIds } from "../../shared/middlewares/delegation.middleware.js";
import { createFunctionalRoleSchema, updateFunctionalRoleSchema, roleIdParamSchema } from "./roles.validation.js";
import * as controller from "./roles.controller.js";

const router = Router();

router.use(authenticate, authorizeSystemRoles("SUPER_ADMIN", "ADMIN"));

router.get("/permissions", requirePermission("role.view"), controller.getSystemPermissionsController);

router.post("/", requirePermission("role.create"), validate(createFunctionalRoleSchema, "body"), requireDelegablePermissionIds, controller.createRoleController);
router.get("/", requirePermission("role.view"), controller.getAllRolesController);
router.get("/:id", requirePermission("role.view"), validate(roleIdParamSchema, "params"), controller.getRoleDetailsController);
router.patch("/:id", requirePermission("role.edit"), validate(roleIdParamSchema, "params"), validate(updateFunctionalRoleSchema, "body"), requireManageableRole, requireDelegablePermissionIds, controller.updateRoleController);
router.delete("/:id", requirePermission("role.delete"), validate(roleIdParamSchema, "params"), requireManageableRole, controller.deleteRoleController);

export default router;