import api from './api';

export const customerService = {
  getCustomersByShop: async (shopId) => {
    const response = await api.get(`/customers/${shopId}`);
    return response.data;
  },

  createCustomer: async (shopId, customerData) => {
    const response = await api.post(`/customers/${shopId}`, customerData);
    return response.data;
  },

  getCustomerById: async (customerId) => {
    const response = await api.get(`/customers/get/${customerId}`);
    return response.data;
  },

  updateCustomer: async (customerId, customerData) => {
    const response = await api.put(`/customers/update/${customerId}`, customerData);
    return response.data;
  },

  deleteCustomer: async (customerId) => {
    const response = await api.delete(`/customers/delete/${customerId}`);
    return response.data;
  }
};
