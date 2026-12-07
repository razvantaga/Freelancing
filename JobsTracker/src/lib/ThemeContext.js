import { createContext, useContext } from "react";

export const ThemeContext = createContext(null);

/**
 * Returns the current theme ("light" or "dark") and toggleTheme().
 * Must be used inside ThemeProvider.
 */
export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider.");
    }
    return context;
}
