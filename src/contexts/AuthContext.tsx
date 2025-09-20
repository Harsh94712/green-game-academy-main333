import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiClient } from '@/lib/api';
import { validatePassword, validateEmail, sanitizeInput } from '@/lib/security';

type User = {
  id: string;
  name: string;
  email: string;
  points: number;
  level: number;
  badges: string[];
  streak: number;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (apiClient.isAuthenticated()) {
          const response = await apiClient.getCurrentUser();
          if (response.success && response.user) {
            setUser({
              id: response.user.id,
              name: response.user.name,
              email: response.user.email,
              points: response.user.totalPoints || 0,
              level: response.user.level || 1,
              badges: [],
              streak: 0
            });
          } else {
            setUser(null);
          }
        } else {
          setUser(null);
        }
      } catch (error) {
        console.log('Auth check failed:', error);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    const sanitizedEmail = sanitizeInput(email).toLowerCase();
    const sanitizedPassword = sanitizeInput(password);
    
    if (!validateEmail(sanitizedEmail)) {
      throw new Error('Invalid email format');
    }
    
    const response = await apiClient.login({ email: sanitizedEmail, password: sanitizedPassword });
    
    if (response.success && response.user) {
      setUser({
        id: response.user.id,
        name: response.user.name,
        email: response.user.email,
        points: response.user.totalPoints || 0,
        level: response.user.level || 1,
        badges: [],
        streak: 0
      });
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    const sanitizedName = sanitizeInput(name);
    const sanitizedEmail = sanitizeInput(email).toLowerCase();
    const sanitizedPassword = sanitizeInput(password);
    
    if (!validateEmail(sanitizedEmail)) {
      throw new Error('Invalid email format');
    }
    
    const passwordValidation = validatePassword(sanitizedPassword);
    if (!passwordValidation.isValid) {
      throw new Error(`Password requirements not met: ${passwordValidation.errors.join(', ')}`);
    }
    
    if (sanitizedName.length < 2) {
      throw new Error('Name must be at least 2 characters long');
    }
    
    const response = await apiClient.register({ 
      name: sanitizedName, 
      email: sanitizedEmail, 
      password: sanitizedPassword 
    });
    
    if (response.success && response.user) {
      setUser({
        id: response.user.id,
        name: response.user.name,
        email: response.user.email,
        points: response.user.totalPoints || 0,
        level: response.user.level || 1,
        badges: [],
        streak: 0
      });
    }
  };

  const logout = async () => {
    await apiClient.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};