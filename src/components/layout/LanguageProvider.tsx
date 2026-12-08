"use client";

import * as React from "react";
import { CONTENT, type Locale, type LocaleContent } from "@/data/content";

const STORAGE_KEY = "portfolio-locale";
const LOCALE_CHANGE_EVENT = "portfolio-locale-change";

function isLocale(value: string | null): value is Locale {
  return value === "es" || value === "en";
}

function getLocaleSnapshot(): Locale {
  if (typeof window === "undefined") {
    return "es";
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted contexts.
  }

  return "es";
}

function getServerLocaleSnapshot(): Locale {
  return "es";
}

function subscribeToLocale(callback: () => void): () => void {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      callback();
    }
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(LOCALE_CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(LOCALE_CHANGE_EVENT, callback);
  };
}

function persistLocale(nextLocale: Locale): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, nextLocale);
  } catch {
    // Ignore storage access errors in restricted contexts.
  }

  window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
}

export interface LanguageContextValue {
  locale: Locale;
  content: LocaleContent;
  setLocale: (nextLocale: Locale) => void;
  toggleLocale: () => void;
}

const LanguageContext = React.createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = React.useSyncExternalStore(
    subscribeToLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot
  );

  React.useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = React.useCallback((nextLocale: Locale) => {
    persistLocale(nextLocale);
  }, []);

  const toggleLocale = React.useCallback(() => {
    persistLocale(locale === "es" ? "en" : "es");
  }, [locale]);

  const value = React.useMemo<LanguageContextValue>(
    () => ({
      locale,
      content: CONTENT[locale],
      setLocale,
      toggleLocale,
    }),
    [locale, setLocale, toggleLocale]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = React.useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
