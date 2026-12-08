'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Shield,
  Layers,
  Droplets,
  Heart,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn, formatCOP } from '@/lib/utils';
import {
  TenantShell,
  whatsappLinkFor,
  type TenantMeta,
} from './tenant-layout';
import { type ProductItem } from './client-interactions';

interface AccesoriosLejenBespokeHomeProps {
  meta: TenantMeta;
  products?: ProductItem[];
}

const LAYERING_STEPS = [
  {
    step: '01. La Base Choker',
    title: 'Cadena Serpiente o Eslabón Grueso (38 - 40 cm)',
    desc: 'Se asienta pegada a la clavícula y define la estructura visual del escote.',
  },
  {
    step: '02. El Punto Focal',
    title: 'Cadena Fina con Dije Geométrico (45 cm)',
    desc: 'Aporta movimiento y un brillo sutil con baño de oro 18k.',
  },
  {
    step: '03. La Longitud',
    title: 'Colgante Estilizado o Medalla (50 - 55 cm)',
    desc: 'Alarga el cuello y crea el efecto cascada perfecto para camisas abiertas o vestidos.',
  },
];

export function AccesoriosLejenBespokeHome({ meta, products = [] }: AccesoriosLejenBespokeHomeProps) {
  const [selectedStep, setSelectedStep] = useState(0);
  const basePath = meta.customDomain ? '' : `/${meta.subdomain}`;

  const ctaWaUrl = whatsappLinkFor(meta, {
    customMessage: '¡Hola LEJEN! Vi tu vitrina de joyería en acero y oro en El Gato Colectivo. Quisiera asesoría para armar un set de collares.',
  });

  return (
    <TenantShell meta={meta} currentPath={basePath || '/'}>
      {/* 1. EDITORIAL NOIR HERO */}
      <section className="relative overflow-hidden bg-white text-stone-900 pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-stone-200">
        <div className="container max-w-5xl px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-100 border border-stone-300 text-stone-900 text-xs font-mono uppercase tracking-widest mb-6">
            <Sparkles className="h-3.5 w-3.5 text-stone-700" />
            <span>Santiago de Cali · Acero Inoxidable 316L & Baño de Oro 18k</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-stone-950 max-w-3xl mx-auto leading-tight">
            Elegancia diaria que{' '}
            <span className="italic font-normal underline decoration-stone-300 underline-offset-8">
              nunca pierde su brillo.
            </span>
          </h1>

          <p className="mt-6 text-sm sm:text-base text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Diseñamos joyería contemporánea resistente al agua, al sudor y al perfume. Piezas livianas y versátiles pensadas para acompañarte desde una reunión matutina hasta una cena en Granada.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              className="bg-stone-950 hover:bg-stone-800 text-white rounded-full min-h-[46px] px-7 text-xs font-bold gap-2 shadow-sm"
            >
              <a href={ctaWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                <span>Asesoría de estilo en WhatsApp</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-stone-300 text-stone-800 hover:bg-stone-50 rounded-full min-h-[46px] px-6 text-xs font-semibold"
            >
              <Link href="#layering">El arte del layering</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. THE ART OF LAYERING */}
      <section id="layering" className="py-16 sm:py-24 bg-stone-50/70 border-b border-stone-200/80">
        <div className="container max-w-5xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono tracking-widest uppercase text-stone-500 font-semibold block mb-2">
              Guía de Estilo LEJEN
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-stone-950">
              Cómo Armar tu Stacking Perfecto
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed">
              Combinar collares de diferentes grosores y largos crea un escote sofisticado y estilizado. Sigue la regla de tres:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {LAYERING_STEPS.map((step, idx) => {
              const isSelected = selectedStep === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedStep(idx)}
                  className={cn(
                    'cursor-pointer rounded-3xl p-6 sm:p-7 border bg-white transition-all flex flex-col justify-between',
                    isSelected
                      ? 'border-stone-950 shadow-md ring-2 ring-stone-950/10'
                      : 'border-stone-200 hover:border-stone-400'
                  )}
                >
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-stone-500 font-bold block mb-2">
                      {step.step}
                    </span>
                    <h3 className="font-display text-lg font-bold text-stone-950 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed mb-4">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SHOWCASE */}
      <section id="catalogo" className="py-16 sm:py-24 bg-white border-b border-stone-200/80">
        <div className="container max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-mono tracking-widest uppercase text-stone-500 font-semibold block mb-1">
                Colección Vigente
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-stone-950">
                Earcuffs, Anillos & Collares
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Earcuffs a presión que no requieren perforación y anillos graduables a cualquier dedo.
              </p>
            </div>
            <Link
              href={`${basePath}/catalogo`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-900 hover:text-stone-600 transition-colors"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 6).map((prod) => {
              const photo = prod.photos?.[0]?.url || meta.avatarUrl || '/media/vendors/lejen/set-collares-elegance.webp';
              const prodWaUrl = whatsappLinkFor(meta, {
                customMessage: `¡Hola LEJEN! Me interesa comprar "${prod.title}".`,
              });

              return (
                <div
                  key={prod.id}
                  className="rounded-3xl border border-stone-200/90 bg-white overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-square overflow-hidden bg-stone-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo}
                      alt={prod.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-stone-900/90 backdrop-blur-md text-white text-[11px] font-mono px-2.5 py-1 rounded-full">
                      Waterproof 316L
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-1.5">
                        <h3 className="font-display font-bold text-base text-stone-950">
                          {prod.title}
                        </h3>
                        <span className="font-mono font-bold text-sm text-stone-900 shrink-0">
                          {formatCOP(prod.priceCents)}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                        {prod.description || 'Acero inoxidable hipoalergénico bañado en oro resistente al agua.'}
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-stone-100">
                      <Button
                        asChild
                        size="sm"
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold min-h-[40px] gap-1.5"
                      >
                        <a href={prodWaUrl || '#'} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Pedir por WhatsApp</span>
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WATERPROOF GUARANTEE */}
      <section className="py-16 sm:py-20 bg-stone-950 text-stone-100">
        <div className="container max-w-4xl px-4 sm:px-6 text-center">
          <div className="h-12 w-12 rounded-2xl bg-stone-800 text-stone-200 flex items-center justify-center mx-auto mb-4">
            <Droplets className="h-6 w-6 text-emerald-400" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Garantía Waterproof: Sin manchas verdes ni oxidación
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-stone-300 max-w-xl mx-auto leading-relaxed">
            Nuestras piezas no son bisutería de fantasía. El acero 316L es biocompatible, no causa alergias y soporta la humedad de Cali, piscina y duchas sin perder su color dorado brillante.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-full min-h-[44px] px-6 text-xs font-bold gap-2"
            >
              <a
                href={
                  whatsappLinkFor(meta, {
                    customMessage: '¡Hola LEJEN! Quisiera armar un set de collares y earcuffs para un regalo.',
                  }) || '#'
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Pedir asesoría personalizada</span>
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-stone-700 bg-stone-900 text-stone-200 hover:bg-stone-800 rounded-full min-h-[44px] px-6 text-xs"
            >
              <Link href={`${basePath}/contacto`}>Canales de contacto</Link>
            </Button>
          </div>
        </div>
      </section>
    </TenantShell>
  );
}
