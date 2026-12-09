"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, Instagram, MessageCircle, Mail, MapPin } from "lucide-react";
import { BRAND_META } from "@/lib/brand-data";
import { normalizeWhatsAppUrl, cn } from "@/lib/utils";
import { useCart } from "./cart-provider";

const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Catálogo", href: "/catalogo" },
  { label: "El Taller", href: "/historia" },
  { label: "Contacto", href: "/contacto" },
];

export function SiteShell({
  children,
  darkHeader = false,
}: {
  children: React.ReactNode;
  darkHeader?: boolean;
}) {
  const pathname = usePathname() || "/";
  const { itemCount, setIsOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const waUrl = normalizeWhatsAppUrl(
    BRAND_META.whatsappPhone,
    "¡Hola Accesorios LEJEN! Vi su colección en línea y me gustaría recibir asesoría."
  );

  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#171614]">
      {/* Strict 3-Zone Top Bar Contract: [Brand Wordmark] — [4 single-line links] — [1 primary Bag CTA] */}
      <header
        className={cn(
          "sticky top-0 z-40 h-16 border-b backdrop-blur-md transition-colors",
          darkHeader
            ? "border-white/10 bg-[#090807]/90 text-[#F5F1E8]"
            : "border-[#E6E2D8] bg-[#FAF9F6]/92 text-[#171614]"
        )}
      >
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line brand wordmark */}
          <Link
            href="/"
            className="font-display text-2xl font-semibold tracking-[0.14em] whitespace-nowrap shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-[#B08B3E]"
          >
            LEJEN
          </Link>

          {/* Zone 2: 4 single-line editorial nav links */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-8 text-sm font-medium"
          >
            {NAV_LINKS.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={active}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "link-underline py-1 whitespace-nowrap shrink-0 transition-colors",
                    darkHeader
                      ? active
                        ? "text-[#F5F1E8]"
                        : "text-[#B5AEA0] hover:text-[#F5F1E8]"
                      : active
                      ? "text-[#171614]"
                      : "text-[#5E584F] hover:text-[#171614]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (Shopping Bag) + mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className={cn(
                "inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08B3E]",
                darkHeader
                  ? "bg-[#F5F1E8] text-[#0C0B0A] hover:bg-[#E7DEC9]"
                  : "bg-[#171614] text-[#FAF9F6] hover:bg-[#2F2C27]"
              )}
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
              <span>Bolsa</span>
              <span className="font-mono tabular-nums">({itemCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenuOpen}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full md:hidden transition-colors",
                darkHeader ? "text-[#F5F1E8] hover:bg-white/10" : "text-[#171614] hover:bg-[#ECE8DF]"
              )}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation panel */}
        {mobileMenuOpen && (
          <nav
            aria-label="Menú móvil"
            className={cn(
              "border-b px-6 py-4 md:hidden",
              darkHeader
                ? "border-white/10 bg-[#0D0C0A] text-[#F5F1E8]"
                : "border-[#E6E2D8] bg-[#FAF9F6] text-[#171614]"
            )}
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex min-h-[44px] items-center text-sm font-medium",
                        active
                          ? darkHeader
                            ? "text-[#E2C278]"
                            : "text-[#171614] font-semibold"
                          : darkHeader
                          ? "text-[#B5AEA0]"
                          : "text-[#5E584F]"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      {/* Editorial Multi-Column Localized Footer */}
      <footer className="border-t border-white/10 bg-[#0C0B0A] text-[#C8C0B2]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
            <div className="space-y-4 md:col-span-5">
              <Link href="/" className="font-display text-2xl font-semibold tracking-[0.14em] text-[#F5F1E8]">
                ACCESORIOS LEJEN
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-[#A39B8D]">
                Joyería contemporánea waterproof en acero inoxidable 316L con baño de oro 18k. Diseñada para acompañar el clima cálido y la rutina diaria sin perder su brillo.
              </p>
              <p className="flex items-center gap-2 text-xs text-[#C9B382]">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>El Peñón, Santiago de Cali · Valle del Cauca</span>
              </p>
            </div>

            <div className="md:col-span-3">
              <h2 className="mb-4 text-xs font-semibold tracking-[0.14em] text-[#F5F1E8]">
                Explorar
              </h2>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="link-underline inline-flex py-0.5 text-[#A8A092] transition-colors hover:text-[#F5F1E8]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 md:col-span-4">
              <h2 className="text-xs font-semibold tracking-[0.14em] text-[#F5F1E8]">
                Entregas y Atención Directa
              </h2>
              <p className="text-xs leading-relaxed text-[#A39B8D]">
                Domicilio el mismo día en Santiago de Cali (cortesía desde $ 90.000 COP) y despachos asegurados a toda Colombia vía Inter Rapidísimo y Servientrega. Pagos con Nequi, Daviplata, Bancolombia o contra entrega en Cali.
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs">
                {waUrl && (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex min-h-[40px] items-center gap-1.5 font-medium text-[#E2C278] hover:text-[#F5F1E8]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                )}
                <a
                  href="https://instagram.com/accesorioslejen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex min-h-[40px] items-center gap-1.5 text-[#C8C0B2] hover:text-[#F5F1E8]"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>@accesorioslejen</span>
                </a>
                {BRAND_META.email && (
                  <a
                    href={`mailto:${BRAND_META.email}`}
                    className="link-underline inline-flex min-h-[40px] items-center gap-1.5 text-[#C8C0B2] hover:text-[#F5F1E8]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{BRAND_META.email}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 pt-8 text-xs text-[#7D766B] sm:flex-row">
            <p>© {new Date().getFullYear()} Accesorios LEJEN · Santiago de Cali, Colombia.</p>
            <p>Acero Quirúrgico 316L · Baño de Oro 18k · Garantía Waterproof</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
