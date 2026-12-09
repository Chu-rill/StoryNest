import React, { createContext, useContext, useState, useEffect } from "react";
import { ThemeMode } from "../types";

interface ThemeContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

const STORAGE_KEY = "theme";
const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");
const systemTheme = (): ThemeMode => (darkQuery().matches ? "dark" : "light");

const readSavedTheme = (): ThemeMode | null => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "light" || saved === "dark" ? saved : null;
};

// The inline script in index.html applies the same rules before first paint,
// so there is no flash of the wrong theme; this effect keeps it in sync after.
const applyTheme = (theme: ThemeMode) => {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(theme);
  root.style.colorScheme = theme;
};

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  // null means "follow the operating system"
  const [saved, setSaved] = useState<ThemeMode | null>(readSavedTheme);
  const [system, setSystem] = useState<ThemeMode>(systemTheme);
  const theme = saved ?? system;

  useEffect(() => {
    const query = darkQuery();
    const onChange = () => setSystem(query.matches ? "dark" : "light");
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Choosing the theme the OS already uses clears the override, so the app
  // goes back to following the system (e.g. automatic dark mode at night).
  const toggleTheme = () => {
    const next: ThemeMode = theme === "light" ? "dark" : "light";
    if (next === system) {
      localStorage.removeItem(STORAGE_KEY);
      setSaved(null);
    } else {
      localStorage.setItem(STORAGE_KEY, next);
      setSaved(next);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
