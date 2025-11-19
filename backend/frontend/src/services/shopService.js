import api from './api';

export const shopService = {
  getAllShops: async () => {
    const response = await api.get('/shops');
    return response.data;
  },

  createShop: async (shopData) => {
    const response = await api.post('/shops', shopData);
    return response.data;
  },

  getShopById: async (shopId) => {
    const response = await api.get(`/shops/${shopId}`);
    return response.data;
  }
};
