import { createContext, useContext } from "react";
import { useColorScheme } from "nativewind";
import { Colors } from "../constants/theme";

export const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const { colorScheme } = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  return (
    <ThemeContext.Provider value={{ colorScheme, theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
};
