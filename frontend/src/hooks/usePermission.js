import { useSelector } from 'react-redux';

export const usePermission = () => {
  const user = useSelector(
    (state) => state.auth.user
  );

  const hasPermission = (requiredPermission) => {
    if (!user) return false;

    const systemRoleSlug =
      typeof user.systemRole === 'string'
        ? user.systemRole
        : user.systemRole?.slug;

    if (systemRoleSlug === 'SUPER_ADMIN') {
      return true;
    }
    if (systemRoleSlug !== 'ADMIN') return false;

    const userPermissions =
      user.permissions || [];

    if (Array.isArray(userPermissions)) {
      return userPermissions.includes(
        requiredPermission
      );
    }

    return false;
  };

  return { hasPermission };
};