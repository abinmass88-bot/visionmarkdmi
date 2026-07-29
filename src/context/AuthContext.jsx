import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockApiService } from '../services/api';
import { MOCK_USERS } from '../services/mockData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('v360_user');
    return saved ? JSON.parse(saved) : MOCK_USERS[0]; // Default to Alex Rivera (Volunteer)
  });
  const [token, setToken] = useState(() => localStorage.getItem('v360_token') || 'mock-jwt-token-vol-1');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('v360_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('v360_user');
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('v360_token', token);
    } else {
      localStorage.removeItem('v360_token');
    }
  }, [token]);

  const login = async (email, password, role = 'volunteer') => {
    setLoading(true);
    try {
      const res = await mockApiService.login(email, password, role);
      setUser(res.user);
      setToken(res.token);
      setLoading(false);
      return res.user;
    } catch (err) {
      setLoading(false);
      throw err;
    }
  };

  const signup = async (userData) => {
    setLoading(true);
    try {
      const res = await mockApiService.signup(userData);
      setUser(res.user);
      setToken(res.token);
      setLoading(false);
      return res.user;
    } catch (err) {
      setLoading(false);
      throw err;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('v360_user');
    localStorage.removeItem('v360_token');
  };

  // Dev feature: Switch role on the fly for testing Volunteer, Organizer, and Admin pages!
  const switchRole = (newRole) => {
    const target = MOCK_USERS.find(u => u.role === newRole) || {
      ...user,
      role: newRole,
      name: newRole === 'organizer' ? 'GreenEarth Alliance' : newRole === 'admin' ? 'Sarah Connor (Admin)' : 'Alex Rivera'
    };
    setUser(target);
  };

  const updateProfile = (data) => {
    setUser(prev => ({ ...prev, ...data }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || 'volunteer',
        isAuthenticated: !!user,
        loading,
        login,
        signup,
        logout,
        switchRole,
        updateProfile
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
