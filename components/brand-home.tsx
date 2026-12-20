"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ShoppingBag, MessageCircle, Sun, Moon, Check, Plus } from "lucide-react";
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
  products,
}: AccesoriosLejenBespokeHomeProps) {
  const { addItem } = useCart();
  const [nightGallery, setNightGallery] = React.useState(false);
  const [selectedStep, setSelectedStep] = React.useState(0);
  const [inspectProduct, setInspectProduct] = React.useState<LejenProduct | null>(null);
  const [heroAddedId, setHeroAddedId] = React.useState<string | null>(null);
  const [setAdded, setSetAdded] = React.useState(false);
  const heroAddedTimerRef = React.useRef<number | null>(null);
  const setAddedTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (heroAddedTimerRef.current) window.clearTimeout(heroAddedTimerRef.current);
      if (setAddedTimerRef.current) window.clearTimeout(setAddedTimerRef.current);
    };
  }, []);

  const featuredProducts: LejenProduct[] =
    products && products.length > 0 ? (products as LejenProduct[]) : BRAND_PRODUCTS;
  const fullLayeringSet =
    featuredProducts.find((p) => p.id === "lejen-set-layering-completo") || featuredProducts[0];
  const currentStep = LAYERING_STEPS[selectedStep] || LAYERING_STEPS[0];
  const currentStepProduct =
    featuredProducts.find((p) => p.id === currentStep.recommendedId) || featuredProducts[0];

  const advisorWaUrl = normalizeWhatsAppUrl(
    meta.whatsappPhone,
    "¡Hola Accesorios LEJEN! Me gustaría asesoría personalizada para armar mi set de collares y earcuffs en oro 18k."
  );

  const handleHeroQuickAdd = (product: LejenProduct) => {
    addItem(product, product.options[0] || "Baño de Oro 18k", 1, false);
    setHeroAddedId(product.id);
    if (heroAddedTimerRef.current) window.clearTimeout(heroAddedTimerRef.current);
    heroAddedTimerRef.current = window.setTimeout(() => setHeroAddedId(null), 1300);
  };

  const handleSetAdd = () => {
    addItem(fullLayeringSet, fullLayeringSet.options[0], 1, false);
    setSetAdded(true);
    if (setAddedTimerRef.current) window.clearTimeout(setAddedTimerRef.current);
    setAddedTimerRef.current = window.setTimeout(() => setSetAdded(false), 1400);
  };

  return (
    <SiteShell darkHeader={nightGallery}>
      {/* 1. CONTEMPORARY GALLERY PENDANT RAIL HERO (REAL TRANSPARENT PNG JEWELRY) */}
      <PendantLampRail
        items={HERO_PENDANT_ITEMS}
        eyebrow="El Peñón, Cali · Acero 316L & Oro 18k"
        heading={
          <>
            Joyería waterproof que{" "}
            <span className="font-display italic font-normal">ilumina</span> tu rutina.
          </>
        }
        subheading="Desliza sobre el riel o toca una pieza para probar su brillo. Earcuffs sin perforación y collares resistentes al agua."
        caption="Desliza sobre el riel o toca una pieza para inspeccionar su luz."
        autoplay
        interval={3400}
        darkSurface={nightGallery}
        labels={{
          close: "Cerrar",
          dimmer: "Intensidad de luz",
          open: "Inspeccionar luz",
        }}
        headerControl={
          <div
            role="group"
            aria-label="Iluminación de galería"
            className={`inline-flex items-center rounded-full border p-1 text-xs font-medium transition-colors ${
              nightGallery
                ? "border-white/15 bg-white/6 text-[#B7B0A4]"
                : "border-[#E1DCD1] bg-[#EFECE4] text-[#666057]"
            }`}
          >
            <button
              type="button"
              onClick={() => setNightGallery(false)}
              aria-pressed={!nightGallery}
              className={`relative inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3.5 py-1 transition-colors ${
                !nightGallery ? "text-[#141311]" : "hover:text-white"
              }`}
            >
              {!nightGallery && (
                <motion.span
                  layoutId="gallery-light-pill"
                  transition={{ type: "spring", stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-white shadow-xs"
                />
              )}
              <Sun className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">Luz Día</span>
            </button>

            <button
              type="button"
              onClick={() => setNightGallery(true)}
              aria-pressed={nightGallery}
              className={`relative inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3.5 py-1 transition-colors ${
                nightGallery ? "text-[#0B0A09]" : "hover:text-[#141311]"
              }`}
            >
              {nightGallery && (
                <motion.span
                  layoutId="gallery-light-pill"
                  transition={{ type: "spring", stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-[#F5F1E8] shadow-xs"
                />
              )}
              <Moon className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">Luz Noche</span>
            </button>
          </div>
        }
        action={
          <Link
            href="/catalogo"
            className={`link-underline inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-2 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A88435] ${
              nightGallery
                ? "text-[#D9CEB8] hover:text-white"
                : "text-[#4D4840] hover:text-[#141311]"
            }`}
          >
            <span>Ver catálogo</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
        renderQuickAction={(pendant) => {
          const matchedProduct =
            BRAND_PRODUCTS.find((p) => p.id === pendant.id) || BRAND_PRODUCTS[0];
          const isAdded = heroAddedId === matchedProduct.id;
          return (
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => handleHeroQuickAdd(matchedProduct)}
              className={`inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A88435] ${
                isAdded
                  ? "bg-[#2E6F4E] text-[#F7F6F2]"
                  : nightGallery
                  ? "bg-[#F5F1E8] text-[#0B0A09] hover:bg-[#E7DEC9]"
                  : "bg-[#141311] text-[#F7F6F2] hover:bg-[#2C2A25]"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isAdded ? (
                  <motion.span
                    key="hero-added"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.14 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    <span>Agregado</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="hero-add"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.14 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Agregar · {formatCOP(matchedProduct.priceCents)}</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        }}
        renderDetailAction={(pendant, close) => {
          const matchedProduct =
            BRAND_PRODUCTS.find((p) => p.id === pendant.id) || BRAND_PRODUCTS[0];
          const pieceWa = normalizeWhatsAppUrl(
            meta.whatsappPhone,
            `¡Hola Accesorios LEJEN! Inspeccioné "${matchedProduct.title}" en el riel de luz y me gustaría encargarlo.`
          );
          return (
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  addItem(matchedProduct, matchedProduct.options[0] || "Baño de Oro 18k", 1, true);
                  close();
                }}
                className={`inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                  nightGallery
                    ? "bg-[#E2C278] text-[#0B0A09] hover:bg-[#EDD292]"
                    : "bg-[#141311] text-[#F7F6F2] hover:bg-[#2C2A25]"
                }`}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Agregar · {formatCOP(matchedProduct.priceCents)}</span>
              </motion.button>
              {pieceWa && (
                <a
                  href={pieceWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full border px-4 py-2.5 text-xs font-medium transition-colors ${
                    nightGallery
                      ? "border-white/20 bg-white/5 text-[#F5F1E8] hover:bg-white/12"
                      : "border-[#D6CFC0] bg-white text-[#141311] hover:border-[#141311] hover:bg-[#F3EFE7]"
                  }`}
                >
                  <MessageCircle
                    className={`h-3.5 w-3.5 ${
                      nightGallery ? "text-[#E2C278]" : "text-[#2E6F4E]"
                    }`}
                  />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          );
        }}
      />

      {/* 2. FEATURED COLLECTION GRID (TRANSPARENT FLOATING PNG CUTOUTS) */}
      <section id="coleccion" className="border-b border-[#E6E2D8] bg-[#F7F6F2] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8E6D2B]">
                Colección Vigente · 2026
              </p>
              <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-[#141311] sm:text-4xl">
                Earcuffs, collares y anillos hechos para el{" "}
                <span className="font-display italic font-normal">agua</span> y el movimiento.
              </h2>
            </div>

            <Link
              href="/catalogo"
              className="link-underline inline-flex items-center gap-1.5 self-start whitespace-nowrap py-1 text-sm font-medium text-[#141311] sm:self-end"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.38, delay: Math.min(index * 0.05, 0.25) }}
              >
                <ProductCard product={product} onInspect={(p) => setInspectProduct(p)} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE LAYERING STUDIO WITH FLOATING PNG CUTOUT PREVIEW */}
      <section id="layering" className="bg-[#EFECE4] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            {/* Interactive Studio Specimen Card */}
            <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E1DCD1] bg-[#E8E3D8] sm:min-h-[420px] lg:col-span-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/media/lejen/atelier-editorial.jpg"
                alt="Mesa de taller de Accesorios LEJEN en El Peñón"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18 mix-blend-multiply"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F1EA]/90 via-[#EFECE4]/65 to-[#E4DEC9]/90"
              />

              {/* Hanging specimen rail bar */}
              <div
                aria-hidden="true"
                className="relative z-10 h-1.5 w-full bg-gradient-to-b from-[#D7D2C8] via-[#B4AEA2] to-[#7D776C]"
              />

              {/* Animated Transparent PNG Jewelry Preview */}
              <div className="relative z-10 flex flex-1 items-start justify-center px-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep.number}
                    initial={{ opacity: 0, y: -14, rotate: -4 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    exit={{ opacity: 0, y: 12, rotate: 3 }}
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    className="h-[260px] w-full max-w-[260px] origin-top sm:h-[310px] sm:max-w-[290px]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={currentStep.cutoutImage}
                      alt={currentStep.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain object-top drop-shadow-[0_24px_26px_rgba(20,19,17,0.2)]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Studio Specimen Caption Strip */}
              <div className="relative z-10 flex items-center justify-between gap-4 border-t border-[#D9D3C6] bg-[#F7F6F2]/90 px-5 py-4 backdrop-blur-sm sm:px-6">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#8E6D2B]">
                    Paso {currentStep.number} · {currentStep.length}
                  </p>
                  <p className="truncate text-sm font-semibold text-[#141311]">
                    {currentStepProduct.title}
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setInspectProduct(currentStepProduct)}
                  className="min-h-[38px] shrink-0 rounded-full border border-[#D4CEC0] bg-white px-4 py-1.5 text-xs font-medium text-[#141311] transition-colors hover:border-[#141311]"
                >
                  Ver pieza
                </motion.button>
              </div>
            </div>

            {/* Interactive 3-Step Layering Guide Controls */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E4DFD4] bg-[#F7F6F2] p-6 sm:p-10 lg:col-span-7">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#8E6D2B]">
                  Guía de Estilo LEJEN
                </p>
                <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-[#141311] sm:text-4xl">
                  El arte del <span className="font-display italic font-normal">layering</span> en
                  tres alturas.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5E584F]">
                  Combinar cadenas de distintos grosores con earcuffs a presión estiliza el escote
                  y mantiene un brillo uniforme durante todo el día.
                </p>

                {/* Step selector tabs with gliding layoutId highlight */}
                <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto border-b border-[#E4DFD4] pb-5 sm:mt-7 sm:flex-wrap sm:overflow-visible">
                  {LAYERING_STEPS.map((step, index) => {
                    const active = selectedStep === index;
                    return (
                      <button
                        key={step.number}
                        type="button"
                        onClick={() => setSelectedStep(index)}
                        className={`relative min-h-[42px] shrink-0 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                          active
                            ? "text-[#F7F6F2]"
                            : "bg-[#EAE6DC] text-[#4F4A42] hover:bg-[#E1DCD1] hover:text-[#141311]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="layering-step-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-[#141311]"
                          />
                        )}
                        <span className="relative z-10">
                          {step.number}. {step.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active step editorial copy */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep.number}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="mt-6 space-y-2.5"
                  >
                    <p className="font-mono text-xs text-[#8E6D2B]">
                      Paso {currentStep.number} · {currentStep.length}
                    </p>
                    <h3 className="text-2xl font-semibold tracking-tight text-[#141311]">
                      {currentStep.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#57524A]">
                      {currentStep.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-8 flex flex-col gap-2.5 border-t border-[#E4DFD4] pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSetAdd}
                  className={`inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                    setAdded
                      ? "bg-[#2E6F4E] text-[#F7F6F2]"
                      : "bg-[#141311] text-[#F7F6F2] hover:bg-[#2C2A25]"
                  }`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {setAdded ? (
                      <motion.span
                        key="set-added"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.14 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                        <span>Set agregado a tu bolsa</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="set-add"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.14 }}
                        className="inline-flex items-center gap-2"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>Agregar set 3 piezas · {formatCOP(fullLayeringSet.priceCents)}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
                {advisorWaUrl && (
                  <a
                    href={advisorWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#D8D2C5] px-5 py-2.5 text-xs font-medium text-[#141311] transition-colors hover:bg-[#EAE6DC]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#2E6F4E]" />
                    <span>Asesoría de medidas</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* 4-Column Full-Width Craftsmanship Proof Strip */}
          <div className="mt-12 grid gap-6 border-t border-[#DDD7C9] pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {CRAFTSMANSHIP_SPECS.map((spec, idx) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.32, delay: idx * 0.05 }}
                className="space-y-1.5"
              >
                <p className="text-xs text-[#736D63]">{spec.label}</p>
                <p className="text-2xl font-semibold tracking-tight text-[#141311]">{spec.value}</p>
                <p className="text-xs leading-relaxed text-[#5E584F]">{spec.detail}</p>
              </motion.div>
            ))}
          </div>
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
