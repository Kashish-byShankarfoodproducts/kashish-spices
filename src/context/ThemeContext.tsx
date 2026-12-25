/**
 * ==============================================================================
 * KASHISH BY SHANKAR FOOD PRODUCTS - Theme Context (Royal Velvet Dark Theme)
 * ==============================================================================
 * Dark theme enabled across the storefront so frosted glassmorphism, warm gold
 * accents, and ambient spice lighting shine with maximum depth and contrast.
 * ==============================================================================
 */

import React, { createContext, useContext, useEffect } from 'react';

interface ThemeContextType {
  theme: 'dark';
  isDark: true;
}

const ThemeContext = createContext<ThemeContextType>({ theme: 'dark', isDark: true });

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  return (
    <ThemeContext.Provider value={{ theme: 'dark', isDark: true }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
