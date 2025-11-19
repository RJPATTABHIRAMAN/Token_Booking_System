  import api from './api';

  export const authService = {
    login: async (email, password) => {
      const response = await api.post('/auth/login', { email, password });
      return response.data;
    },

    register: async (name, email, password, role) => {
      const response = await api.post('/auth/register', { name, email, password, role });
      return response.data;
    },

    logout: () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },

    getCurrentUser: () => {
      const user = localStorage.getItem('user');

      // 🔥 FIXED: prevent JSON.parse error
      if (!user || user === "undefined" || user === "null") {
        return null;
      }

      try {
        return JSON.parse(user);
      } catch (e) {
        console.error("Invalid user JSON:", user);
        return null;
      }
    },

    setAuthData: (token, user) => {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    },

    isAuthenticated: () => {
      return !!localStorage.getItem('token');
    }
  };
