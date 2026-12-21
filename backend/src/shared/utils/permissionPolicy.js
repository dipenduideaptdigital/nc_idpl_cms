export const getRoleSlug = (user) =>
  typeof user?.systemRole === "string" ? user.systemRole : user?.systemRole?.slug;

export const hasPermission = (user, permission) => {
  const role = getRoleSlug(user);
  if (role === "SUPER_ADMIN") return true;
  return role === "ADMIN" &&
    Array.isArray(user?.permissions) &&
    user.permissions.includes(permission);
};

export const canDelegatePermissions = (actor, permissions) =>
  getRoleSlug(actor) === "SUPER_ADMIN" ||
  (getRoleSlug(actor) === "ADMIN" &&
    Array.isArray(permissions) &&
    permissions.every((permission) => hasPermission(actor, permission)));

export const isLiveOrScheduled = (record) =>
  record?.status === "PUBLISHED" ||
  record?.status === "SCHEDULED" ||
  Boolean(record?.scheduledUpdateAt);