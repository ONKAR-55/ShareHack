import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/auth.service';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('sharehack_token');
      if (token) {
        try {
          const profile = await authService.getProfile();
          setUser(profile);
        } catch (error) {
          console.error('Failed to load profile:', error);
          localStorage.removeItem('sharehack_token');
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const data = await authService.login({ email, password });
      setUser(data.user);
      localStorage.setItem('sharehack_token', data.token);
      return { success: true, user: data.user };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed. Please try again.' 
      };
    }
  };

  const register = async (userData) => {
    try {
      const data = await authService.register(userData);
      setUser(data.user);
      localStorage.setItem('sharehack_token', data.token);
      return { success: true, user: data.user };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed.' 
      };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sharehack_token');
  };

  const refreshUser = async () => {
    const token = localStorage.getItem('sharehack_token');
    if (token) {
      try {
        const profile = await authService.getProfile();
        setUser(profile);
      } catch (error) {
        console.error('Failed to load profile on refresh:', error);
      }
    }
  };

  const changePassword = async (passwordData) => {
    try {
      const data = await authService.changePassword(passwordData);
      setUser(data.user);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Password change failed. Please try again.' 
      };
    }
  };

  const updateProfile = async (profileData) => {
     try {
       const data = await authService.updateProfile(profileData);
       setUser(data);
       return { success: true };
     } catch(error) {
       return {
         success: false,
         message: error.response?.data?.message || 'Failed to update profile'
       };
     }
  };

  const deleteAccount = async () => {
    try {
      await authService.deleteAccount();
      logout();
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to delete account'
      };
    }
  };

  const value = {
    user,
    setUser,
    login,
    register,
    logout,
    changePassword,
    updateProfile,
    refreshUser,
    deleteAccount,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {loading ? (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-gray-800 border-t-purple-500 rounded-full animate-spin"></div>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};
