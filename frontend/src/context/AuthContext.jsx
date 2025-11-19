import React, { createContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';   // ✔ FIXED IMPORT

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = authService.getCurrentUser();  // ✔ safe JSON

    if (token && userData) {
      setUser(userData);
    }

    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await authService.login(email, password);
    authService.setAuthData(response.token, response.user);
    setUser(response.user);
    return response;
  };

  const register = async (name, email, password, role) => {
    await authService.register(name, email, password, role);
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
