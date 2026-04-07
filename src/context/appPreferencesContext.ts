import { createContext } from "react";

export type ThemePreference = "system" | "light" | "dark";

export type AppSettings = {
  theme: ThemePreference;
  saveSearchHistory: boolean;
  defaultSearch: string;
  resultsPerPage: number;
  openPreviewOnClick: boolean;
};

export type SearchHistoryEntry = {
  id: string;
  term: string;
  searchedAt: string;
  resultCount: number;
};

export type AppPreferencesContextValue = {
  settings: AppSettings;
  history: SearchHistoryEntry[];
  resolvedTheme: "light" | "dark";
  updateSettings: (updates: Partial<AppSettings>) => void;
  resetSettings: () => void;
  addHistoryEntry: (term: string, resultCount: number) => void;
  removeHistoryEntry: (id: string) => void;
  clearHistory: () => void;
};

const SETTINGS_STORAGE_KEY = "imgsearch.settings";
const HISTORY_STORAGE_KEY = "imgsearch.history";

export const MAX_HISTORY_ITEMS = 20;

export const DEFAULT_SETTINGS: AppSettings = {
  theme: "system",
  saveSearchHistory: true,
  defaultSearch: "nature",
  resultsPerPage: 12,
  openPreviewOnClick: true,
};

export const AppPreferencesContext = createContext<
  AppPreferencesContextValue | undefined
>(undefined);

export function getSystemTheme(): "light" | "dark" {
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }

  return "light";
}

export function sanitizeSettings(settings: Partial<AppSettings>): AppSettings {
  const resultsPerPage = Number(settings.resultsPerPage);

  return {
    theme:
      settings.theme === "light" || settings.theme === "dark" || settings.theme === "system"
        ? settings.theme
        : DEFAULT_SETTINGS.theme,
    saveSearchHistory:
      typeof settings.saveSearchHistory === "boolean"
        ? settings.saveSearchHistory
        : DEFAULT_SETTINGS.saveSearchHistory,
    defaultSearch:
      typeof settings.defaultSearch === "string" && settings.defaultSearch.trim()
        ? settings.defaultSearch.trim()
        : DEFAULT_SETTINGS.defaultSearch,
    resultsPerPage:
      Number.isFinite(resultsPerPage) && resultsPerPage >= 6 && resultsPerPage <= 30
        ? Math.round(resultsPerPage)
        : DEFAULT_SETTINGS.resultsPerPage,
    openPreviewOnClick:
      typeof settings.openPreviewOnClick === "boolean"
        ? settings.openPreviewOnClick
        : DEFAULT_SETTINGS.openPreviewOnClick,
  };
}

export function readSettings(): AppSettings {
  if (typeof window === "undefined") {
    return DEFAULT_SETTINGS;
  }

  try {
    const storedValue = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!storedValue) {
      return DEFAULT_SETTINGS;
    }

    return sanitizeSettings(JSON.parse(storedValue));
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function readHistory(): SearchHistoryEntry[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const storedValue = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!storedValue) {
      return [];
    }

    const parsedValue = JSON.parse(storedValue);
    if (!Array.isArray(parsedValue)) {
      return [];
    }

    return parsedValue.filter((entry): entry is SearchHistoryEntry => {
      return (
        typeof entry?.id === "string" &&
        typeof entry?.term === "string" &&
        typeof entry?.searchedAt === "string" &&
        typeof entry?.resultCount === "number"
      );
    });
  } catch {
    return [];
  }
}

export const storageKeys = {
  history: HISTORY_STORAGE_KEY,
  settings: SETTINGS_STORAGE_KEY,
};
