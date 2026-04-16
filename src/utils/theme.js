import React, { createContext, useState, useContext } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  const theme = {
    isDark,
    colors: isDark
      ? {
          background: "#121212",
          surface: "#1e1e1e",
          surfaceLight: "#2a2a2a",
          text: "#ffffff",
          textSecondary: "#b0b0b0",
          border: "#404040",
          primary: "#ff6b6b",
          primaryLight: "#ffebee",
          accent: "#ffc107",
          success: "#4caf50",
        }
      : {
          background: "#f8f8f8",
          surface: "#ffffff",
          surfaceLight: "#f5f5f5",
          text: "#333333",
          textSecondary: "#666666",
          border: "#eeeeee",
          primary: "#ef5350",
          primaryLight: "#ffebee",
          accent: "#ffc107",
          success: "#4caf50",
        },
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};
