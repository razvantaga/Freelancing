"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";

const PRIVACY_STORAGE_KEY = "fluxio-privacy";

const PrivacyContext = createContext(null);
const listeners = new Set();

// Amounts are blurred through CSS ([data-privacy="on"] .amount), so toggling
// privacy mode only needs to flip the attribute on <html>.
function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return document.documentElement.dataset.privacy === "on";
}

function getServerSnapshot() {
  return false;
}

export function PrivacyProvider({ children }) {
  const isPrivate = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setPrivate = useCallback((nextValue) => {
    const attribute = nextValue ? "on" : "off";
    document.documentElement.dataset.privacy = attribute;
    try {
      localStorage.setItem(PRIVACY_STORAGE_KEY, attribute);
    } catch (error) {
      console.warn("Could not persist the privacy preference.", error);
    }
    listeners.forEach((listener) => listener());
  }, []);

  const togglePrivate = useCallback(() => {
    setPrivate(!getSnapshot());
  }, [setPrivate]);

  const value = useMemo(
    () => ({ isPrivate, setPrivate, togglePrivate }),
    [isPrivate, setPrivate, togglePrivate]
  );

  return <PrivacyContext.Provider value={value}>{children}</PrivacyContext.Provider>;
}

export function usePrivacy() {
  const context = useContext(PrivacyContext);
  if (!context) {
    throw new Error("usePrivacy must be used inside <PrivacyProvider>.");
  }
  return context;
}
