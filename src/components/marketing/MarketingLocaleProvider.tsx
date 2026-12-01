"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import {
  MARKETING_COPY,
  type MarketingCopy,
  type MarketingLocale,
} from "@/lib/marketing/i18n";

const STORAGE_KEY = "instituteos_marketing_lang";
const LOCALE_EVENT = "instituteos-locale-change";

function subscribe(callback: () => void): () => void {
  const onChange = () => callback();
  window.addEventListener("storage", onChange);
  window.addEventListener(LOCALE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LOCALE_EVENT, onChange);
  };
}

function getSnapshot(): MarketingLocale {
  try {
    const saved = window.sessionStorage.getItem(STORAGE_KEY);
    return saved === "hi" ? "hi" : "en";
  } catch {
    return "en";
  }
}

function getServerSnapshot(): MarketingLocale {
  return "en";
}

interface MarketingLocaleContextValue {
  locale: MarketingLocale;
  setLocale: (next: MarketingLocale) => void;
  copy: MarketingCopy;
}

const MarketingLocaleContext =
  createContext<MarketingLocaleContextValue | null>(null);

export function MarketingLocaleProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: MarketingLocale) => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures
    }
    document.documentElement.lang = next;
    window.dispatchEvent(new Event(LOCALE_EVENT));
  }, []);

  const value = useMemo<MarketingLocaleContextValue>(
    () => ({
      locale,
      setLocale,
      copy: MARKETING_COPY[locale],
    }),
    [locale, setLocale],
  );

  return (
    <MarketingLocaleContext.Provider value={value}>
      {children}
    </MarketingLocaleContext.Provider>
  );
}

export function useMarketingLocale(): MarketingLocaleContextValue {
  const ctx = useContext(MarketingLocaleContext);
  if (!ctx) {
    return {
      locale: "en",
      setLocale: () => {},
      copy: MARKETING_COPY.en,
    };
  }
  return ctx;
}
