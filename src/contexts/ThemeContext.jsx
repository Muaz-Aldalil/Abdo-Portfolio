/*
 * ThemeContext.jsx — Theme Provider & Hook
 *
 * Manages light/dark theme state with localStorage persistence.
 * Applies `.dark` class to <html> element when dark mode is active.
 * All components react via CSS custom properties defined in index.css.
 *
 * Where used: App.jsx — wraps entire application
 * Called by: ThemeToggle component, any component needing theme info
 *
 * States:
 *   theme — 'light' | 'dark'
 *   toggleTheme — function to switch themes
 *
 * Default: System preference via prefers-color-scheme, fallback 'dark'
 * Persisted in: localStorage key 'theme'
 */

import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ThemeContext = createContext(null);

/**
 * getInitialTheme — Determine initial theme from localStorage → system → default
 *
 * Checks localStorage first, then system preference, then falls back to 'dark'.
 */
function getInitialTheme() {
  const stored = localStorage.getItem('theme');
  if (stored === 'light' || stored === 'dark') return stored;

  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    return 'light';
  }

  return 'dark';
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  // === Apply .dark class to <html> whenever theme changes ===
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * useTheme — Access current theme and toggle function
 *
 * @returns {{ theme: 'light'|'dark', toggleTheme: Function }}
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a <ThemeProvider>');
  }
  return context;
}
