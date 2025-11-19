import api from './api';

export const itemService = {
  getItemsByShop: async (shopId) => {
    const response = await api.get(`/items/${shopId}`);
    return response.data;
  },

  createItem: async (shopId, itemData) => {
    const response = await api.post(`/items/${shopId}`, itemData);
    return response.data;
  }
};


