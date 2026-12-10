"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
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

  React.useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F6F2] text-[#141311]">
      {/* Strict 3-Zone Top Bar Contract: [Brand Wordmark] — [4 single-line links] — [1 primary Bag CTA] */}
      <header
        className={cn(
          "sticky top-0 z-40 h-16 border-b backdrop-blur-md transition-colors duration-300",
          darkHeader
            ? "border-white/10 bg-[#0B0A09]/88 text-[#F5F1E8]"
            : "border-[#E6E2D8] bg-[#F7F6F2]/88 text-[#141311]"
        )}
      >
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line brand wordmark */}
          <Link
            href="/"
            className="shrink-0 whitespace-nowrap text-lg font-semibold tracking-[0.26em] outline-none transition-opacity hover:opacity-75 focus-visible:ring-2 focus-visible:ring-[#A88435]"
          >
            LEJEN
          </Link>

          {/* Zone 2: 4 single-line editorial nav links with gliding layoutId hairline */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-8 text-[13px] font-medium md:flex"
          >
            {NAV_LINKS.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative shrink-0 whitespace-nowrap py-1.5 transition-colors",
                    darkHeader
                      ? active
                        ? "text-[#F5F1E8]"
                        : "text-[#A7A094] hover:text-[#F5F1E8]"
                      : active
                      ? "text-[#141311]"
                      : "text-[#635E55] hover:text-[#141311]"
                  )}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="lejen-nav-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full",
                        darkHeader ? "bg-[#E2C278]" : "bg-[#141311]"
                      )}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (Shopping Bag) + mobile menu toggle */}
          <div className="flex shrink-0 items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setIsOpen(true)}
              className={cn(
                "inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A88435]",
                darkHeader
                  ? "bg-[#F5F1E8] text-[#0B0A09] hover:bg-[#E7DEC9]"
                  : "bg-[#141311] text-[#F7F6F2] hover:bg-[#2C2A25]"
              )}
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
              <span>Bolsa</span>
              <motion.span
                key={itemCount}
                initial={{ scale: 1.35, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 520, damping: 24 }}
                className="inline-block font-mono tabular-nums"
              >
                ({itemCount})
              </motion.span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenuOpen}
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors md:hidden",
                darkHeader
                  ? "text-[#F5F1E8] hover:bg-white/10"
                  : "text-[#141311] hover:bg-[#EAE6DC]"
              )}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile navigation panel with dimmed click-outside backdrop */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-x-0 bottom-0 top-16 z-30 bg-[#141311]/40 backdrop-blur-xs md:hidden"
              />
              <motion.nav
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ type: "spring", stiffness: 400, damping: 34 }}
                aria-label="Menú móvil"
                className={cn(
                  "relative z-40 border-b px-6 py-4 shadow-lg md:hidden",
                  darkHeader
                    ? "border-white/10 bg-[#0B0A09] text-[#F5F1E8]"
                    : "border-[#E6E2D8] bg-[#F7F6F2] text-[#141311]"
                )}
              >
                <ul className="flex flex-col gap-1">
                  {NAV_LINKS.map((item, idx) => {
                    const active =
                      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                    return (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.16, delay: idx * 0.04 }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={cn(
                            "flex min-h-[48px] items-center justify-between border-b text-base font-medium last:border-b-0",
                            darkHeader ? "border-white/8" : "border-[#EAE6DC]",
                            active
                              ? darkHeader
                                ? "text-[#E2C278]"
                                : "font-semibold text-[#141311]"
                              : darkHeader
                              ? "text-[#A7A094]"
                              : "text-[#635E55]"
                          )}
                        >
                          <span>{item.label}</span>
                          {active && (
                            <span
                              aria-hidden="true"
                              className={cn(
                                "h-1.5 w-1.5 rounded-full",
                                darkHeader ? "bg-[#E2C278]" : "bg-[#A88435]"
                              )}
                            />
                          )}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.nav>
            </>
          )}
        </AnimatePresence>
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      {/* Editorial Multi-Column Localized Footer */}
      <footer className="border-t border-[#E4DFD4] bg-[#141311] text-[#C8C0B2]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
            <div className="space-y-4 md:col-span-5">
              <Link
                href="/"
                className="text-lg font-semibold tracking-[0.26em] text-[#F5F1E8]"
              >
                ACCESORIOS LEJEN
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-[#A39B8D]">
                Joyería contemporánea waterproof en acero inoxidable 316L con baño de oro 18k.
                Diseñada para acompañar el clima cálido y la rutina diaria sin perder su brillo.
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
                Domicilio el mismo día en Santiago de Cali (cortesía desde $ 90.000 COP) y
                despachos asegurados a toda Colombia vía Inter Rapidísimo y Servientrega. Pagos
                con Nequi, Daviplata, Bancolombia o contra entrega en Cali.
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
