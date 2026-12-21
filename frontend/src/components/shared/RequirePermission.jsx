import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { usePermission } from '../../hooks/usePermission';

const RequirePermission = ({ permission, allOf = [], anyOf = [], superAdminOnly = false, children }) => {
  const { user, isAuthenticated, isInitializing } = useSelector((state) => state.auth);
  const { hasPermission } = usePermission();
  const role = typeof user?.systemRole === 'string' ? user.systemRole : user?.systemRole?.slug;

  if (isInitializing) {
    return <div className="p-8 text-sm text-zinc-500" role="status">Checking access…</div>;
  }
  if (!isAuthenticated || !['SUPER_ADMIN', 'ADMIN'].includes(role)) {
    return <Navigate to="/login?mode=admin" replace />;
  }

  const allowed = (!superAdminOnly || role === 'SUPER_ADMIN') &&
    (!permission || hasPermission(permission)) &&
    allOf.every(hasPermission) &&
    (anyOf.length === 0 || anyOf.some(hasPermission));

  if (!allowed) {
    return (
      <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center bg-white dark:bg-zinc-900">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Access denied</h2>
        <p className="mt-2 text-sm text-zinc-500">Your assigned role does not grant access to this page.</p>
        <Link to="/admin" className="inline-block mt-5 px-4 py-2 rounded-lg bg-blue-600 text-white">
          Back to admin
        </Link>
      </section>
    );
  }

  return children;
};

export default RequirePermission;