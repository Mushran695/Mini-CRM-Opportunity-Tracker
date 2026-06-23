import { createContext, useEffect, useState } from 'react';
import { getMe, loginUser, registerUser } from '../services/api.js';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('crm_token'));
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const saveSession = (tokenValue, userData) => {
    localStorage.setItem('crm_token', tokenValue);
    localStorage.setItem('crm_user', JSON.stringify(userData));
    setToken(tokenValue);
    setUser(userData);
  };

  const clearSession = () => {
    localStorage.removeItem('crm_token');
    localStorage.removeItem('crm_user');
    setToken(null);
    setUser(null);
  };

  const logout = () => {
    clearSession();
    navigate('/login');
  };

  const login = async (email, password) => {
    const response = await loginUser({ email, password });
    const { token: tokenValue, user: userData } = response.data.data;
    saveSession(tokenValue, userData);
    return userData;
  };

  const register = async (name, email, password) => {
    const response = await registerUser({ name, email, password });
    const { token: tokenValue, user: userData } = response.data.data;
    saveSession(tokenValue, userData);
    return userData;
  };

  useEffect(() => {
    const hydrate = async () => {
      const storedToken = localStorage.getItem('crm_token');
      if (!storedToken) {
        setLoading(false);
        return;
      }

      try {
        const response = await getMe();
        setUser(response.data.data.user);
      } catch (error) {
        clearSession();
      } finally {
        setLoading(false);
      }
    };

    hydrate();
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
