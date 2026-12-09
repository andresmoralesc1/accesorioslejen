"use client";

import * as React from "react";
import { Search, SlidersHorizontal } from "lucide-react";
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

export function CatalogView() {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("Todas");
  const [query, setQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<SortMode>("featured");
  const [inspectProduct, setInspectProduct] = React.useState<LejenProduct | null>(null);

  const filteredProducts = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = BRAND_PRODUCTS.filter((p) => {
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
  }, [selectedCategory, query, sortBy]);

  return (
    <SiteShell>
      {/* Clean Editorial Catalog Header */}
      <section className="border-b border-[#E6E2D8] bg-[#FAF9F6] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E6D2B]">
              Catálogo Completo · Acero 316L Waterproof
            </p>
            <h1 className="mt-2 text-balance font-display text-4xl font-medium tracking-tight text-[#171614] sm:text-5xl">
              Piezas diseñadas para mezclarse y resistir todos los días.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#5E584F]">
              Todas las referencias incluyen garantía contra oxidación, empaque de tela del taller y entrega el mismo día en Santiago de Cali.
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filtrar por categoría"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                      active
                        ? "bg-[#171614] text-[#FAF9F6]"
                        : "bg-[#EFECE4] text-[#4F4A42] hover:bg-[#E5E0D5] hover:text-[#171614]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-60">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8377]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar pieza..."
                  aria-label="Buscar pieza en el catálogo"
                  className="min-h-[40px] w-full rounded-full border border-[#DBD5C9] bg-white pl-10 pr-4 text-xs text-[#171614] placeholder:text-[#8A8377] outline-none transition-colors focus:border-[#A68238]"
                />
              </div>

              <div className="relative inline-flex items-center">
                <SlidersHorizontal className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-[#736C62]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  aria-label="Ordenar productos"
                  className="min-h-[40px] cursor-pointer appearance-none rounded-full border border-[#DBD5C9] bg-white pl-9 pr-8 text-xs font-medium text-[#171614] outline-none transition-colors focus:border-[#A68238]"
                >
                  <option value="featured">Orden: Destacados</option>
                  <option value="price-asc">Precio: menor a mayor</option>
                  <option value="price-desc">Precio: mayor a menor</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="bg-[#FAF9F6] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between text-xs text-[#736C62]">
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
                className="font-medium text-[#171614] underline underline-offset-4 hover:text-[#8E6D2B]"
              >
                Restablecer filtros
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-[#E6E2D8] bg-white px-6 py-16 text-center">
              <p className="font-display text-2xl text-[#171614]">
                No encontramos piezas con ese criterio
              </p>
              <p className="mt-2 text-xs text-[#6B655C]">
                Prueba otra palabra clave o explora todas las categorías del taller.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("Todas");
                  setQuery("");
                }}
                className="mt-5 min-h-[42px] rounded-full bg-[#171614] px-5 py-2 text-xs font-semibold text-[#FAF9F6]"
              >
                Ver toda la colección
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onInspect={(p) => setInspectProduct(p)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {inspectProduct && (
        <ProductQuickView product={inspectProduct} onClose={() => setInspectProduct(null)} />
      )}
    </SiteShell>
  );
}
