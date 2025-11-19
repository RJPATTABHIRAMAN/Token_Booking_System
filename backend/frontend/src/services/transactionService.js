import api from './api';

export const transactionService = {
  createTransaction: async (shopId, customerId, itemId, amount) => {
    const response = await api.post(`/transactions/create/${shopId}/${customerId}/${itemId}?amount=${amount}`);
    return response.data;
  },

  getTransactionsByShop: async (shopId) => {
    const response = await api.get(`/transactions/shop/${shopId}`);
    return response.data;
  },

  getTransactionsByCustomer: async (customerId) => {
    const response = await api.get(`/transactions/customer/${customerId}`);
    return response.data;
  }
};
