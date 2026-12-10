"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MessageCircle,
  Instagram,
  Mail,
  MapPin,
  Copy,
  Check,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { BRAND_META, SHIPPING_ZONES } from "@/lib/brand-data";
import { normalizeWhatsAppUrl } from "@/lib/utils";
import { SiteShell } from "./site-shell";

const REQUEST_TYPES = [
  {
    id: "layering",
    label: "Set de layering a medida",
    placeholder:
      "Cuéntanos qué escote o colores usas más y si prefieres oro 18k o plata 316L.",
  },
  {
    id: "earcuffs",
    label: "Asesoría de earcuffs",
    placeholder:
      "Indícanos si prefieres estilos delgados minimalistas o siluetas más protagónicas.",
  },
  {
    id: "regalo",
    label: "Empaque para regalo",
    placeholder:
      "Escribe la dedicatoria para la tarjeta y la fecha en que necesitas la entrega.",
  },
  {
    id: "mayor",
    label: "Eventos o por mayor",
    placeholder:
      "Cuéntanos cuántas piezas estimas y la fecha de tu celebración o evento.",
  },
] as const;

export function ContactView() {
  const [requestType, setRequestType] =
    React.useState<(typeof REQUEST_TYPES)[number]["id"]>("layering");
  const [finish, setFinish] = React.useState("Baño de Oro 18k");
  const [name, setName] = React.useState("");
  const [note, setNote] = React.useState("");
  const [copied, setCopied] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const selectedType = REQUEST_TYPES.find((r) => r.id === requestType) || REQUEST_TYPES[0];

  const composedMessage = React.useMemo(() => {
    const sender = name.trim() ? `Soy ${name.trim()}. ` : "";
    const detail = note.trim() || selectedType.placeholder;
    return `¡Hola Accesorios LEJEN! ${sender}Quisiera asesoría para: ${selectedType.label} (Acabado: ${finish}).\n\nDetalle: ${detail}`;
  }, [name, note, selectedType, finish]);

  const waUrl = normalizeWhatsAppUrl(BRAND_META.whatsappPhone, composedMessage);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(composedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <SiteShell>
      {/* Header + Contact Channels */}
      <section className="border-b border-[#E6E2D8] bg-[#F7F6F2] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Info */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#8E6D2B]">
                  Atención Directa · Santiago de Cali
                </p>
                <h1 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-[#141311] sm:text-5xl">
                  Conversa con el taller y arma tu{" "}
                  <span className="font-display italic font-normal">combinación</span> ideal.
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-[#57524A]">
                  Te asesoramos por WhatsApp en minutos con fotos reales, largos recomendados de
                  cadenas y tiempos de domicilio el mismo día en Cali.
                </p>
              </div>

              <div className="divide-y divide-[#E4DFD4] border-y border-[#E4DFD4] text-sm">
                <div className="flex items-start gap-3 py-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8E6D2B]" />
                  <div>
                    <p className="font-medium text-[#141311]">Taller & Despachos</p>
                    <p className="mt-0.5 text-xs text-[#5E584F]">
                      El Peñón, Santiago de Cali · Valle del Cauca, Colombia
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 py-4">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#2E6F4E]" />
                  <div>
                    <p className="font-medium text-[#141311]">WhatsApp Directo</p>
                    <a
                      href={
                        normalizeWhatsAppUrl(BRAND_META.whatsappPhone, "¡Hola Accesorios LEJEN!") ||
                        "#"
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline mt-0.5 inline-block font-mono text-xs text-[#5E584F] hover:text-[#141311]"
                    >
                      +57 315 632 4428 · Lunes a Sábado, 9:00 a.m. – 7:00 p.m.
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 py-4">
                  <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#8E6D2B]" />
                  <div>
                    <p className="font-medium text-[#141311]">Instagram</p>
                    <a
                      href="https://instagram.com/accesorioslejen"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline mt-0.5 inline-block text-xs text-[#5E584F] hover:text-[#141311]"
                    >
                      @accesorioslejen
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 py-4">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8E6D2B]" />
                  <div>
                    <p className="font-medium text-[#141311]">Correo electrónico</p>
                    <a
                      href={`mailto:${BRAND_META.email}`}
                      className="link-underline mt-0.5 inline-block text-xs text-[#5E584F] hover:text-[#141311]"
                    >
                      {BRAND_META.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Custom Order Builder */}
            <div className="rounded-2xl border border-[#E4DFD4] bg-white p-6 shadow-[0_14px_34px_-26px_rgba(20,19,17,0.18)] sm:p-8 lg:col-span-7">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="flex h-full flex-col justify-center space-y-5 py-6"
                  >
                    <CheckCircle2 className="h-8 w-8 text-[#2E6F4E]" />
                    <div>
                      <p className="font-mono text-xs text-[#2E6F4E]">Solicitud preparada</p>
                      <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#141311] sm:text-3xl">
                        Tu asesoría está lista para enviarse
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#57524A]">
                        Hemos guardado tu nota personalizada. Abre WhatsApp ahora para recibir
                        fotos de combinaciones disponibles en El Peñón.
                      </p>
                    </div>
                    <div className="whitespace-pre-line rounded-xl bg-[#EFECE4] p-4 text-xs leading-relaxed text-[#3D3933]">
                      {composedMessage}
                    </div>
                    <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
                      {waUrl && (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#141311] px-6 py-2.5 text-xs font-semibold text-[#F7F6F2] transition-colors hover:bg-[#2C2A25]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Abrir en WhatsApp</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="min-h-[46px] rounded-full border border-[#DBD5C9] px-5 py-2.5 text-xs font-medium text-[#141311] transition-colors hover:bg-[#EFECE4]"
                      >
                        Editar consulta
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-2xl font-semibold tracking-tight text-[#141311] sm:text-3xl">
                        Diseña tu consulta o encargo
                      </h2>
                      <p className="mt-1 text-xs text-[#6B665C]">
                        Elige el tipo de asesoría y genera un mensaje listo para nuestro taller.
                      </p>
                    </div>

                    {/* Request Type with gliding Framer Motion selection */}
                    <div className="space-y-2">
                      <span className="block text-xs font-medium text-[#3D3933]">
                        Motivo de consulta
                      </span>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {REQUEST_TYPES.map((item) => {
                          const active = requestType === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setRequestType(item.id)}
                              className={`relative min-h-[46px] rounded-xl border px-4 py-2.5 text-left text-xs font-medium transition-colors active:scale-[0.98] ${
                                active
                                  ? "border-[#141311] text-[#F7F6F2]"
                                  : "border-[#DBD5C9] bg-[#F7F6F2] text-[#4A453E] hover:border-[#A88435]"
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="contact-type-pill"
                                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                                  className="absolute inset-0 rounded-[11px] bg-[#141311]"
                                />
                              )}
                              <span className="relative z-10">{item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Finish & Name (16px on mobile to prevent iOS zoom) */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-xs font-medium text-[#3D3933]"
                        >
                          Tu nombre
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ej. Camila Rojas"
                          className="min-h-[44px] w-full rounded-lg border border-[#DBD5C9] bg-[#F7F6F2] px-3.5 py-2 text-base text-[#141311] outline-none transition-colors focus:border-[#A88435] focus:bg-white sm:text-sm"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-finish"
                          className="mb-1.5 block text-xs font-medium text-[#3D3933]"
                        >
                          Acabado preferido
                        </label>
                        <div className="relative">
                          <select
                            id="contact-finish"
                            value={finish}
                            onChange={(e) => setFinish(e.target.value)}
                            className="min-h-[44px] w-full cursor-pointer appearance-none rounded-lg border border-[#DBD5C9] bg-[#F7F6F2] pl-3.5 pr-9 py-2 text-base text-[#141311] outline-none transition-colors focus:border-[#A88435] focus:bg-white sm:text-sm"
                          >
                            <option value="Baño de Oro 18k">Baño de Oro 18k</option>
                            <option value="Acero Plateado 316L">Acero Plateado 316L</option>
                            <option value="Combinación Oro & Plata">Combinación Oro & Plata</option>
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#736D63]" />
                        </div>
                      </div>
                    </div>

                    {/* Custom Note */}
                    <div>
                      <label
                        htmlFor="contact-note"
                        className="mb-1.5 block text-xs font-medium text-[#3D3933]"
                      >
                        Detalles o preferencias
                      </label>
                      <textarea
                        id="contact-note"
                        rows={3}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder={selectedType.placeholder}
                        className="w-full rounded-lg border border-[#DBD5C9] bg-[#F7F6F2] px-3.5 py-2.5 text-base text-[#141311] outline-none transition-colors focus:border-[#A88435] focus:bg-white sm:text-sm"
                      />
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                      {waUrl && (
                        <motion.a
                          whileTap={{ scale: 0.98 }}
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#141311] px-6 py-3 text-xs font-semibold text-[#F7F6F2] transition-colors hover:bg-[#2C2A25]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Enviar por WhatsApp</span>
                        </motion.a>
                      )}
                      <motion.button
                        type="submit"
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap rounded-full border border-[#DBD5C9] px-5 py-3 text-xs font-medium text-[#141311] transition-colors hover:bg-[#EFECE4]"
                      >
                        Guardar resumen
                      </motion.button>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={handleCopy}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-xs font-medium text-[#6B665C] transition-colors hover:text-[#141311]"
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {copied ? (
                            <motion.span
                              key="copied"
                              initial={{ opacity: 0, y: 3 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -3 }}
                              transition={{ duration: 0.14 }}
                              className="inline-flex items-center gap-1.5 text-[#2E6F4E]"
                            >
                              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                              <span>Copiado</span>
                            </motion.span>
                          ) : (
                            <motion.span
                              key="copy"
                              initial={{ opacity: 0, y: 3 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -3 }}
                              transition={{ duration: 0.14 }}
                              className="inline-flex items-center gap-1.5"
                            >
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copiar texto</span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Cali & Colombia Shipping Coverage Cards */}
      <section className="bg-[#EFECE4] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E6D2B]">
              Cobertura y Entregas
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#141311] sm:text-4xl">
              Domicilios el mismo día en Cali y envíos{" "}
              <span className="font-display italic font-normal">asegurados</span> a todo el país.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SHIPPING_ZONES.map((z, idx) => (
              <motion.div
                key={z.zone}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.32, delay: idx * 0.05 }}
                className="flex flex-col justify-between rounded-2xl border border-[#E2DDD2] bg-[#F7F6F2] p-6 transition-shadow hover:shadow-[0_14px_30px_-22px_rgba(20,19,17,0.18)]"
              >
                <div>
                  <p className="font-mono text-xs text-[#8E6D2B]">{z.eta}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#141311]">
                    {z.zone}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5E584F]">{z.neighborhoods}</p>
                </div>
                <p className="mt-5 border-t border-[#E4DFD4] pt-4 font-mono text-xs font-medium tabular-nums text-[#141311]">
                  {z.fee}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
