import apiClient from './client';

export const dashboardApi = {
  getReport: async (signal) => {
    const response = await apiClient.get(
      '/admin/dashboard/report',
      {
        signal,
        timeout: 25000
      }
    );

    return response.data;
  },
  getMetrics: async () => {
    const response = await apiClient.get('/admin/dashboard/metrics');
    return response.data;
  },

  getChartTimeline: async (range = '30D') => {
    const response = await apiClient.get('/admin/dashboard/chart', { params: { range } });
    return response.data;
  },

  getActivityStream: async () => {
    const response = await apiClient.get('/admin/dashboard/activity');
    return response.data;
  },

  getLiveVisitors: async () => {
    const response = await apiClient.get('/admin/dashboard/live-visitors');
    return response.data;
  },

  getRecentEntries: async (params = {}) => {
    const response = await apiClient.get('/admin/dashboard/recent-entries', { params });
    return response.data;
  },
};