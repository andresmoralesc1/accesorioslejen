"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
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
      <section className="border-b border-[#E6E2D8] bg-[#FAF9F6] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8E6D2B]">
                El Taller · El Peñón, Santiago de Cali
              </p>
              <h1 className="mt-3 text-balance font-display text-4xl font-medium tracking-tight text-[#171614] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                Nacimos para crear joyería dorada que resista el ritmo y el clima de Cali.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#57524A]">
                En Accesorios LEJEN seleccionamos y ensamblamos piezas arquitectónicas pensadas para vivir puestas. Creemos en el lujo cotidiano sin complicaciones: collares en capas que no se enredan, earcuffs sin perforación y acero 316L que mantiene su calidez dorada con el paso del tiempo.
              </p>
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-2xl bg-[#171614]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/lejen/atelier-editorial.jpg"
              alt="Taller de joyería Accesorios LEJEN en Santiago de Cali con piezas de oro 18k sobre piedra travertino"
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CRAFTSMANSHIP_SPECS.map((spec) => (
              <div key={spec.label} className="space-y-1.5 border-t border-[#E6E2D8] pt-5">
                <p className="text-xs text-[#736C62]">{spec.label}</p>
                <p className="font-display text-2xl font-medium text-[#171614]">{spec.value}</p>
                <p className="text-xs leading-relaxed text-[#5E584F]">{spec.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Material Comparison Table */}
      <section className="border-b border-[#E6E2D8] bg-[#F3F0E9] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E6D2B]">
              Ingeniería del Material
            </p>
            <h2 className="mt-2 text-balance font-display text-3xl font-medium text-[#171614] sm:text-4xl">
              Por qué elegimos Acero Quirúrgico 316L con baño PVD de Oro 18k.
            </h2>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-[#E6E2D8] bg-[#FAF9F6]">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#E6E2D8] text-xs text-[#736C62]">
                  <th className="px-6 py-4 font-medium">Característica</th>
                  <th className="px-6 py-4 font-semibold text-[#171614]">Accesorios LEJEN (316L + 18k)</th>
                  <th className="px-6 py-4 font-medium">Bisutería convencional</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE4] text-xs sm:text-sm">
                {MATERIAL_COMPARISON.map((row) => (
                  <tr key={row.criterion}>
                    <td className="px-6 py-4 font-medium text-[#171614]">{row.criterion}</td>
                    <td className="px-6 py-4 font-medium text-[#1F4E37]">{row.lejen}</td>
                    <td className="px-6 py-4 text-[#736C62]">{row.conventional}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Interactive Care & Guarantee FAQ */}
      <section className="bg-[#FAF9F6] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#8E6D2B]">
                Cuidados y Garantía
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#171614] sm:text-4xl">
                Preguntas frecuentes del taller
              </h2>
            </div>
            <Link
              href="/catalogo"
              className="link-underline inline-flex items-center gap-1.5 self-start whitespace-nowrap py-1 text-sm font-medium text-[#171614]"
            >
              <span>Ir al catálogo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 divide-y divide-[#E6E2D8] border-y border-[#E6E2D8]">
            {CARE_QUESTIONS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left text-sm font-medium text-[#171614] sm:text-base"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#736C62] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-[#57524A]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
