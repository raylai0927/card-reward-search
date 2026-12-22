const STORAGE_KEY = "card-reward-search:favorites:v1";

export function loadFavorites(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(value)
      ? [...new Set(value.filter((item): item is string => typeof item === "string"))]
      : [];
  } catch {
    return [];
  }
}

export function saveFavorites(favorites: string[]): void {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites)); } catch { /* Favorites remain available for this session. */ }
}
