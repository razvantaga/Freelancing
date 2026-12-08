"use client";

import { usePathname } from "next/navigation";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import { useTheme } from "@/components/providers/ThemeProvider";
import { usePrivacy } from "@/components/providers/PrivacyProvider";
import { useMonth } from "@/components/providers/MonthProvider";
import { formatMonthLabel } from "@/lib/finance";
import { MOBILE_NAV_ID, isActivePath, navSections, settingsItem } from "./Sidebar";

function getPageTitle(pathname) {
  const items = [...navSections.flatMap((section) => section.items), settingsItem];
  return items.find((item) => isActivePath(pathname, item.href))?.label ?? "Fluxio";
}

export default function Topbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { isPrivate, togglePrivate } = usePrivacy();
  const { selected, isCurrentMonth, goToPreviousMonth, goToNextMonth } = useMonth();

  const isDark = theme === "dark";

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b border-border bg-surface/85 px-4 backdrop-blur sm:px-6">
      <Button
        variant="ghost"
        size="icon"
        popoverTarget={MOBILE_NAV_ID}
        aria-label="Deschide meniul"
        className="shrink-0 lg:hidden"
      >
        <Icon name="menu" />
      </Button>

      {/* Below 640px the controls need the full width; each page repeats its title in the content */}
      <h1 className="hidden truncate text-lg font-semibold text-foreground sm:block">{getPageTitle(pathname)}</h1>

      <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
        <div className="flex items-center rounded-lg border border-border bg-surface">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Luna anterioară"
            onClick={goToPreviousMonth}
            disabled={!selected}
          >
            <Icon name="chevronLeft" size={18} />
          </Button>
          <span
            aria-live="polite"
            className="min-w-28 px-1 text-center text-sm font-medium text-foreground sm:min-w-36"
          >
            {selected ? formatMonthLabel(selected.year, selected.month) : ""}
          </span>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Luna următoare"
            onClick={goToNextMonth}
            disabled={!selected || isCurrentMonth}
          >
            <Icon name="chevronRight" size={18} />
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={togglePrivate}
          aria-pressed={isPrivate}
          aria-label={isPrivate ? "Afișează sumele" : "Ascunde sumele (Mod Confidențial)"}
          title={isPrivate ? "Afișează sumele" : "Mod Confidențial"}
        >
          <Icon name={isPrivate ? "eyeOff" : "eye"} />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          aria-label={isDark ? "Activează tema luminoasă" : "Activează tema întunecată"}
          title={isDark ? "Temă luminoasă" : "Temă întunecată"}
        >
          <Icon name={isDark ? "sun" : "moon"} />
        </Button>
      </div>
    </header>
  );
}
