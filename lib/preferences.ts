export type ThemePreference = "light" | "dark" | "system";

export interface AppPreferences {
  defaultAmount: number;
  theme: ThemePreference;
}

const STORAGE_KEY = "card-reward-search:preferences:v1";
export const DEFAULT_PREFERENCES: AppPreferences = { defaultAmount: 1000, theme: "system" };

export function loadPreferences(): AppPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null");
    if (!value || typeof value !== "object") return DEFAULT_PREFERENCES;
    const candidate = value as Partial<AppPreferences>;
    const theme = candidate.theme === "light" || candidate.theme === "dark" || candidate.theme === "system" ? candidate.theme : DEFAULT_PREFERENCES.theme;
    const defaultAmount = typeof candidate.defaultAmount === "number" && Number.isFinite(candidate.defaultAmount)
      ? Math.min(1000000, Math.max(0, Math.round(candidate.defaultAmount)))
      : DEFAULT_PREFERENCES.defaultAmount;
    return { defaultAmount, theme };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(preferences: AppPreferences): void {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences)); } catch { /* Optional local preference storage. */ }
}

export function applyTheme(theme: ThemePreference): void {
  if (typeof document === "undefined") return;
  if (theme === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
}
