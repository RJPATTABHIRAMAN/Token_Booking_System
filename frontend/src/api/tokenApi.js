import api from './api';

export const tokenService = {
  createToken: async (shopId, customerId, planId) => {
    const response = await api.post(`/tokens/create/${shopId}/${customerId}/${planId}`);
    return response.data;
  }
};
