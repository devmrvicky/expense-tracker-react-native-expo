export const STORAGE_KEYS = {
  AUTH: "auth",
  THEME: "theme",
  CATEGORIES: "categories",
  TRANSACTIONS: "transactions",
  SETTINGS: "settings",
  DARK_MODE: "darkMode",
  RECENT_USED_CATEGORIES: "recentUsedCategories",
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];
