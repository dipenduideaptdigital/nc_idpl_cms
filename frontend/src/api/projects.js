import apiClient from './client';

export const projectsApi = {
  getAdminProjects: async (params = {}) => {
    const response = await apiClient.get('/admin/projects', { params });
    return response.data;
  },

  getProjectById: async (id) => {
    const response = await apiClient.get(`/admin/projects/${id}`);
    return response.data;
  },

  createProject: async (projectData) => {
    const response = await apiClient.post('/admin/projects', projectData);
    return response.data;
  },

  updateProject: async (id, projectData) => {
    const response = await apiClient.patch(`/admin/projects/${id}`, projectData);
    return response.data;
  },

  deleteProject: async (id) => {
    const response = await apiClient.delete(`/admin/projects/${id}`);
    return response.data;
  },

  getPublicProjects: async (params = {}) => {
    const response = await apiClient.get('/projects', { params });
    return response.data;
  },

  getAllPublicProjects: async () => {
    const projects = [];
    let page = 1;
    let totalPages = 1;
    do {
      const { data, meta } = await projectsApi.getPublicProjects({ page, limit: 100 });
      projects.push(...data);
      totalPages = meta.totalPages;
      page += 1;
    } while (page <= totalPages);
    return projects;
  },

  getPublicProjectBySlug: async (slug) => {
    const response = await apiClient.get(`/projects/${slug}`);
    return response.data;
  }
};
