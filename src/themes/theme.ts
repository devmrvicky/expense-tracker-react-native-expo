export interface IColorSchema {
  primary: string;
  primaryDark: string;
  primaryLight: string;

  // Backgrounds
  background: string;
  surface: string;
  card: string;
  input: string;

  // Text
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textOnPrimary: string;

  // Borders & Divider
  border: string;
  divider: string;

  // Status
  success: string;
  danger: string;
  warning: string;
  info: string;

  // Financial
  income: string;
  expense: string;

  // Others
  disabled: string;
  overlay: string;
}

export interface IThemeSchema {
  light: IColorSchema;
  dark: IColorSchema;
}

export const theme1: IThemeSchema = {
  light: {
    // Brand
    primary: "#8B5A3C",
    primaryDark: "#6F4328",
    primaryLight: "#C08A64",

    // Backgrounds
    background: "#FAF6F2",
    surface: "#FFFFFF",
    card: "#FFFFFF",
    input: "#F3EEE9",

    // Text
    textPrimary: "#2E2E2E",
    textSecondary: "#7A7A7A",
    textMuted: "#B5B5B5",
    textOnPrimary: "#FFFFFF",

    // Borders & Divider
    border: "#E4DCD5",
    divider: "#DED6CF",

    // Status
    success: "#4CAF6A",
    danger: "#E05A47",
    warning: "#F2B705",
    info: "#4A90E2",

    // Financial
    income: "#4CAF6A",
    expense: "#E05A47",

    // Others
    disabled: "#D1C7BE",
    overlay: "rgba(0,0,0,0.05)",
  },

  dark: {
    // Brand
    primary: "#C08A64",
    primaryDark: "#9B6A4A",
    primaryLight: "#E0B28C",

    // Backgrounds
    background: "#121212",
    surface: "#1E1E1E",
    card: "#1E1E1E",
    input: "#252525",

    // Text
    textPrimary: "#F2F2F2",
    textSecondary: "#B0B0B0",
    textMuted: "#7A7A7A",
    textOnPrimary: "#121212",

    // Borders & Divider
    border: "#2E2E2E",
    divider: "#333333",

    // Status
    success: "#5ED08A",
    danger: "#FF6B5A",
    warning: "#F5C542",
    info: "#6CAEFF",

    // Financial
    income: "#5ED08A",
    expense: "#FF6B5A",

    // Others
    disabled: "#3A3A3A",
    overlay: "rgba(0,0,0,0.4)",
  },
};

export type ThemeType = "theme1" | "theme2" | "theme3";

const themesMap: Map<string, IThemeSchema> = new Map([["theme1", theme1]]);

export function getTheme(themeName: ThemeType): IThemeSchema {
  const theme = themesMap.get(themeName);
  return theme ? theme : theme1;
}
