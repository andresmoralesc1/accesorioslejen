"use client";

import * as React from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  ShoppingBag,
  MessageCircle,
  CheckCircle2,
  Trash2,
  ArrowRight,
  Check,
  Copy,
} from "lucide-react";
import { BRAND_META, FREE_SHIPPING_CALI_CENTS, type LejenProduct } from "@/lib/brand-data";
import { formatCOP, normalizeWhatsAppUrl } from "@/lib/utils";

export type CartItem = {
  id: string;
  productId: string;
  title: string;
  priceCents: number;
  image: string;
  isCutout?: boolean;
  option: string;
  quantity: number;
};

type ConfirmedOrder = {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  items: CartItem[];
  totalCents: number;
};

type ToastNotice = {
  id: number;
  title: string;
  option: string;
};

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotalCents: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (
    product: Pick<LejenProduct, "id" | "title" | "priceCents" | "photos" | "isCutout">,
    option?: string,
    quantity?: number,
    openDrawer?: boolean
  ) => void;
  updateQuantity: (lineId: string, delta: number) => void;
  removeItem: (lineId: string) => void;
  clearCart: () => void;
  lastAddedTitle: string | null;
};

const CartContext = React.createContext<CartContextValue | null>(null);
const STORAGE_KEY = "lejen_bag_v2";

export function useCart() {
  const ctx = React.useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = React.useState(false);
  const [lastAddedTitle, setLastAddedTitle] = React.useState<string | null>(null);
  const [toast, setToast] = React.useState<ToastNotice | null>(null);
  const [hydrated, setHydrated] = React.useState(false);
  const toastTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore storage read issues
    } finally {
      setHydrated(true);
    }
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write issues
    }
  }, [items, hydrated]);

  React.useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const addItem = React.useCallback(
    (
      product: Pick<LejenProduct, "id" | "title" | "priceCents" | "photos" | "isCutout">,
      option = "Baño de Oro 18k",
      quantity = 1,
      openDrawer = false
    ) => {
      const lineId = `${product.id}::${option}`;
      const image = product.photos?.[0]?.url || "/media/lejen/png/collares-elegance-card.png";
      setItems((prev) => {
        const existing = prev.find((item) => item.id === lineId);
        if (existing) {
          return prev.map((item) =>
            item.id === lineId
              ? { ...item, quantity: Math.min(12, item.quantity + quantity) }
              : item
          );
        }
        return [
          ...prev,
          {
            id: lineId,
            productId: product.id,
            title: product.title,
            priceCents: product.priceCents,
            image,
            isCutout: product.isCutout ?? image.endsWith(".png"),
            option,
            quantity,
          },
        ];
      });

      setLastAddedTitle(product.title);

      if (openDrawer) {
        setToast(null);
        setIsOpen(true);
      } else {
        setToast({ id: Date.now(), title: product.title, option });
        if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = window.setTimeout(() => {
          setToast(null);
        }, 3500);
      }
    },
    []
  );

  const updateQuantity = React.useCallback((lineId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === lineId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = React.useCallback((lineId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== lineId));
  }, []);

  const clearCart = React.useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = React.useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );
  const subtotalCents = React.useMemo(
    () => items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0),
    [items]
  );

  const value = React.useMemo(
    () => ({
      items,
      itemCount,
      subtotalCents,
      isOpen,
      setIsOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      lastAddedTitle,
    }),
    [
      items,
      itemCount,
      subtotalCents,
      isOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      lastAddedTitle,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <CartContext.Provider value={value}>
        {children}

        {/* Non-blocking tactile toast on add */}
        <AnimatePresence>
          {toast && !isOpen && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-50 flex w-[calc(100vw-1.5rem)] max-w-md -translate-x-1/2 items-center justify-between gap-3 rounded-full border border-[#2C2924] bg-[#141311]/96 py-2.5 pl-3.5 pr-2.5 text-[#F7F6F2] shadow-[0_20px_48px_-14px_rgba(20,19,17,0.45)] backdrop-blur-md"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#A88435] text-[#141311]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-[#F7F6F2]">
                    Agregado · {toast.title}
                  </p>
                  <p className="truncate text-[11px] text-[#ABA496]">{toast.option}</p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setToast(null);
                    setIsOpen(true);
                  }}
                  className="min-h-[34px] rounded-full bg-[#F7F6F2] px-3.5 py-1.5 text-xs font-semibold text-[#141311] transition-transform active:scale-95 hover:bg-[#EAE5DA]"
                >
                  Ver bolsa
                </button>
                <button
                  type="button"
                  onClick={() => setToast(null)}
                  aria-label="Descartar aviso"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#ABA496] transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Spring Slide-Over Bag Drawer */}
        <AnimatePresence>{isOpen && <BagDrawer />}</AnimatePresence>
      </CartContext.Provider>
    </MotionConfig>
  );
}

