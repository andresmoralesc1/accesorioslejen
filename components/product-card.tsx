"use client";

import * as React from "react";
import { ShoppingBag, X, Plus, Minus, MessageCircle, Eye } from "lucide-react";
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
  const imageUrl = product.photos?.[0]?.url || "/media/lejen/collares-elegance.jpg";

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#E6E2D8] bg-white transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-18px_rgba(23,22,20,0.22)]">
      {/* Uniform 4:3 dark-studio product media frame */}
      <div
        onClick={() => onInspect?.(product)}
        className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden bg-[#0C0B0A]"
      >
        {!imgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={product.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#171512] to-[#0C0B0A] p-6 text-center text-[#C9B382]">
            <span className="font-display text-2xl">{product.title}</span>
            <span className="mt-1 text-xs text-[#9C9383]">{product.material}</span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
        {onInspect && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspect(product);
            }}
            className="absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FAF9F6]/95 px-4 py-1.5 text-xs font-medium text-[#171614] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Vista rápida</span>
          </button>
        )}
      </div>

      {/* Clean unboxed editorial metadata */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-xs text-[#736C62]">
            <span>{product.category}</span>
            {product.tagNote && (
              <>
                <span aria-hidden="true"> · </span>
                <span className="text-[#96732D]">{product.tagNote}</span>
              </>
            )}
          </p>

          <h3 className="mt-1.5 font-display text-xl font-medium leading-snug text-[#171614]">
            <button
              type="button"
              onClick={() => onInspect?.(product)}
              className="text-left transition-colors hover:text-[#96732D]"
            >
              {product.title}
            </button>
          </h3>

          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5E584F]">
            {product.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EFECE4] pt-4">
          <div className="min-w-0">
            <p className="font-mono text-base font-medium tabular-nums text-[#171614]">
              {formatCOP(product.priceCents)}
            </p>
            <p className="truncate text-[11px] text-[#7D766B]">Acero 316L · Waterproof</p>
          </div>

          <button
            type="button"
            onClick={() => addItem(product, product.options[0] || "Baño de Oro 18k", 1)}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#171614] px-4 py-2 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#2F2C27] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08B3E]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Agregar</span>
          </button>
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
  const [selectedOption, setSelectedOption] = React.useState(product.options[0] || "Baño de Oro 18k");
  const [quantity, setQuantity] = React.useState(1);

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
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E6E2D8] bg-[#FAF9F6] text-[#171614] shadow-2xl sm:grid-cols-2"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar vista rápida"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#171614] shadow-xs transition-colors hover:bg-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Image */}
        <div className="relative aspect-[4/5] w-full bg-[#0C0B0A] sm:h-full sm:aspect-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.photos[0]?.url || "/media/lejen/collares-elegance.jpg"}
            alt={product.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div className="space-y-4">
            <p className="text-xs text-[#736C62]">
              {product.category} · {product.finish}
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight text-[#171614]">
              {product.title}
            </h2>
            <p className="font-mono text-xl font-medium tabular-nums text-[#171614]">
              {formatCOP(product.priceCents)} <span className="text-xs font-sans text-[#6B655C]">COP</span>
            </p>
            <p className="text-sm leading-relaxed text-[#57524A]">{product.description}</p>

            <div className="border-y border-[#E6E2D8] py-3 text-xs text-[#5E584F] space-y-1">
              <p>
                <span className="font-medium text-[#171614]">Material:</span> {product.material}
              </p>
              <p>
                <span className="font-medium text-[#171614]">Medidas:</span> {product.dimensions}
              </p>
            </div>

            {/* Finish selector */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#3D3933]">Acabado o presentación</p>
              <div className="flex flex-wrap gap-2">
                {product.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedOption(opt)}
                    className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      selectedOption === opt
                        ? "border-[#171614] bg-[#171614] text-[#FAF9F6]"
                        : "border-[#DBD5C9] bg-white text-[#4A453E] hover:border-[#A68238]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-medium text-[#3D3933]">Cantidad</span>
              <div className="inline-flex items-center rounded-full border border-[#DBD5C9] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Restar"
                  className="flex h-8 w-8 items-center justify-center text-[#57524A] hover:text-[#171614]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center font-mono text-xs tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Sumar"
                  className="flex h-8 w-8 items-center justify-center text-[#57524A] hover:text-[#171614]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 pt-4">
            <button
              type="button"
              onClick={() => {
                addItem(product, selectedOption, quantity);
                onClose();
              }}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#171614] px-5 py-3 text-xs font-semibold text-[#FAF9F6] transition-colors hover:bg-[#2E2B26]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Agregar a la bolsa · {formatCOP(subtotal)}</span>
            </button>

            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#DBD5C9] bg-transparent px-5 py-2.5 text-xs font-medium text-[#171614] transition-colors hover:bg-[#F1EFEA]"
              >
                <MessageCircle className="h-4 w-4 text-[#2E6F4E]" />
                <span>Consultar por WhatsApp</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
