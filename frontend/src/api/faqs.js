import apiClient from './client';

const faqBannerEndpoint = '/cms/section/faq_banner';
export const DEFAULT_FAQ_BANNER = {
  bannerTitle: 'Frequently Asked Questions',
  bannerImage: '',
};

export const faqsApi = {
  getBanner: async (signal) => {
    const { data } = await apiClient.get(faqBannerEndpoint, { signal });
    const content = data?.data?.content;
    return {
      bannerTitle: content?.bannerTitle || DEFAULT_FAQ_BANNER.bannerTitle,
      bannerImage: content?.bannerImage || DEFAULT_FAQ_BANNER.bannerImage,
    };
  },

  updateBanner: async (content) => {
    const { data } = await apiClient.put(faqBannerEndpoint, { content });
    return data.data.content;
  },

  getAdminCategories: async () => {
    const response = await apiClient.get(
      '/admin/faqs/categories'
    );
    return response.data;
  },

  createCategory: async (data) => {
    const response = await apiClient.post(
      '/admin/faqs/categories',
      data
    );
    return response.data;
  },

  updateCategory: async (id, data) => {
    const response = await apiClient.patch(
      `/admin/faqs/categories/${id}`,
      data
    );
    return response.data;
  },

  deleteCategory: async (id) => {
    const response = await apiClient.delete(
      `/admin/faqs/categories/${id}`
    );
    return response.data;
  },

  getAdminQuestions: async (params = {}) => {
    const response = await apiClient.get(
      '/admin/faqs/questions',
      { params }
    );
    return response.data;
  },

  createQuestion: async (data) => {
    const response = await apiClient.post(
      '/admin/faqs/questions',
      data
    );
    return response.data;
  },

  updateQuestion: async (id, data) => {
    const response = await apiClient.patch(
      `/admin/faqs/questions/${id}`,
      data
    );
    return response.data;
  },

  deleteQuestion: async (id) => {
    const response = await apiClient.delete(
      `/admin/faqs/questions/${id}`
    );
    return response.data;
  },

  reorder: async (type, items) => {
    const response = await apiClient.patch(
      '/admin/faqs/reorder',
      { items },
      { params: { type } }
    );
    return response.data;
  },

  getPublicFaqs: async (signal) => {
    const response = await apiClient.get(
      '/faqs',
      { signal }
    );
    return response.data;
  },
};
