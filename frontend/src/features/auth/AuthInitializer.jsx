import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { verifySession } from './authThunks';
import { logout, syncRefreshedUser } from './authSlice';

const AuthInitializer = ({ children }) => {
  const dispatch = useDispatch();

  const isInitializing = useSelector(
    (state) => state.auth.isInitializing
  );

  useEffect(() => {
    dispatch(verifySession());

    const handleLogout = () => {
      dispatch(logout());
    };

    const handlePermissionsRefreshed = (event) => {
      dispatch(syncRefreshedUser(event.detail));
    };

    window.addEventListener(
      'auth:logout',
      handleLogout
    );
    window.addEventListener('auth:permissions-refreshed', handlePermissionsRefreshed);

    return () => {
      window.removeEventListener(
        'auth:logout',
        handleLogout
      );
      window.removeEventListener('auth:permissions-refreshed', handlePermissionsRefreshed);
    };
  }, [dispatch]);

  if (isInitializing) {
    return (
      <div className="min-h-screen w-full bg-zinc-950 flex items-center justify-center">
        <span className="w-8 h-8 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  }

  return children;
};

export default AuthInitializer;