import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useEffect, useState } from "react";
import { getTheme, IColorSchema, ThemeType } from "../themes/theme";

interface ThemeContextType {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  colors: IColorSchema;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [themeName, setThemeName] = useState<ThemeType>("theme1");

  useEffect(() => {
    AsyncStorage.getItem("darkMode").then((value) => {
      if (value) setIsDarkMode(JSON.parse(value));
    });
    AsyncStorage.getItem("theme").then((value) => {
      if (value) setIsDarkMode(JSON.parse(value));
    });
    // getItem("theme").then((value) => {
    //   if (value) setThemeName(value);
    // });
    // getItem("darkMode").then((value) => {
    //   if (value) setIsDarkMode(value);
    // });
  }, []);

  const toggleDarkMode = async () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    await AsyncStorage.setItem("darkMode", JSON.stringify(newMode));
  };

  const theme = getTheme(themeName);
  console.log(isDarkMode);

  const colors = !isDarkMode ? theme.dark : theme.light;

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};
