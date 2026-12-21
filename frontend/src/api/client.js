import axios from 'axios';

// base instance
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Variables to handle multiple simultaneous requests during token refresh
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Request Interceptor, Attach Access Token to every request
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const bypassToken = urlParams.get('maintenance_bypass');
      if (bypassToken) {
        config.params = { ...config.params, maintenance_bypass: bypassToken };
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response, async (error) => {
    if (!error || !error.config) {
      return Promise.reject(error);
    }

    if (error.response?.status === 503 && error.response?.data?.isMaintenance) {
      window.dispatchEvent(
        new CustomEvent('system:maintenance', {
          detail: error.response.data
        })
      );
      return Promise.reject(error);
    }

    const originalRequest = error.config;

    if (
      !error.response ||
      error.response.status !== 401 ||
      originalRequest._retry ||
      originalRequest.url.includes('/auth/login') ||
      originalRequest.url.includes('/auth/admin-login') ||
      originalRequest.url.includes('/auth/refresh-token')
    ) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      originalRequest._retry = true;
      return new Promise(function (resolve, reject) {
        failedQueue.push({ resolve, reject });
      })
        .then((token) => {
          originalRequest.headers['Authorization'] = `Bearer ${token}`;
          return apiClient(originalRequest);
        })
        .catch((err) => {
          return Promise.reject(err);
        });
    }

    originalRequest._retry = true;
    isRefreshing = true;
    const refreshStartedWithToken = localStorage.getItem('accessToken');

    try {
      const { data } = await axios.post(
        `${apiClient.defaults.baseURL}/auth/refresh-token`,
        {},
        { withCredentials: true }
      );

      const newAccessToken = data.data.accessToken;

      if (localStorage.getItem('accessToken') !== refreshStartedWithToken) {
        throw new Error('Session changed during refresh.');
      }

      localStorage.setItem('accessToken', newAccessToken);
      originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;

      if (data.data.user) {
        window.dispatchEvent(new CustomEvent('auth:permissions-refreshed', {
          detail: data.data.user,
        }));
      }

      // Process all queued requests with the new token
      processQueue(null, newAccessToken);

      return apiClient(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);

      if (localStorage.getItem('accessToken') === refreshStartedWithToken) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
        window.dispatchEvent(new Event('auth:logout'));
      }

      return Promise.reject(refreshError);
    } finally {
      // Release the lock
      isRefreshing = false;
    }
  }
);

export default apiClient;