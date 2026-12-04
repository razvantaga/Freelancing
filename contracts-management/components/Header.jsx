"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiMenu, FiPlus, FiX } from "react-icons/fi";
import { supabase } from "@/lib/supabase/client";

const navLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/contracts", label: "Contracts" },
  { href: "/account", label: "My Account" },
];

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href) =>
    pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.log("Logout error: ", error);
      return;
    }

    router.push("/login");
  };

  return (
    <>
      <header id="ppHeader" className="sticky top-0 z-40">
        <div className="bg-slate-900 px-4 py-2.5 text-center text-sm font-medium text-white">
          Centralizează toate contractele și monitorizează performanța.
        </div>

        <div className="border-b border-slate-200 bg-slate-100/95 backdrop-blur">
          <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4">
            {/* Zona Stanga: Logo si Titlu */}
            <Link
              href="/"
              className="text-2xl font-bold tracking-tight text-slate-900"
              onClick={() => setMenuOpen(false)}
            >
              {/* Logo-ul tau */}
              Contract Manager
            </Link>

            {/* Zona Dreapta: Navigare si Logout */}
            <ul className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`text-base transition hover:text-slate-900 hover:underline hover:underline-offset-8 ${
                      isActive(link.href)
                        ? "font-bold text-slate-900 underline decoration-2 underline-offset-8"
                        : "font-medium text-slate-600"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="hidden items-center gap-3 md:flex">
              {/* Buton de Logout */}
              <button
                type="button"
                onClick={handleLogout} // Inlocuieste cu functia ta de logout
                className="rounded-full border border-slate-900 px-5 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-slate-900 hover:text-white"
              >
                Logout
              </button>

              {/* Butonul existent pentru Creare Contract */}
              <Link
                href="/contracts/create"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700"
              >
                <FiPlus size={16} aria-hidden="true" />
                Creează contract
              </Link>
            </div>

            <button
              type="button"
              aria-label={menuOpen ? "Închide meniul" : "Deschide meniul"}
              aria-expanded={menuOpen}
              aria-controls="mobileMenu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-slate-900 transition hover:border-slate-900 md:hidden"
            >
              {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </nav>

          {menuOpen && (
            <div
              id="mobileMenu"
              className="border-t border-slate-200 bg-white px-4 pb-6 pt-2 md:hidden"
            >
              <ul className="divide-y divide-slate-200">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`block py-4 text-lg ${
                        isActive(link.href)
                          ? "font-bold text-slate-900"
                          : "font-medium text-slate-600"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-col gap-3">
                <Link
                  href="/contracts/create"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-700"
                >
                  <FiPlus size={16} aria-hidden="true" />
                  Creează contract
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-full border border-slate-900 px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-900 hover:text-white"
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
