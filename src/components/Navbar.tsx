"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useFavorites } from "@/hooks/useFavorites";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/recetas", label: "Buscar" },
  { href: "/categorias", label: "Categorías" },
  { href: "/favoritos", label: "Favoritos" },
  { href: "/acerca", label: "Acerca" },
];

/**
 * usePathname() es un dato de tiempo de ejecución. Con Cache Components debe
 * leerse dentro de <Suspense>; por eso separamos la vista (NavbarView) del
 * componente que lee la ruta (Navbar). El layout usa NavbarView sin ruta activa
 * como fallback mientras se resuelve.
 */
export default function Navbar() {
  const pathname = usePathname();
  return <NavbarView pathname={pathname} />;
}

export function NavbarView({ pathname }: { pathname: string | null }) {
  const [open, setOpen] = useState(false);
  const { favorites } = useFavorites();

  const isActive = (href: string) =>
    !!pathname && (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-tinta/10 bg-crema/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-semibold tracking-tight text-terracota">
            Sazón
          </span>
          <span className="hidden text-xs uppercase tracking-[0.2em] text-tinta-suave sm:inline">
            recetario del mundo
          </span>
        </Link>

        {/* Escritorio */}
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-tinta text-crema"
                    : "text-tinta-suave hover:bg-papel hover:text-tinta"
                }`}
              >
                {link.label}
                {link.href === "/favoritos" && favorites.length > 0 && (
                  <span className="ml-1.5 rounded-full bg-terracota px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {favorites.length}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Botón del menú móvil */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-tinta hover:bg-papel md:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Menú móvil */}
      {open && (
        <ul id="menu-movil" className="border-t border-tinta/10 px-4 pb-4 pt-2 md:hidden">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-lg px-3 py-3 font-medium ${
                  isActive(link.href) ? "bg-papel text-terracota" : "text-tinta"
                }`}
              >
                {link.label}
                {link.href === "/favoritos" && favorites.length > 0 && (
                  <span className="rounded-full bg-terracota px-2 py-0.5 text-xs font-bold text-white">
                    {favorites.length}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
