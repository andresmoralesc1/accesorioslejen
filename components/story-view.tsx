"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Check, Minus } from "lucide-react";
import { CRAFTSMANSHIP_SPECS } from "@/lib/brand-data";
import { SiteShell } from "./site-shell";

const MATERIAL_COMPARISON = [
  {
    criterion: "Resistencia al agua y sudor",
    lejen: "100% Waterproof (ducha, mar, piscina)",
    conventional: "Se oscurece tras 2 a 4 usos",
  },
  {
    criterion: "Reacción en piel sensible",
    lejen: "Acero 316L biocompatible · Sin manchas verdes",
    conventional: "Contiene latón o níquel que irrita",
  },
  {
    criterion: "Durabilidad del baño dorado",
    lejen: "Recubrimiento PVD de oro 18k sellado al vacío",
    conventional: "Baño electrolítico superficial",
  },
  {
    criterion: "Ajuste en orejas y manos",
    lejen: "Earcuffs sin perforación y anillos graduables",
    conventional: "Tallas rígidas y cierres pesados",
  },
];

const CARE_QUESTIONS = [
  {
    q: "¿Puedo ducharme o ir a piscina con mis piezas LEJEN?",
    a: "Sí. El núcleo de acero inoxidable quirúrgico 316L con baño PVD de oro 18k soporta agua, sudor y humedad diaria sin oxidarse ni teñir la piel. Tras usarlas en mar o piscina con cloro intenso, basta enjuagarlas brevemente con agua dulce y secarlas con un paño suave.",
  },
  {
    q: "¿Cómo se colocan los earcuffs sin perforación para que no se caigan?",
    a: "Desliza el earcuff por la parte más delgada del borde superior de la oreja y bájalo suavemente hasta el punto medio del cartílago donde sientas sujeción firme y cómoda. No necesita presión excesiva ni perforación previa.",
  },
  {
    q: "¿Cómo ajusto mis anillos graduables sin deformarlos?",
    a: "Aplica una presión muy ligera y simétrica desde los laterales del aro hasta lograr tu talla (rango 5 a 9). Una vez ajustado al dedo donde prefieras llevarlo, evita abrirlo y cerrarlo todos los días.",
  },
  {
    q: "¿Qué cubre la garantía de taller en Santiago de Cali?",
    a: "Todas las piezas cuentan con garantía directa por defectos de broche, eslabón o fabricación durante 60 días. Atendemos cambios y ajustes directamente desde nuestro punto en El Peñón.",
  },
];

export function StoryView() {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  return (
    <SiteShell>
      {/* Editorial Story Header */}
      <section className="border-b border-[#E6E2D8] bg-[#F7F6F2] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8E6D2B]">
                El Taller · El Peñón, Santiago de Cali
              </p>
              <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-[#141311] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                Nacimos para crear joyería dorada que{" "}
                <span className="font-display italic font-normal">resista</span> el ritmo de Cali.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#57524A]">
                En Accesorios LEJEN seleccionamos y ensamblamos piezas arquitectónicas pensadas
                para vivir puestas. Creemos en el diseño cotidiano sin complicaciones: collares en
                capas que no se enredan, earcuffs sin perforación y acero 316L que mantiene su
                calidez dorada con el paso del tiempo.
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mt-10 overflow-hidden rounded-2xl border border-[#E4DFD4] bg-[#141311] sm:mt-12"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/lejen/atelier-editorial.jpg"
              alt="Taller de joyería Accesorios LEJEN en Santiago de Cali con piezas de oro 18k sobre piedra travertino"
              referrerPolicy="no-referrer"
              className="aspect-[16/10] w-full object-cover sm:aspect-[16/9]"
            />
          </motion.div>

          <div className="mt-10 grid gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
            {CRAFTSMANSHIP_SPECS.map((spec, idx) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.32, delay: idx * 0.05 }}
                className="space-y-1.5 border-t border-[#E4DFD4] pt-5"
              >
                <p className="text-xs text-[#736D63]">{spec.label}</p>
                <p className="text-2xl font-semibold tracking-tight text-[#141311]">{spec.value}</p>
                <p className="text-xs leading-relaxed text-[#5E584F]">{spec.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Material Comparison: Stacked Cards on Mobile + Crisp Table on Desktop */}
      <section className="border-b border-[#E6E2D8] bg-[#EFECE4] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E6D2B]">
              Ingeniería del Material
            </p>
            <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-[#141311] sm:text-4xl">
              Por qué elegimos Acero Quirúrgico 316L con baño{" "}
              <span className="font-display italic font-normal">PVD</span> de Oro 18k.
            </h2>
          </div>

          {/* Mobile Stacked Cards (Zero horizontal scroll) */}
          <div className="mt-8 space-y-3 md:hidden">
            {MATERIAL_COMPARISON.map((row, idx) => (
              <motion.div
                key={row.criterion}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.28, delay: idx * 0.04 }}
                className="rounded-2xl border border-[#E2DDD2] bg-[#F7F6F2] p-5"
              >
                <p className="text-sm font-semibold text-[#141311]">{row.criterion}</p>
                <div className="mt-3 space-y-2.5 border-t border-[#E6E2D8] pt-3 text-xs">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#2E6F4E]/15 text-[#2E6F4E]">
                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#2E6F4E]">
                        Accesorios LEJEN
                      </p>
                      <p className="mt-0.5 font-medium text-[#141311]">{row.lejen}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#DED8CC] text-[#736D63]">
                      <Minus className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#736D63]">
                        Bisutería convencional
                      </p>
                      <p className="mt-0.5 text-[#686258]">{row.conventional}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Desktop Comparison Table */}
          <div className="mt-10 hidden overflow-hidden rounded-2xl border border-[#E2DDD2] bg-[#F7F6F2] md:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E4DFD4] text-xs text-[#736D63]">
                  <th className="px-6 py-4 font-medium">Característica</th>
                  <th className="px-6 py-4 font-semibold text-[#141311]">
                    Accesorios LEJEN (316L + 18k)
                  </th>
                  <th className="px-6 py-4 font-medium">Bisutería convencional</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE6DC] text-sm">
                {MATERIAL_COMPARISON.map((row) => (
                  <tr
                    key={row.criterion}
                    className="transition-colors hover:bg-white/60"
                  >
                    <td className="px-6 py-4 font-medium text-[#141311]">{row.criterion}</td>
                    <td className="px-6 py-4 font-medium text-[#1F4E37]">{row.lejen}</td>
                    <td className="px-6 py-4 text-[#736D63]">{row.conventional}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Interactive Care & Guarantee FAQ with Smooth Spring Accordion */}
      <section className="bg-[#F7F6F2] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#8E6D2B]">
                Cuidados y Garantía
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#141311] sm:text-4xl">
                Preguntas frecuentes del{" "}
                <span className="font-display italic font-normal">taller</span>
              </h2>
            </div>
            <Link
              href="/catalogo"
              className="link-underline inline-flex items-center gap-1.5 self-start whitespace-nowrap py-1 text-sm font-medium text-[#141311]"
            >
              <span>Ir al catálogo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 divide-y divide-[#E4DFD4] border-y border-[#E4DFD4]">
            {CARE_QUESTIONS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex min-h-[58px] w-full items-center justify-between gap-4 py-5 text-left text-sm font-medium text-[#141311] transition-colors hover:text-[#8E6D2B] sm:text-base"
                  >
                    <span>{item.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EFECE4] text-[#5E584F]"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-4 text-sm leading-relaxed text-[#57524A] sm:pr-10">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
