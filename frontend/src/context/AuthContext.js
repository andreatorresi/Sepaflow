import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUser } from '../data/mockData';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem('sepaflow_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password, rememberMe = false) => {
    // Mock login - in production this would call the backend
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          const userData = { ...mockUser, email };
          setUser(userData);
          setIsAuthenticated(true);
          if (rememberMe) {
            localStorage.setItem('sepaflow_user', JSON.stringify(userData));
          } else {
            sessionStorage.setItem('sepaflow_user', JSON.stringify(userData));
          }
          resolve(userData);
        } else {
          reject(new Error('Credenziali non valide'));
        }
      }, 800);
    });
  };

  const register = async (userData) => {
    // Mock registration
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (userData.email && userData.password) {
          const newUser = {
            ...mockUser,
            email: userData.email,
            name: userData.name || 'Nuovo Utente',
            phone: userData.phone
          };
          setUser(newUser);
          setIsAuthenticated(true);
          localStorage.setItem('sepaflow_user', JSON.stringify(newUser));
          resolve(newUser);
        } else {
          reject(new Error('Dati di registrazione non validi'));
        }
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('sepaflow_user');
    sessionStorage.removeItem('sepaflow_user');
  };

  const forgotPassword = async (email) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: 'Email di recupero inviata' });
      }, 500);
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated,
        login,
        register,
        logout,
        forgotPassword
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
