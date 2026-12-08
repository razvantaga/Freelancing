"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import Icon from "@/components/ui/Icon";

export const MOBILE_NAV_ID = "mobile-nav";

export const navSections = [
  {
    title: "General",
    items: [
      { href: "/", label: "Dashboard", icon: "dashboard" },
      { href: "/transactions", label: "Tranzacții", icon: "transactions" },
      { href: "/recurring", label: "Recurente", icon: "recurring" },
      { href: "/accounts", label: "Conturi", icon: "accounts" },
    ],
  },
  {
    title: "Planificare",
    items: [
      { href: "/categories", label: "Categorii", icon: "categories" },
      { href: "/budgets", label: "Bugete", icon: "budgets" },
      { href: "/goals", label: "Obiective", icon: "goals" },
    ],
  },
  {
    title: "Analiză",
    items: [
      { href: "/reports", label: "Rapoarte", icon: "reports" },
      { href: "/insights", label: "Decizii", icon: "insights" },
      { href: "/import", label: "Import", icon: "import" },
    ],
  },
];

export const settingsItem = { href: "/settings", label: "Setări", icon: "settings" };

export function isActivePath(pathname, href) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function NavLink({ item, pathname, onNavigate }) {
  const active = isActivePath(pathname, item.href);

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring ${
        active
          ? "bg-primary-soft text-primary"
          : "text-muted hover:bg-surface-muted hover:text-foreground"
      }`}
    >
      <Icon name={item.icon} size={18} />
      {item.label}
    </Link>
  );
}

function NavContent({ pathname, onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-2.5 px-5">
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
          F
        </span>
        <span className="text-lg font-semibold tracking-tight text-foreground">Fluxio</span>
      </div>

      <nav aria-label="Navigare principală" className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        {navSections.map((section) => (
          <div key={section.title}>
            <p className="px-3 pb-2 text-xs font-medium uppercase tracking-wide text-muted">
              {section.title}
            </p>
            <ul className="space-y-0.5">
              {section.items.map((item) => (
                <li key={item.href}>
                  <NavLink item={item} pathname={pathname} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-border p-3">
        <NavLink item={settingsItem} pathname={pathname} onNavigate={onNavigate} />
      </div>
    </div>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const mobileNavRef = useRef(null);

  function closeMobileNav() {
    mobileNavRef.current?.hidePopover?.();
  }

  return (
    <>
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 border-r border-border bg-surface lg:block">
        <NavContent pathname={pathname} />
      </aside>

      {/* Mobile drawer: native popover gives Escape and outside-click dismissal for free */}
      <div
        id={MOBILE_NAV_ID}
        ref={mobileNavRef}
        popover="auto"
        className="m-0 h-dvh max-h-none w-72 border-r border-border bg-surface p-0 backdrop:bg-black/40 lg:hidden"
      >
        <NavContent pathname={pathname} onNavigate={closeMobileNav} />
      </div>
    </>
  );
}
