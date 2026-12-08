"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { shiftMonth } from "@/lib/finance";

const MonthContext = createContext(null);

// Today is read only in the browser, so the prerendered HTML never contains a
// server time (required by cacheComponents). On the server it is null.
function subscribeToToday() {
  return () => {};
}

function getTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
}

function getServerTodayKey() {
  return null;
}

export function MonthProvider({ children }) {
  const todayKey = useSyncExternalStore(subscribeToToday, getTodayKey, getServerTodayKey);
  const [monthOffset, setMonthOffset] = useState(0);

  const today = useMemo(() => {
    if (!todayKey) return null;
    const [year, month, day] = todayKey.split("-").map(Number);
    return { year, month, day };
  }, [todayKey]);

  const selected = useMemo(
    () => (today ? shiftMonth(today.year, today.month, monthOffset) : null),
    [today, monthOffset]
  );

  const goToPreviousMonth = useCallback(() => setMonthOffset((offset) => offset - 1), []);
  // Future months have no data, so navigation stops at the current month.
  const goToNextMonth = useCallback(() => setMonthOffset((offset) => Math.min(0, offset + 1)), []);

  const value = useMemo(
    () => ({
      today,
      selected,
      isCurrentMonth: monthOffset === 0,
      goToPreviousMonth,
      goToNextMonth,
    }),
    [today, selected, monthOffset, goToPreviousMonth, goToNextMonth]
  );

  return <MonthContext.Provider value={value}>{children}</MonthContext.Provider>;
}

export function useMonth() {
  const context = useContext(MonthContext);
  if (!context) {
    throw new Error("useMonth must be used inside <MonthProvider>.");
  }
  return context;
}
