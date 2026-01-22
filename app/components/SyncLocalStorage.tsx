'use client'

import { useEffect, useState } from "react";

export function useSyncedLocalStorage<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(() => {
        if (typeof window === "undefined") {
        return defaultValue;
        }

    const stored = localStorage.getItem(key);
    if (stored !== null) {
      return JSON.parse(stored);
    }

    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [value]);

  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        setValue(JSON.parse(e.newValue));
      }
    };

    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [key]);

  return [value, setValue] as const;
}
