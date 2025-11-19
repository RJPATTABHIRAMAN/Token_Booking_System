import api from './api';

export const tokenPlanService = {
  getPlansByShop: async (shopId) => {
    const response = await api.get(`/plans/${shopId}`);
    return response.data;
  },

  createPlan: async (shopId, planData) => {
    const response = await api.post(`/plans/${shopId}`, planData);
    return response.data;
  }
};
