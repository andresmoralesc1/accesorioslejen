"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, ChevronDown, X } from "lucide-react";
import { BRAND_PRODUCTS, type LejenProduct } from "@/lib/brand-data";
import { SiteShell } from "./site-shell";
import { ProductCard, ProductQuickView } from "./product-card";

const CATEGORIES = [
  "Todas",
  "Collares & Layering",
  "Earcuffs sin Perforación",
  "Anillos Ajustables",
  "Aretes & Brazaletes",
  "Sets Regalo",
] as const;

type SortMode = "featured" | "price-asc" | "price-desc";

export function CatalogView({ products = BRAND_PRODUCTS }: { products?: LejenProduct[] }) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("Todas");
  const [query, setQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<SortMode>("featured");
  const [inspectProduct, setInspectProduct] = React.useState<LejenProduct | null>(null);

  const availableCategories = React.useMemo(() => {
    const dyn = Array.from(
      new Set(products.map((p) => p.category).filter((c): c is string => Boolean(c))),
    );
    return Array.from(new Set(["Todas", ...dyn, ...CATEGORIES]));
  }, [products]);

  const filteredProducts = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      const catMatch = selectedCategory === "Todas" || p.category === selectedCategory;
      const textMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.description || "").toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceCents - b.priceCents);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceCents - a.priceCents);
    }
    return list;
  }, [products, selectedCategory, query, sortBy]);

  return (
    <SiteShell>
      {/* Clean Contemporary Catalog Header */}
      <section className="border-b border-[#E6E2D8] bg-[#F7F6F2] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E6D2B]">
              Catálogo Completo · Acero 316L Waterproof
            </p>
            <h1 className="mt-2 text-balance text-4xl font-semibold tracking-tight text-[#141311] sm:text-5xl">
              Piezas diseñadas para{" "}
              <span className="font-display italic font-normal">mezclarse</span> y resistir todos
              los días.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#5E584F]">
              Todas las referencias incluyen garantía contra oxidación, empaque de tela del taller
              y entrega el mismo día en Santiago de Cali.
            </p>
          </div>

          {/* Interactive Filter Bar with Framer Motion gliding tab pill */}
          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filtrar por categoría"
              className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1"
            >
              {availableCategories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative min-h-[40px] shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                      active
                        ? "text-[#F7F6F2]"
                        : "bg-[#EAE6DC] text-[#4F4A42] hover:bg-[#E1DCD1] hover:text-[#141311]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="catalog-tab-bg"
                        transition={{ type: "spring", stiffness: 430, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#141311]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8377]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar pieza..."
                  aria-label="Buscar pieza en el catálogo"
                  className="min-h-[44px] w-full rounded-full border border-[#DBD5C9] bg-white pl-10 pr-10 text-base text-[#141311] placeholder:text-[#8A8377] outline-none transition-colors focus:border-[#A88435] sm:min-h-[40px] sm:text-xs"
                />
                <AnimatePresence>
                  {query && (
                    <motion.button
                      type="button"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.14 }}
                      onClick={() => setQuery("")}
                      aria-label="Limpiar búsqueda"
                      className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#736D63] hover:bg-[#EFECE4] hover:text-[#141311]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              <div className="relative inline-flex w-full items-center sm:w-auto">
                <SlidersHorizontal className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-[#736D63]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  aria-label="Ordenar productos"
                  className="min-h-[44px] w-full cursor-pointer appearance-none rounded-full border border-[#DBD5C9] bg-white pl-9 pr-9 text-base font-medium text-[#141311] outline-none transition-colors focus:border-[#A88435] sm:min-h-[40px] sm:w-auto sm:text-xs"
                >
                  <option value="featured">Orden: Destacados</option>
                  <option value="price-asc">Precio: menor a mayor</option>
                  <option value="price-desc">Precio: mayor a menor</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 h-3.5 w-3.5 text-[#736D63]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Catalog Grid */}
      <section className="bg-[#F7F6F2] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between text-xs text-[#736D63]">
            <p className="font-mono tabular-nums">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "pieza disponible" : "piezas disponibles"}
            </p>
            {(selectedCategory !== "Todas" || query) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("Todas");
                  setQuery("");
                }}
                className="font-medium text-[#141311] underline underline-offset-4 hover:text-[#8E6D2B]"
              >
                Restablecer filtros
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-[#E6E2D8] bg-white px-6 py-16 text-center">
              <p className="text-xl font-semibold text-[#141311]">
                No encontramos piezas con ese criterio
              </p>
              <p className="mt-2 text-xs text-[#6B665C]">
                Prueba otra palabra clave o explora todas las categorías del taller.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("Todas");
                  setQuery("");
                }}
                className="mt-5 min-h-[42px] rounded-full bg-[#141311] px-5 py-2 text-xs font-semibold text-[#F7F6F2]"
              >
                Ver toda la colección
              </button>
            </div>
          ) : (
            <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                  >
                    <ProductCard product={product} onInspect={(p) => setInspectProduct(p)} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {inspectProduct && (
          <ProductQuickView product={inspectProduct} onClose={() => setInspectProduct(null)} />
        )}
      </AnimatePresence>
    </SiteShell>
  );
}
