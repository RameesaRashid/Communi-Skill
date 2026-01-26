import React, { createContext, useContext, useState, useEffect } from "react";
import type { User } from "../types";
import api from "../api/axiosInstance";

interface AuthContextType {
  user: User | null;
  login: (token: string, userData: any) => void;
  logout: () => void;
  loading: boolean;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      // It's important to have 'loading' true while fetching
      const res = await api.get("/auth/me");
      setUser(res.data);
    } catch (error) {
      console.error("Auth refresh failed:", error);
      logout(); // Clear invalid tokens
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Run on app mount
    refreshUser();
  }, []);

  const login = (token: string, userData: any) => {
    localStorage.setItem("token", token);
    setUser(userData);
    // Explicitly set loading false after manual login
    setLoading(false);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setLoading(false);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, refreshUser }}>
      {/* Optional Improvement: 
         You can prevent the whole app from flickering by 
         not rendering children until the first auth check is done.
      */}
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};