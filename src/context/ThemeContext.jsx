import React, { createContext, useContext, useState, useCallback, useMemo } from "react";

export const ThemeContext = createContext(null);

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
};

// Theme palettes
const THEMES = {
  dark: {
    name: "dark",
    bg: "#0f172a",
    surface: "#1e293b",
    surface2: "#334155",
    border: "#475569",
    text: "#f1f5f9",
    textMuted: "#94a3b8",
    primary: "#38bdf8",
    primaryDark: "#0284c7",
    success: "#22c55e",
    warning: "#fbbf24",
    danger: "#f87171",
    accent: "#818cf8",
  },
  light: {
    name: "light",
    bg: "#f8fafc",
    surface: "#ffffff",
    surface2: "#f1f5f9",
    border: "#e2e8f0",
    text: "#0f172a",
    textMuted: "#64748b",
    primary: "#0284c7",
    primaryDark: "#0369a1",
    success: "#16a34a",
    warning: "#d97706",
    danger: "#dc2626",
    accent: "#6366f1",
  },
  solarized: {
    name: "solarized",
    bg: "#002b36",
    surface: "#073642",
    surface2: "#094652",
    border: "#2a6474",
    text: "#fdf6e3",
    textMuted: "#93a1a1",
    primary: "#2aa198",
    primaryDark: "#1a8078",
    success: "#859900",
    warning: "#b58900",
    danger: "#dc322f",
    accent: "#6c71c4",
  },
};

export const ThemeProvider = ({ children }) => {
  const [themeName, setThemeName] = useState("dark");

  const setTheme = useCallback((name) => {
    if (THEMES[name]) setThemeName(name);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeName(prev => (prev === "dark" ? "light" : "dark"));
  }, []);

  const theme = useMemo(() => THEMES[themeName], [themeName]);
  const availableThemes = Object.keys(THEMES);

  const value = { theme, themeName, setTheme, toggleTheme, availableThemes };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
