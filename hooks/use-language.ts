"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { Language } from "@/lib/translations";

const STORAGE_KEY = "preferredLanguage";
const listeners = new Set<() => void>();
// Language picked via the toggle in this session; wins over storage.
let chosen: Language | null = null;

function isLanguage(value: unknown): value is Language {
  return value === "en" || value === "de";
}

function readSaved(): Language | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return isLanguage(saved) ? saved : null;
  } catch {
    return null;
  }
}

// Saved choice first, then the browser preference, otherwise English.
function getSnapshot(): Language | null {
  if (chosen) return chosen;
  const saved = readSaved();
  if (saved) return saved;
  return navigator.language.split("-")[0] === "de" ? "de" : "en";
}

// No language on the server and during hydration: `mounted` stays false
// until the client knows the saved language, so nothing flickers.
function getServerSnapshot(): Language | null {
  return null;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useLanguage() {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLanguage = useCallback((newLang: Language) => {
    chosen = newLang;
    try {
      localStorage.setItem(STORAGE_KEY, newLang);
    } catch {
      // Storage unavailable: the choice still applies for this session.
    }
    listeners.forEach((listener) => listener());
  }, []);

  return { lang: current ?? "en", setLanguage, mounted: current !== null };
}
