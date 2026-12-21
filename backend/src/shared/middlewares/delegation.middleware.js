import { StatusCodes } from "http-status-codes";
import { prisma } from "../../config/db.js";
import { AppError } from "../errors/AppError.js";
import { getUserPermissions } from "../../modules/auth/auth.repository.js";
import { canDelegatePermissions, getRoleSlug } from "../utils/permissionPolicy.js";
import { normalizeEmail } from "../utils/normalizeEmail.js";

const deny = () => new AppError(
  "You cannot manage or grant access beyond your assigned permissions.",
  StatusCodes.FORBIDDEN
);

const check = (fn) => async (req, res, next) => {
  try {
    if (getRoleSlug(req.user) === "SUPER_ADMIN") return next();
    if (getRoleSlug(req.user) !== "ADMIN") throw deny();
    await fn(req);
    return next();
  } catch (error) {
    return next(error);
  }
};

const assertDelegable = (actor, slugs) => {
  if (!canDelegatePermissions(actor, slugs)) throw deny();
};

export const requireManageableUser = check(async (req) => {
  const where = req.params.id
    ? { id: req.params.id }
    : { email: normalizeEmail(req.body.email) };
  const target = await prisma.user.findUnique({
    where,
    select: { id: true, systemRole: { select: { slug: true } } },
  });
  if (!target) return; // Preserve existing service's missing-target behavior.
  if (getRoleSlug(target) === "SUPER_ADMIN") throw deny();
  assertDelegable(req.user, await getUserPermissions(target.id));
});

export const requireDelegableFunctionalRoles = check(async (req) => {
  const ids = req.body.functionalRoleIds || [];
  if (!ids.length) return;
  const roles = await prisma.functionalRolePermission.findMany({
    where: { functionalRoleId: { in: ids } },
    select: { permission: { select: { slug: true } } },
  });
  assertDelegable(req.user, roles.map(({ permission }) => permission.slug));
});

export const requireManageableRole = check(async (req) => {
  const mappings = await prisma.functionalRolePermission.findMany({
    where: { functionalRoleId: req.params.id },
    select: { permission: { select: { slug: true } } },
  });
  assertDelegable(req.user, mappings.map(({ permission }) => permission.slug));
});

export const requireDelegablePermissionIds = check(async (req) => {
  const ids = req.body.permissionIds || [];
  if (!ids.length) return;
  const permissions = await prisma.permission.findMany({
    where: { id: { in: ids } },
    select: { slug: true },
  });
  assertDelegable(req.user, permissions.map(({ slug }) => slug));
});