import { createContext, useContext, useState, useEffect } from 'react';
import { mockAuthData } from '../data/mock/Admindata';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for mock auth state on load
    const storedUser = localStorage.getItem('sharehack_mock_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock login logic
    if (email === mockAuthData.admin.email && password === mockAuthData.admin.password) {
      setUser(mockAuthData.admin);
      localStorage.setItem('sharehack_mock_user', JSON.stringify(mockAuthData.admin));
      return { success: true, user: mockAuthData.admin };
    } else if (email === mockAuthData.testUser.email && password === mockAuthData.testUser.password) {
      setUser(mockAuthData.testUser);
      localStorage.setItem('sharehack_mock_user', JSON.stringify(mockAuthData.testUser));
      return { success: true, user: mockAuthData.testUser };
    }
    return { success: false, message: 'Invalid credentials. Please try again.' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sharehack_mock_user');
  };

  const value = {
    user,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
