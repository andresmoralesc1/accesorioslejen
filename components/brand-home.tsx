"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag, MessageCircle } from "lucide-react";
import {
  BRAND_META,
  BRAND_PRODUCTS,
  HERO_PENDANT_ITEMS,
  LAYERING_STEPS,
  CRAFTSMANSHIP_SPECS,
  type LejenProduct,
} from "@/lib/brand-data";
import { formatCOP, normalizeWhatsAppUrl } from "@/lib/utils";
import { PendantLampRail } from "@/components/ui/pendant-lamp-rail";
import { SiteShell } from "@/components/site-shell";
import { ProductCard, ProductQuickView } from "@/components/product-card";
import { useCart } from "@/components/cart-provider";
import type { TenantMeta } from "./tenant-layout";
import type { ProductItem } from "./client-interactions";

interface AccesoriosLejenBespokeHomeProps {
  meta?: TenantMeta;
  products?: ProductItem[];
}

export function AccesoriosLejenBespokeHome({
  meta = BRAND_META,
}: AccesoriosLejenBespokeHomeProps) {
  const { addItem } = useCart();
  const [selectedStep, setSelectedStep] = React.useState(0);
  const [inspectProduct, setInspectProduct] = React.useState<LejenProduct | null>(null);

  const featuredProducts = BRAND_PRODUCTS;
  const fullLayeringSet = BRAND_PRODUCTS.find((p) => p.id === "lejen-set-layering-completo") || BRAND_PRODUCTS[0];
  const currentStep = LAYERING_STEPS[selectedStep] || LAYERING_STEPS[0];

  const advisorWaUrl = normalizeWhatsAppUrl(
    meta.whatsappPhone,
    "¡Hola Accesorios LEJEN! Me gustaría asesoría personalizada para armar mi set de collares y earcuffs en oro 18k."
  );

  return (
    <SiteShell darkHeader>
      {/* 1. OBSIDIAN INTERACTIVE HANGING RAIL HERO */}
      <PendantLampRail
        items={HERO_PENDANT_ITEMS}
        eyebrow="El Peñón, Santiago de Cali · Acero 316L & Baño de Oro 18k"
        heading="Joyería contemporánea que conserva su luz todos los días."
        subheading="Desliza el cursor sobre el riel, balancea cada pieza o ábrela para regular su intensidad de luz. Earcuffs sin perforación y collares waterproof diseñados para acompañarte siempre."
        caption="Pasa sobre el riel para iluminar una pieza, arrástrala o haz clic para inspeccionar su brillo."
        autoplay
        interval={3200}
        presentation="gallery"
        darkSurface
        labels={{
          close: "Cerrar",
          dimmer: "Intensidad de luz",
          open: "Inspeccionar brillo",
        }}
        action={
          <Link
            href="/catalogo"
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-[#F5F1E8] px-6 py-2.5 text-xs font-semibold text-[#0C0B0A] shadow-sm transition-colors hover:bg-[#E7DEC9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF5A]"
          >
            <span>Explorar colección</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
        renderDetailAction={(pendant, close) => {
          const matchedProduct =
            BRAND_PRODUCTS.find((p) => p.id === pendant.id) || BRAND_PRODUCTS[0];
          const pieceWa = normalizeWhatsAppUrl(
            meta.whatsappPhone,
            `¡Hola Accesorios LEJEN! Inspeccioné "${matchedProduct.title}" en el riel de luz y me gustaría encargarlo.`
          );
          return (
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  addItem(matchedProduct, matchedProduct.options[0] || "Baño de Oro 18k", 1);
                  close();
                }}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#E2C278] px-5 py-2.5 text-xs font-semibold text-[#0C0B0A] transition-colors hover:bg-[#EDD292]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Agregar · {formatCOP(matchedProduct.priceCents)}</span>
              </button>
              {pieceWa && (
                <a
                  href={pieceWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/20 px-4 py-2.5 text-xs font-medium text-[#F5F1E8] transition-colors hover:bg-white/10"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#E2C278]" />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          );
        }}
      />

      {/* 2. FEATURED COLLECTION GRID */}
      <section id="coleccion" className="border-b border-[#E6E2D8] bg-[#FAF9F6] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8E6D2B]">
                Colección Vigente · 2026
              </p>
              <h2 className="mt-2 text-balance font-display text-3xl font-medium tracking-tight text-[#171614] sm:text-4xl">
                Earcuffs, collares y anillos hechos para el agua y el movimiento.
              </h2>
            </div>

            <Link
              href="/catalogo"
              className="link-underline inline-flex items-center gap-1.5 self-start whitespace-nowrap py-1 text-sm font-medium text-[#171614] sm:self-end"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onInspect={(p) => setInspectProduct(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL LAYERING STUDIO & CRAFTSMANSHIP */}
      <section id="layering" className="bg-[#F3F0E9] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            {/* Editorial Atelier Photography */}
            <div className="relative min-h-[340px] overflow-hidden rounded-2xl bg-[#171614] lg:col-span-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/media/lejen/atelier-editorial.jpg"
                alt="Mesa de taller de Accesorios LEJEN con collares en capas, earcuffs y anillos en oro 18k sobre travertino y lino natural"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-[#F5F1E8]">
                <p className="text-xs tracking-[0.14em] text-[#E2C278]">
                  Taller El Peñón · Santiago de Cali
                </p>
                <p className="mt-1.5 max-w-md font-display text-2xl font-medium leading-snug">
                  Cada capa está calculada al milímetro para caer limpia y sin enredarse.
                </p>
              </div>
            </div>

            {/* Interactive 3-Step Layering Guide */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E6E2D8] bg-[#FAF9F6] p-6 sm:p-10 lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#8E6D2B]">
                  Guía de Estilo LEJEN
                </p>
                <h2 className="mt-2 text-balance font-display text-3xl font-medium tracking-tight text-[#171614] sm:text-4xl">
                  El arte del layering en tres alturas.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5E584F]">
                  Combinar cadenas de distintos grosores con earcuffs a presión estiliza el escote y mantiene un brillo uniforme durante todo el día.
                </p>

                {/* Step selector tabs */}
                <div className="mt-7 flex flex-wrap gap-2 border-b border-[#E6E2D8] pb-5">
                  {LAYERING_STEPS.map((step, index) => {
                    const active = selectedStep === index;
                    return (
                      <button
                        key={step.number}
                        type="button"
                        onClick={() => setSelectedStep(index)}
                        className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                          active
                            ? "bg-[#171614] text-[#FAF9F6]"
                            : "bg-[#EFECE4] text-[#4F4A42] hover:bg-[#E5E0D5] hover:text-[#171614]"
                        }`}
                      >
                        {step.number}. {step.label}
                      </button>
                    );
                  })}
                </div>

                {/* Active step content */}
                <div className="mt-6 space-y-2.5">
                  <p className="font-mono text-xs text-[#8E6D2B]">
                    Paso {currentStep.number} · {currentStep.length}
                  </p>
                  <h3 className="font-display text-2xl font-medium text-[#171614]">
                    {currentStep.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#57524A]">
                    {currentStep.description}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E6E2D8] pt-6">
                <button
                  type="button"
                  onClick={() => addItem(fullLayeringSet, fullLayeringSet.options[0], 1)}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-[#171614] px-5 py-2.5 text-xs font-semibold text-[#FAF9F6] transition-colors hover:bg-[#2F2C27]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Agregar set 3 piezas · {formatCOP(fullLayeringSet.priceCents)}</span>
                </button>
                {advisorWaUrl && (
                  <a
                    href={advisorWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-[#D8D2C5] px-5 py-2.5 text-xs font-medium text-[#171614] transition-colors hover:bg-[#EFECE4]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#2E6F4E]" />
                    <span>Asesoría de medidas</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* 4-Column Full-Width Craftsmanship Proof Strip */}
          <div className="mt-12 grid gap-6 border-t border-[#DFD9CC] pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {CRAFTSMANSHIP_SPECS.map((spec) => (
              <div key={spec.label} className="space-y-1.5">
                <p className="text-xs text-[#736C62]">{spec.label}</p>
                <p className="font-display text-2xl font-medium text-[#171614]">{spec.value}</p>
                <p className="text-xs leading-relaxed text-[#5E584F]">{spec.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {inspectProduct && (
        <ProductQuickView product={inspectProduct} onClose={() => setInspectProduct(null)} />
      )}
    </SiteShell>
  );
}
