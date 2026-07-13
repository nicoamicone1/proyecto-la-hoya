"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/proyecto", label: "El Proyecto" },
  { href: "/participa", label: "Participá" },
  { href: "/avances", label: "Avances" },
  { href: "/aliados", label: "Aliados" },
  { href: "/contacto", label: "Contacto" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-pine-100 bg-sand-50/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="La Hoya — Inicio">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pine-700 text-sand-50">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
              <path d="M12 2C9 7 5 9.5 5 14a7 7 0 0 0 14 0c0-4.5-4-7-7-12Zm0 17a1 1 0 0 1-1-1v-3.6l-2.3-2.3a1 1 0 1 1 1.4-1.4l.9.9V9a1 1 0 1 1 2 0v4.6l.9-.9a1 1 0 0 1 1.4 1.4L13 16.4V18a1 1 0 0 1-1 1Z" />
            </svg>
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-pine-900">
            La Hoya
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {links.map((l) => {
            const active =
              l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-pine-100 text-pine-900"
                    : "text-pine-800 hover:bg-pine-50 hover:text-pine-950"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Botón fijo — siempre visible, fuera del menú */}
          <Link
            href="/donar"
            className="rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-clay-600"
          >
            Donar
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-pine-900 hover:bg-pine-50 lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-pine-100 bg-sand-50 px-4 py-3 lg:hidden"
          aria-label="Principal móvil"
        >
          {links.map((l) => {
            const active =
              l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`block rounded-xl px-4 py-3 text-base font-medium ${
                  active ? "bg-pine-100 text-pine-900" : "text-pine-800"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
