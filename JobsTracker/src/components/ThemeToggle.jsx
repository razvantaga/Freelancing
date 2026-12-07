import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../lib/ThemeContext.js";

/**
 * ThemeToggle Component - Button that switches between light and dark theme
 *
 * Props:
 * - className: Button classes (defaults to an icon button)
 */
export default function ThemeToggle({ className = "btn btn-icon" }) {
    const { theme, toggleTheme } = useTheme();
    const nextTheme = theme === "dark" ? "light" : "dark";

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${nextTheme} mode`}
            title={`Switch to ${nextTheme} mode`}
            className={className}
        >
            {theme === "dark" ? <FiSun size={16} aria-hidden="true" /> : <FiMoon size={16} aria-hidden="true" />}
        </button>
    );
}
