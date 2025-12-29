import React, { createContext, useState } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => setDarkMode(prev => !prev);

  const theme = {
    darkMode,
    toggleTheme,
    colors: {
      background: darkMode
        ? 'linear-gradient(to right, #0f2027, #203a43, #2c5364)'
        : 'linear-gradient(to right, #f8f9fa, #e9ecef)',
      text: darkMode ? '#f1f1f1' : '#2c3e50',
      card: darkMode ? '#1e272e' : '#ffffff',
      shadow: darkMode
        ? '0 4px 12px rgba(255,255,255,0.05)'
        : '0 4px 12px rgba(0,0,0,0.1)',
    },
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};


