import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  AppPreferencesContext,
  DEFAULT_SETTINGS,
  MAX_HISTORY_ITEMS,
  getSystemTheme,
  readHistory,
  readSettings,
  sanitizeSettings,
  storageKeys,
  type AppSettings,
  type SearchHistoryEntry,
} from "./appPreferencesContext";

function subscribeToThemeChange(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  mediaQuery.addEventListener("change", onStoreChange);

  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

export function AppPreferencesProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(() => readSettings());
  const [history, setHistory] = useState<SearchHistoryEntry[]>(() => readHistory());
  const systemTheme = useSyncExternalStore<"light" | "dark">(
    subscribeToThemeChange,
    getSystemTheme,
    getSystemTheme
  );
  const resolvedTheme: "light" | "dark" =
    settings.theme === "system" ? systemTheme : settings.theme;

  useEffect(() => {
    window.localStorage.setItem(storageKeys.settings, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    window.localStorage.setItem(storageKeys.history, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
  }, [resolvedTheme]);

  const updateSettings = useCallback((updates: Partial<AppSettings>) => {
    setSettings((currentSettings) =>
      sanitizeSettings({
        ...currentSettings,
        ...updates,
      })
    );
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const addHistoryEntry = useCallback(
    (term: string, resultCount: number) => {
      if (!settings.saveSearchHistory) {
        return;
      }

      const normalizedTerm = term.trim();
      if (!normalizedTerm) {
        return;
      }

      setHistory((currentHistory) => {
        const nextEntry: SearchHistoryEntry = {
          id: crypto.randomUUID(),
          term: normalizedTerm,
          searchedAt: new Date().toISOString(),
          resultCount,
        };

        return [
          nextEntry,
          ...currentHistory.filter(
            (entry) => entry.term.toLowerCase() !== normalizedTerm.toLowerCase()
          ),
        ].slice(0, MAX_HISTORY_ITEMS);
      });
    },
    [settings.saveSearchHistory]
  );

  const removeHistoryEntry = useCallback((id: string) => {
    setHistory((currentHistory) => currentHistory.filter((entry) => entry.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const contextValue = useMemo(
    () => ({
      settings,
      history,
      resolvedTheme,
      updateSettings,
      resetSettings,
      addHistoryEntry,
      removeHistoryEntry,
      clearHistory,
    }),
    [
      settings,
      history,
      resolvedTheme,
      updateSettings,
      resetSettings,
      addHistoryEntry,
      removeHistoryEntry,
      clearHistory,
    ]
  );

  return (
    <AppPreferencesContext.Provider value={contextValue}>
      {children}
    </AppPreferencesContext.Provider>
  );
}
