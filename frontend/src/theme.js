import { createContext } from "react";

export const themes = {
  light: {
    background: "#ffffff",
    text: "#000000",
    primary: "#1a73e8",
    accent: "#ff8c00",
    card: "#f1f1f1",
  },
  dark: {
    background: "#121212",
    text: "#ffffff",
    primary: "#1a73e8",
    accent: "#ff8c00",
    card: "#333333",
  },
};

export const ThemeContext = createContext(themes.light);