function BagDrawer() {
  const { items, subtotalCents, setIsOpen, updateQuantity, removeItem, clearCart } = useCart();
  const [step, setStep] = React.useState<"bag" | "checkout" | "confirmed">("bag");
  const [customerName, setCustomerName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [city, setCity] = React.useState("Santiago de Cali");
  const [paymentMethod, setPaymentMethod] = React.useState("Nequi");
  const [formError, setFormError] = React.useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = React.useState<ConfirmedOrder | null>(null);
  const [copiedOrder, setCopiedOrder] = React.useState(false);

  const handleCopyOrder = (orderNumber: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(orderNumber);
      setCopiedOrder(true);
      window.setTimeout(() => setCopiedOrder(false), 2000);
    }
  };

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [setIsOpen]);

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_CALI_CENTS - subtotalCents);
  const shippingCents =
    subtotalCents >= FREE_SHIPPING_CALI_CENTS || subtotalCents === 0 ? 0 : 800000;
  const grandTotalCents = subtotalCents + shippingCents;
  const shippingProgress = Math.min(
    100,
    Math.round((subtotalCents / FREE_SHIPPING_CALI_CENTS) * 100)
  );

  const whatsappSummaryUrl = React.useMemo(() => {
    const list = items
      .map(
        (i) =>
          `• ${i.quantity}x ${i.title} (${i.option}) — ${formatCOP(i.priceCents * i.quantity)}`
      )
      .join("\n");
    const msg = `¡Hola Accesorios LEJEN! Quiero confirmar este pedido desde la tienda:\n\n${list}\n\nSubtotal: ${formatCOP(
      subtotalCents
    )} COP\nEnvío estimado: ${
      shippingCents === 0 ? "Gratis en Cali" : formatCOP(shippingCents)
    }\nTotal: ${formatCOP(grandTotalCents)} COP\n\n¿Me confirman disponibilidad y envío?`;
    return normalizeWhatsAppUrl(BRAND_META.whatsappPhone, msg);
  }, [items, subtotalCents, shippingCents, grandTotalCents]);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError("Por favor completa tu nombre, teléfono WhatsApp y dirección de entrega.");
      return;
    }
    setFormError(null);
    const orderNumber = `LJ-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({
      orderNumber,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: `${address.trim()}, ${city}`,
      paymentMethod,
      items: [...items],
      totalCents: grandTotalCents,
    });
    clearCart();
    setStep("confirmed");
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Bolsa de compra"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex justify-end bg-[#141311]/45 backdrop-blur-xs"
      onClick={() => setIsOpen(false)}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 360, damping: 36 }}
        className="flex h-full w-full max-w-md flex-col bg-[#F7F6F2] text-[#141311] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E4DFD4] px-6 py-5">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-[#141311]">
              {step === "bag"
                ? "Tu Bolsa"
                : step === "checkout"
                ? "Datos de Entrega"
                : "Pedido Confirmado"}
            </h2>
            <p className="text-xs text-[#6B665C]">Accesorios LEJEN · Santiago de Cali</p>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar bolsa"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#57524A] transition-colors hover:bg-[#ECE8DF] hover:text-[#141311]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === "confirmed" && confirmedOrder ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 py-4"
            >
              <div className="flex items-start gap-3 border-b border-[#E4DFD4] pb-5">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#2E6F4E]" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-mono text-xs font-medium text-[#2E6F4E]">
                      Pedido #{confirmedOrder.orderNumber} confirmado
                    </p>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => handleCopyOrder(confirmedOrder.orderNumber)}
                      className="inline-flex min-h-[28px] items-center gap-1 rounded-full border border-[#DBD5C9] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#3D3933] transition-colors hover:border-[#141311] hover:text-[#141311]"
                    >
                      {copiedOrder ? (
                        <>
                          <Check className="h-3 w-3 text-[#2E6F4E]" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copiar código</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                  <h3 className="mt-1 text-xl font-semibold text-[#141311]">
                    Preparando empaque en El Peñón
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5E584F]">
                    Gracias, {confirmedOrder.customerName}. Hemos reservado tus piezas. También
                    puedes enviar este comprobante por WhatsApp para coordinar la hora exacta de
                    entrega.
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between gap-4 py-1">
                  <span className="text-[#6B665C]">Destinatario</span>
                  <span className="text-right font-medium">{confirmedOrder.customerName}</span>
                </div>
                <div className="flex justify-between gap-4 py-1">
                  <span className="text-[#6B665C]">Teléfono</span>
                  <span className="text-right font-mono">{confirmedOrder.phone}</span>
                </div>
                <div className="flex justify-between gap-4 py-1">
                  <span className="text-[#6B665C]">Dirección</span>
                  <span className="text-right">{confirmedOrder.address}</span>
                </div>
                <div className="flex justify-between gap-4 py-1">
                  <span className="text-[#6B665C]">Método de pago</span>
                  <span className="text-right font-medium">{confirmedOrder.paymentMethod}</span>
                </div>
              </div>

              <div className="border-t border-[#E4DFD4] pt-4">
                <p className="mb-3 text-xs font-medium text-[#6B665C]">Resumen de piezas</p>
                <ul className="space-y-2.5 text-xs">
                  {confirmedOrder.items.map((item) => (
                    <li key={item.id} className="flex items-baseline justify-between gap-3">
                      <span className="text-[#141311]">
                        {item.quantity}x {item.title} · {item.option}
                      </span>
                      <span className="shrink-0 font-mono tabular-nums text-[#5E584F]">
                        {formatCOP(item.priceCents * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-baseline justify-between border-t border-[#E4DFD4] pt-3">
                  <span className="text-sm font-medium">Total a pagar</span>
                  <span className="font-mono text-base font-semibold tabular-nums">
                    {formatCOP(confirmedOrder.totalCents)} COP
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                {normalizeWhatsAppUrl(
                  BRAND_META.whatsappPhone,
                  `¡Hola Accesorios LEJEN! Acabo de registrar mi pedido #${confirmedOrder.orderNumber} a nombre de ${
                    confirmedOrder.customerName
                  } (${confirmedOrder.address}) por ${formatCOP(
                    confirmedOrder.totalCents
                  )} COP con pago por ${confirmedOrder.paymentMethod}.`
                ) && (
                  <a
                    href={
                      normalizeWhatsAppUrl(
                        BRAND_META.whatsappPhone,
                        `¡Hola Accesorios LEJEN! Acabo de registrar mi pedido #${confirmedOrder.orderNumber} a nombre de ${
                          confirmedOrder.customerName
                        } (${confirmedOrder.address}) por ${formatCOP(
                          confirmedOrder.totalCents
                        )} COP con pago por ${confirmedOrder.paymentMethod}.`
                      ) || "#"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#141311] px-5 py-3 text-xs font-semibold text-[#F7F6F2] transition-colors hover:bg-[#2C2A25]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enviar comprobante por WhatsApp</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setStep("bag");
                    setIsOpen(false);
                  }}
                  className="min-h-[44px] w-full rounded-full border border-[#D8D2C5] px-5 py-2.5 text-xs font-medium text-[#141311] transition-colors hover:bg-[#EFECE4]"
                >
                  Seguir explorando
                </button>
              </div>
            </motion.div>
          ) : step === "checkout" ? (
            <motion.form
              key="checkout-form"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              id="lejen-checkout-form"
              onSubmit={handleCheckoutSubmit}
              className="space-y-4"
            >
              <button
                type="button"
                onClick={() => setStep("bag")}
                className="text-xs font-medium text-[#6B665C] underline-offset-4 hover:text-[#141311] hover:underline"
              >
                ← Volver a la bolsa
              </button>

              <div className="space-y-3 pt-1">
                <div>
                  <label
                    htmlFor="chk-name"
                    className="mb-1.5 block text-xs font-medium text-[#3D3933]"
                  >
                    Nombre completo
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej. Valentina Morales"
                    className="min-h-[44px] w-full rounded-lg border border-[#DBD5C9] bg-white px-3.5 py-2.5 text-base text-[#141311] outline-none transition-colors focus:border-[#A88435] sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="chk-phone"
                    className="mb-1.5 block text-xs font-medium text-[#3D3933]"
                  >
                    WhatsApp / Celular
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej. 315 000 0000"
                    className="min-h-[44px] w-full rounded-lg border border-[#DBD5C9] bg-white px-3.5 py-2.5 text-base text-[#141311] outline-none transition-colors focus:border-[#A88435] sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="chk-city"
                    className="mb-1.5 block text-xs font-medium text-[#3D3933]"
                  >
                    Ciudad de entrega
                  </label>
                  <select
                    id="chk-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-[#DBD5C9] bg-white px-3.5 py-2.5 text-base text-[#141311] outline-none transition-colors focus:border-[#A88435] sm:text-sm"
                  >
                    <option value="Santiago de Cali">Santiago de Cali (domicilio mismo día)</option>
                    <option value="Palmira / Jamundí / Yumbo">Palmira / Jamundí / Yumbo</option>
                    <option value="Bogotá D.C.">Bogotá D.C.</option>
                    <option value="Medellín">Medellín</option>
                    <option value="Otra ciudad de Colombia">Otra ciudad de Colombia</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="chk-address"
                    className="mb-1.5 block text-xs font-medium text-[#3D3933]"
                  >
                    Dirección y barrio
                  </label>
                  <input
                    id="chk-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Ej. Calle 2 Oeste # 3-45, El Peñón"
                    className="min-h-[44px] w-full rounded-lg border border-[#DBD5C9] bg-white px-3.5 py-2.5 text-base text-[#141311] outline-none transition-colors focus:border-[#A88435] sm:text-sm"
                  />
                </div>

                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#3D3933]">
                    Método de pago preferido
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {["Nequi", "Daviplata", "Bancolombia", "Contra entrega Cali"].map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`min-h-[42px] rounded-lg border px-3 py-2 text-xs font-medium transition-all active:scale-[0.98] ${
                          paymentMethod === method
                            ? "border-[#141311] bg-[#141311] text-[#F7F6F2]"
                            : "border-[#DBD5C9] bg-white text-[#4A453E] hover:border-[#A88435]"
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {formError && (
                <p className="rounded-lg bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                  {formError}
                </p>
              )}

              <div className="border-t border-[#E4DFD4] pt-4 text-xs">
                <div className="flex justify-between py-1 text-[#6B665C]">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">{formatCOP(subtotalCents)}</span>
                </div>
                <div className="flex justify-between py-1 text-[#6B665C]">
                  <span>Envío estimado</span>
                  <span className="font-mono tabular-nums">
                    {shippingCents === 0 ? "Cortesía" : formatCOP(shippingCents)}
                  </span>
                </div>
                <div className="mt-2 flex justify-between border-t border-[#E4DFD4] pt-2 text-sm font-semibold text-[#141311]">
                  <span>Total</span>
                  <span className="font-mono tabular-nums">{formatCOP(grandTotalCents)} COP</span>
                </div>
              </div>
            </motion.form>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="h-9 w-9 text-[#B5AD9E]" strokeWidth={1.3} />
              <p className="mt-4 text-xl font-semibold text-[#141311]">Tu bolsa está vacía</p>
              <p className="mt-2 max-w-[28ch] text-xs leading-relaxed text-[#6B665C]">
                Explora nuestros earcuffs sin perforación, collares superpuestos y anillos
                graduables waterproof.
              </p>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="mt-6 min-h-[44px] rounded-full bg-[#141311] px-6 py-2.5 text-xs font-semibold text-[#F7F6F2] transition-transform active:scale-[0.97] hover:bg-[#2C2A25]"
              >
                Explorar piezas
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Animated Free shipping progress */}
              <div className="rounded-xl bg-[#EFECE4] p-4">
                <p className="text-xs text-[#3D3933]">
                  {remainingForFreeShipping === 0 ? (
                    <span className="font-medium text-[#2E6F4E]">
                      Tienes domicilio cortesía incluido en Santiago de Cali.
                    </span>
                  ) : (
                    <>
                      Te faltan{" "}
                      <span className="font-mono font-semibold tabular-nums text-[#141311]">
                        {formatCOP(remainingForFreeShipping)}
                      </span>{" "}
                      para domicilio gratis en Cali.
                    </>
                  )}
                </p>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#DFDAD0]">
                  <motion.div
                    className="h-full rounded-full bg-[#A88435]"
                    initial={false}
                    animate={{ width: `${shippingProgress}%` }}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  />
                </div>
              </div>

              {/* Line items */}
              <ul className="divide-y divide-[#E4DFD4]">
                <AnimatePresence initial={false}>
                  {items.map((item) => {
                    const cutout = item.isCutout ?? item.image.endsWith(".png");
                    return (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0, overflow: "hidden" }}
                        transition={{ duration: 0.2 }}
                        className="flex gap-4 py-4"
                      >
                        <div
                          className={`h-20 w-16 shrink-0 overflow-hidden rounded-lg ${
                            cutout ? "bg-[#EFECE4]" : "bg-[#141311]"
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.image}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className={
                              cutout
                                ? "h-full w-full object-contain object-top drop-shadow-[0_6px_8px_rgba(20,19,17,0.18)]"
                                : "h-full w-full object-cover"
                            }
                          />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="truncate text-sm font-medium text-[#141311]">
                                {item.title}
                              </h3>
                              <p className="mt-0.5 text-xs text-[#6B665C]">{item.option}</p>
                            </div>
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.9 }}
                              onClick={() => removeItem(item.id)}
                              aria-label={`Eliminar ${item.title}`}
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#8A8377] transition-colors hover:bg-[#EFECE4] hover:text-[#141311]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </motion.button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[#DBD5C9] bg-white">
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.88 }}
                                onClick={() => updateQuantity(item.id, -1)}
                                aria-label="Restar unidad"
                                className="flex h-9 w-9 items-center justify-center text-[#57524A] transition-colors hover:text-[#141311]"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </motion.button>
                              <motion.span
                                key={item.quantity}
                                initial={{ scale: 1.25, opacity: 0.6 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ type: "spring", stiffness: 520, damping: 24 }}
                                className="w-7 text-center font-mono text-xs tabular-nums"
                              >
                                {item.quantity}
                              </motion.span>
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.88 }}
                                onClick={() => updateQuantity(item.id, 1)}
                                aria-label="Sumar unidad"
                                className="flex h-9 w-9 items-center justify-center text-[#57524A] transition-colors hover:text-[#141311]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </motion.button>
                            </div>
                            <span className="font-mono text-sm font-medium tabular-nums text-[#141311]">
                              {formatCOP(item.priceCents * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    );
                  })}
                </AnimatePresence>
              </ul>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {step === "bag" && items.length > 0 && (
          <div className="space-y-3 border-t border-[#E4DFD4] bg-white px-6 py-5">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#6B665C]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatCOP(subtotalCents)} COP</span>
              </div>
              <div className="flex justify-between text-[#6B665C]">
                <span>Envío Cali</span>
                <span className="font-mono tabular-nums">
                  {shippingCents === 0 ? "Cortesía" : formatCOP(shippingCents)}
                </span>
              </div>
              <div className="flex justify-between pt-2 text-sm font-semibold text-[#141311]">
                <span>Total estimado</span>
                <span className="font-mono tabular-nums">{formatCOP(grandTotalCents)} COP</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep("checkout")}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#141311] px-5 py-3 text-xs font-semibold text-[#F7F6F2] transition-transform active:scale-[0.98] hover:bg-[#2C2A25]"
            >
              <span>Continuar al envío y pago</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            {whatsappSummaryUrl && (
              <a
                href={whatsappSummaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#DBD5C9] bg-transparent px-5 py-2.5 text-xs font-medium text-[#141311] transition-colors hover:bg-[#EFECE4]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#2E6F4E]" />
                <span>Pedir directo por WhatsApp</span>
              </a>
            )}
          </div>
        )}

        {step === "checkout" && (
          <div className="border-t border-[#E4DFD4] bg-white px-6 py-5">
            <button
              type="submit"
              form="lejen-checkout-form"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#141311] px-5 py-3 text-xs font-semibold text-[#F7F6F2] transition-transform active:scale-[0.98] hover:bg-[#2C2A25]"
            >
              <span>Confirmar pedido · {formatCOP(grandTotalCents)}</span>
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
