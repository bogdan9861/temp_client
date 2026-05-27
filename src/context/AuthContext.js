import React, { createContext, useState, useContext, useEffect } from "react";
import {
  login as apiLogin,
  register as apiRegister,
  getCurrentUser,
} from "../utils/api";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("01_token");
      if (token) {
        try {
          const userData = await getCurrentUser();
          setUser(userData);
        } catch (err) {
          console.error("Ошибка загрузки пользователя:", err);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (login, password) => {
    try {
      const response = await apiLogin({ login, password });

      localStorage.setItem("01_token", response.token);
      setUser(response);
      return response;
    } catch (err) {
      throw new Error(err.message || "Ошибка входа");
    }
  };

  const register = async (userData) => {
    try {
      const response = await apiRegister(userData);
      return response;
    } catch (err) {
      throw new Error(err.message || "Ошибка регистрации");
    }
  };

  const logout = () => {
    localStorage.removeItem("01_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
