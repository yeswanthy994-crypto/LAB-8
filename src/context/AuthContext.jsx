import React, { createContext, useContext, useState, useCallback } from "react";

// 1. Create the context
export const AuthContext = createContext(null);

// 2. Custom hook for consuming AuthContext
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};

// 3. Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // null = logged out

  const login = useCallback((name, role = "Student") => {
    setUser({ name, role, loginTime: new Date().toLocaleTimeString() });
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const value = { user, isLoggedIn: !!user, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
