export const localStorageUtil = {
  set<T>(key: string, value: T): void {
    if (typeof window === "undefined") return; // SSR safety
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error setting localStorage key “${key}”:`, error);
    }
  },

  get<T>(key: string): T | null {
    if (typeof window === "undefined") return null; // SSR safety
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : null;
    } catch (error) {
      console.error(`Error parsing localStorage key “${key}”:`, error);
      return null;
    }
  },

  remove(key: string): void {
    if (typeof window === "undefined") return; // SSR safety
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing localStorage key “${key}”:`, error);
    }
  },
};

export const START_BALANCE = 100000;
