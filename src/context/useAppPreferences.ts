import { useContext } from "react";
import { AppPreferencesContext } from "./appPreferencesContext";

export type {
  AppSettings,
  SearchHistoryEntry,
  ThemePreference,
} from "./appPreferencesContext";

export function useAppPreferences() {
  const context = useContext(AppPreferencesContext);

  if (!context) {
    throw new Error("useAppPreferences must be used within AppPreferencesProvider");
  }

  return context;
}
