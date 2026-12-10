"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, X, Plus, Minus, MessageCircle, Eye, Check } from "lucide-react";
import { BRAND_META, type LejenProduct } from "@/lib/brand-data";
import { formatCOP, normalizeWhatsAppUrl } from "@/lib/utils";
import { useCart } from "./cart-provider";

export function ProductCard({
  product,
  onInspect,
}: {
  product: LejenProduct;
  onInspect?: (product: LejenProduct) => void;
}) {
  const { addItem } = useCart();
  const [imgError, setImgError] = React.useState(false);
  const [justAdded, setJustAdded] = React.useState(false);
  const mediaRef = React.useRef<HTMLDivElement>(null);
  const addedTimerRef = React.useRef<number | null>(null);

  const imageUrl = product.photos?.[0]?.url || "/media/lejen/png/collares-elegance-card.png";
  const isCutout = product.isCutout ?? imageUrl.endsWith(".png");

  React.useEffect(() => {
    return () => {
      if (addedTimerRef.current) window.clearTimeout(addedTimerRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = mediaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${x.toFixed(1)}%`);
    el.style.setProperty("--my", `${y.toFixed(1)}%`);
  };

  const handleQuickAdd = () => {
    addItem(product, product.options[0] || "Baño de Oro 18k", 1, false);
    setJustAdded(true);
    if (addedTimerRef.current) window.clearTimeout(addedTimerRef.current);
    addedTimerRef.current = window.setTimeout(() => setJustAdded(false), 1300);
  };

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E6E2D8] bg-white transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#D7D0C2] hover:shadow-[0_20px_40px_-24px_rgba(20,19,17,0.22)]">
      {/* Studio Media Stage */}
      <div
        ref={mediaRef}
        onClick={() => onInspect?.(product)}
        onPointerMove={handlePointerMove}
        className={`relative aspect-[4/5] w-full cursor-pointer overflow-hidden ${
          isCutout ? "bg-[#F0EDE6]" : "bg-[#141311]"
        }`}
      >
        {/* Subtle cursor-tracked studio light reflection */}
        {isCutout && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(240px circle at var(--mx, 50%) var(--my, 42%), rgba(255,248,228,0.85), rgba(235,204,126,0.16) 44%, transparent 72%)",
            }}
          />
        )}

        {/* Fine architectural top anchor rail line for hanging PNG cutouts */}
        {isCutout && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C7BFB0]/80 to-transparent"
          />
        )}

        {!imgError ? (
          isCutout ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl}
              alt={product.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="relative z-10 h-full w-full origin-top object-contain object-top pb-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] drop-shadow-[0_16px_18px_rgba(20,19,17,0.14)] group-hover:-rotate-[1.8deg] group-hover:scale-[1.035]"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl}
              alt={product.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          )
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#F0EDE6] p-6 text-center text-[#141311]">
            <span className="text-lg font-semibold">{product.title}</span>
            <span className="mt-1 text-xs text-[#6B665C]">{product.material}</span>
          </div>
        )}

        {/* Floating Quick View Trigger: always reachable on touch, elevated on desktop hover */}
        {onInspect && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              onInspect(product);
            }}
            className="absolute bottom-3.5 right-3.5 z-20 inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E4DFD4] bg-white/92 px-3.5 py-1.5 text-xs font-medium text-[#141311] shadow-xs backdrop-blur-xs transition-all duration-200 hover:bg-white sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:translate-y-1.5 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:focus-visible:translate-y-0 sm:focus-visible:opacity-100"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Vista rápida</span>
          </motion.button>
        )}
      </div>

      {/* Unboxed Contemporary Metadata */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-[11px] font-medium tracking-[0.04em] text-[#736D63]">
            <span>{product.category}</span>
            {product.tagNote && (
              <>
                <span aria-hidden="true"> · </span>
                <span className="text-[#96732D]">{product.tagNote}</span>
              </>
            )}
          </p>

          <h3 className="mt-1.5 text-[17px] font-semibold leading-snug tracking-tight text-[#141311]">
            <button
              type="button"
              onClick={() => onInspect?.(product)}
              className="text-left transition-colors hover:text-[#96732D]"
            >
              {product.title}
            </button>
          </h3>

          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#625D54]">
            {product.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EFECE4] pt-4">
          <div className="min-w-0">
            <p className="font-mono text-[15px] font-medium tabular-nums text-[#141311]">
              {formatCOP(product.priceCents)}
            </p>
            <p className="truncate text-[11px] text-[#7D766B]">
              {product.options.length > 1
                ? `${product.options.length} acabados · Waterproof`
                : "Acero 316L · Waterproof"}
            </p>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={handleQuickAdd}
            className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A88435] ${
              justAdded
                ? "bg-[#2E6F4E] text-[#F7F6F2]"
                : "bg-[#141311] text-[#F7F6F2] hover:bg-[#2C2A25]"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {justAdded ? (
                <motion.span
                  key="added"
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
                  key="add"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.14 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Agregar</span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </article>
  );
}

export function ProductQuickView({
  product,
  onClose,
}: {
  product: LejenProduct;
  onClose: () => void;
}) {
  const { addItem } = useCart();
  const [selectedOption, setSelectedOption] = React.useState(
    product.options[0] || "Baño de Oro 18k"
  );
  const [quantity, setQuantity] = React.useState(1);

  const imageUrl = product.photos[0]?.url || "/media/lejen/png/collares-elegance-card.png";
  const isCutout = product.isCutout ?? imageUrl.endsWith(".png");

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const subtotal = product.priceCents * quantity;
  const waUrl = normalizeWhatsAppUrl(
    BRAND_META.whatsappPhone,
    `¡Hola Accesorios LEJEN! Me interesa "${product.title}" (${selectedOption}, ${quantity} u. · ${formatCOP(
      subtotal
    )} COP). ¿Tienen disponibilidad para entrega en Cali o envío nacional?`
  );

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
        className="relative grid max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E4DFD4] bg-[#F7F6F2] text-[#141311] shadow-2xl sm:grid-cols-2"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar vista rápida"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-[#141311] shadow-xs transition-colors hover:bg-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Image Stage */}
        <div
          className={`relative aspect-[4/5] w-full sm:aspect-auto sm:h-full ${
            isCutout ? "bg-[#EFECE4]" : "bg-[#141311]"
          }`}
        >
          {isCutout ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain object-top pb-8 drop-shadow-[0_22px_24px_rgba(20,19,17,0.16)]"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          )}
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div className="space-y-4">
            <p className="text-xs font-medium text-[#736D63]">
              {product.category} · {product.finish}
            </p>
            <h2 className="text-2xl font-semibold leading-tight tracking-tight text-[#141311] sm:text-3xl">
              {product.title}
            </h2>
            <p className="font-mono text-xl font-medium tabular-nums text-[#141311]">
              {formatCOP(product.priceCents)}{" "}
              <span className="font-sans text-xs text-[#6B665C]">COP</span>
            </p>
            <p className="text-sm leading-relaxed text-[#57524A]">{product.description}</p>

            <div className="space-y-1 border-y border-[#E4DFD4] py-3 text-xs text-[#5E584F]">
              <p>
                <span className="font-medium text-[#141311]">Material:</span> {product.material}
              </p>
              <p>
                <span className="font-medium text-[#141311]">Medidas:</span> {product.dimensions}
              </p>
            </div>

            {/* Finish selector with gliding Framer Motion highlight */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#3D3933]">Acabado o presentación</p>
              <div className="flex flex-wrap gap-2">
                {product.options.map((opt) => {
                  const active = selectedOption === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedOption(opt)}
                      className={`relative min-h-[42px] rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors active:scale-[0.98] ${
                        active
                          ? "border-[#141311] text-[#F7F6F2]"
                          : "border-[#DBD5C9] bg-white text-[#4A453E] hover:border-[#A88435]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="quickview-option-pill"
                          transition={{ type: "spring", stiffness: 440, damping: 32 }}
                          className="absolute inset-0 rounded-[7px] bg-[#141311]"
                        />
                      )}
                      <span className="relative z-10">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity with 40px touch buttons & spring pop */}
            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-medium text-[#3D3933]">Cantidad</span>
              <div className="inline-flex items-center rounded-full border border-[#DBD5C9] bg-white">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.88 }}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Restar"
                  className="flex h-10 w-10 items-center justify-center text-[#57524A] hover:text-[#141311]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </motion.button>
                <motion.span
                  key={quantity}
                  initial={{ scale: 1.25, opacity: 0.6 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 520, damping: 24 }}
                  className="w-8 text-center font-mono text-xs tabular-nums"
                >
                  {quantity}
                </motion.span>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.88 }}
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Sumar"
                  className="flex h-10 w-10 items-center justify-center text-[#57524A] hover:text-[#141311]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </motion.button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 pt-4">
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                addItem(product, selectedOption, quantity, true);
                onClose();
              }}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#141311] px-5 py-3 text-xs font-semibold text-[#F7F6F2] transition-colors hover:bg-[#2C2A25]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Agregar a la bolsa · {formatCOP(subtotal)}</span>
            </motion.button>

            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#DBD5C9] bg-transparent px-5 py-2.5 text-xs font-medium text-[#141311] transition-colors hover:bg-[#EFECE4]"
              >
                <MessageCircle className="h-4 w-4 text-[#2E6F4E]" />
                <span>Consultar por WhatsApp</span>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
