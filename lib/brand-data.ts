import type { TenantMeta } from "@/components/tenant-layout";
import type { ProductItem } from "@/components/client-interactions";
import type { PendantLamp } from "@/components/ui/pendant-lamp-rail";

export type LejenProduct = ProductItem & {
  finish: "Oro 18k" | "Plata 316L" | "Mixto";
  material: string;
  dimensions: string;
  waterproof: boolean;
  featured?: boolean;
  tagNote?: string;
  isCutout?: boolean;
  pendantImage?: string;
  options: string[];
};

export const BRAND_META: TenantMeta = {
  title: "Accesorios LEJEN",
  description:
    "Joyería contemporánea waterproof en acero inoxidable 316L con baño de oro 18k. Earcuffs anatómicos sin perforación, collares para layering y anillos graduables hechos en Santiago de Cali.",
  avatarUrl: "/media/lejen/png/collares-elegance-card.png",
  whatsappPhone: "+573156324428",
  email: "hola@accesorioslejen.com",
  ciudad: "El Peñón, Santiago de Cali",
  subdomain: "accesorioslejen",
  customDomain: "accesorioslejen.local",
  briefAnswers: {
    creador: "Taller LEJEN",
    redes: {
      instagram: "@accesorioslejen",
    },
    metodosPago: ["Nequi", "Daviplata", "Bancolombia", "Contra entrega en Cali"],
  },
};

export const BRAND_PRODUCTS: LejenProduct[] = [
  {
    id: "lejen-collares-elegance",
    title: "Collar Medalla Hexágono Elegance",
    priceCents: 3800000,
    slug: "collar-medalla-hexagono-elegance",
    description:
      "Cadena fina con dije hexagonal pulido a espejo en baño de oro 18k. Caída limpia pensada como punto focal de tu layering diario.",
    category: "Collares & Layering",
    finish: "Oro 18k",
    material: "Acero quirúrgico 316L · Baño de oro 18k",
    dimensions: "45 cm · Extensor de 5 cm",
    waterproof: true,
    featured: true,
    isCutout: true,
    pendantImage: "/media/lejen/png/collares-elegance.png",
    tagNote: "Más pedido",
    options: ["Baño de Oro 18k", "Acero Plateado 316L", "Empaque regalo con tarjeta"],
    photos: [{ url: "/media/lejen/png/collares-elegance-card.png" }],
  },
  {
    id: "lejen-earcuffs-anatomicos",
    title: "Earcuff Anatómico Escultural",
    priceCents: 2800000,
    slug: "earcuff-anatomico-escultural",
    description:
      "Silueta curva a presión suave que abraza el cartílago sin perforación ni molestia. Ultraliviano y resistente al agua.",
    category: "Earcuffs sin Perforación",
    finish: "Oro 18k",
    material: "Acero 316L hipoalergénico · Oro 18k",
    dimensions: "Ajuste anatómico universal · 2.4 g",
    waterproof: true,
    featured: true,
    isCutout: true,
    pendantImage: "/media/lejen/png/earcuff-anatomico.png",
    tagNote: "Sin perforación",
    options: ["Baño de Oro 18k", "Acero Plateado 316L", "Dúo Mixto Oro & Plata"],
    photos: [{ url: "/media/lejen/png/earcuff-anatomico-card.png" }],
  },
  {
    id: "lejen-anillos-martillados",
    title: "Anillo Domo Textura Martillada",
    priceCents: 2200000,
    slug: "anillo-domo-textura-martillada",
    description:
      "Domo orgánico con facetas martilladas que capturan la luz natural. Apertura posterior graduable para adaptarse a cualquier dedo.",
    category: "Anillos Ajustables",
    finish: "Oro 18k",
    material: "Acero inoxidable 316L · Oro 18k",
    dimensions: "Talla graduable 5 a 9 · Domo 8 mm",
    waterproof: true,
    featured: true,
    isCutout: true,
    pendantImage: "/media/lejen/png/anillo-martillado.png",
    tagNote: "Talla graduable",
    options: ["Baño de Oro 18k", "Acero Plateado 316L", "Par combinado"],
    photos: [{ url: "/media/lejen/png/anillo-martillado-card.png" }],
  },
  {
    id: "lejen-aretes-gota",
    title: "Aretes Gota Líquida Escultural",
    priceCents: 3200000,
    slug: "aretes-gota-liquida-escultural",
    description:
      "Gota fluida de acabado espejo con interior hueco ultraliviano. Enmarca el perfil con volumen moderno sin peso en el lóbulo.",
    category: "Aretes & Brazaletes",
    finish: "Oro 18k",
    material: "Acero 316L hueco ultraliviano · Oro 18k",
    dimensions: "Alto 3.4 cm · Peso 3.6 g por pieza",
    waterproof: true,
    featured: true,
    isCutout: true,
    pendantImage: "/media/lejen/png/arete-gota.png",
    tagNote: "Ultralivianos",
    options: ["Baño de Oro 18k", "Acero Plateado 316L"],
    photos: [{ url: "/media/lejen/png/arete-gota-card.png" }],
  },
  {
    id: "lejen-brazalete-organico",
    title: "Brazalete Abierto Escultura Brushed",
    priceCents: 4400000,
    slug: "brazalete-abierto-escultura-brushed",
    description:
      "Cuff abierto de acabado cepillado satinado. Diseñado para resistir la humedad cálida de Cali, ducha y perfume sin perder tono.",
    category: "Aretes & Brazaletes",
    finish: "Oro 18k",
    material: "Acero 316L cepillado · Baño de oro 18k",
    dimensions: "Diámetro interno 5.8 cm · Ajustable",
    waterproof: true,
    featured: true,
    isCutout: true,
    pendantImage: "/media/lejen/png/brazalete-escultura.png",
    tagNote: "Edición de taller",
    options: ["Baño de Oro 18k", "Acero Plateado 316L"],
    photos: [{ url: "/media/lejen/png/brazalete-escultura-card.png" }],
  },
  {
    id: "lejen-set-layering-completo",
    title: "Curaduría Layering El Peñón (3 Piezas)",
    priceCents: 7800000,
    slug: "curaduria-layering-el-penon",
    description:
      "Set coordinado listo para llevar: Collar Elegance + Earcuff Anatómico + Anillo Martillado en estuche de lino del taller.",
    category: "Sets Regalo",
    finish: "Oro 18k",
    material: "Acero quirúrgico 316L · Baño de oro 18k",
    dimensions: "3 piezas coordinadas · Estuche incluido",
    waterproof: true,
    featured: true,
    isCutout: false,
    tagNote: "Ahorro de set",
    options: ["Set completo Oro 18k", "Set completo Plata 316L", "Con tarjeta dedicatoria"],
    photos: [{ url: "/media/lejen/atelier-editorial.jpg" }],
  },
];

export const HERO_PENDANT_ITEMS: PendantLamp[] = [
  {
    id: "lejen-earcuffs-anatomicos",
    name: "Earcuff Anatómico",
    tag: "$ 28.000",
    drop: 0.58,
    glow: "#EBC86E",
    description:
      "Silueta curva a presión suave sin perforación. Acero quirúrgico 316L hipoalergénico con baño de oro 18k.",
    details: ["Sin perforación", "2.4 g ultraliviano", "Waterproof 316L"],
    image: "/media/lejen/png/earcuff-anatomico.png",
    imageOn: "/media/lejen/png/earcuff-anatomico-lit.png",
  },
  {
    id: "lejen-aretes-gota",
    name: "Arete Gota Líquida",
    tag: "$ 32.000",
    drop: 0.84,
    glow: "#F2D37D",
    description:
      "Volumen escultural de acabado espejo en 3.6 gramos. Refleja la luz natural desde la mañana hasta la noche.",
    details: ["3.6 g por pieza", "Acabado espejo", "Baño oro 18k PVD"],
    image: "/media/lejen/png/arete-gota.png",
    imageOn: "/media/lejen/png/arete-gota-lit.png",
  },
  {
    id: "lejen-collares-elegance",
    name: "Medalla Elegance",
    tag: "$ 38.000",
    drop: 0.54,
    glow: "#F4D98A",
    description:
      "Dije hexagonal pulido sobre cadena fina de 45 cm. La pieza ancla para un layering equilibrado y sin enredos.",
    details: ["Cadena 45 + 5 cm", "Acero 316L", "Resistente al agua"],
    image: "/media/lejen/png/collares-elegance.png",
    imageOn: "/media/lejen/png/collares-elegance-lit.png",
  },
  {
    id: "lejen-anillos-martillados",
    name: "Anillo Martillado",
    tag: "$ 22.000",
    drop: 0.94,
    glow: "#E8C268",
    description:
      "Domo con facetas artesanales que multiplican el brillo. Apertura graduable para llevar en cualquier dedo.",
    details: ["Talla graduable 5–9", "Facetas martilladas", "No oxida"],
    image: "/media/lejen/png/anillo-martillado.png",
    imageOn: "/media/lejen/png/anillo-martillado-lit.png",
  },
  {
    id: "lejen-brazalete-organico",
    name: "Brazalete Escultura",
    tag: "$ 44.000",
    drop: 0.7,
    glow: "#EBC76E",
    description:
      "Cuff abierto en metal cepillado satinado. Pensado para el clima de Cali: resistente al sudor, agua y perfume.",
    details: ["Cepillado satinado", "Ajuste anatómico", "Garantía Waterproof"],
    image: "/media/lejen/png/brazalete-escultura.png",
    imageOn: "/media/lejen/png/brazalete-escultura-lit.png",
  },
];

export const LAYERING_STEPS = [
  {
    number: "01",
    label: "Base & Punto Focal",
    length: "45 cm",
    title: "Medalla Elegance junto a la clavícula",
    description:
      "Ancla el escote con un plano geométrico limpio que refleja la luz natural sobre camisas abiertas, tejidos ligeros o básicos de lino.",
    recommendedId: "lejen-collares-elegance",
    cutoutImage: "/media/lejen/png/collares-elegance-card.png",
  },
  {
    number: "02",
    label: "Perfil sin Perforación",
    length: "2.4 g · Presión suave",
    title: "Earcuff Anatómico en el cartílago medio",
    description:
      "Eleva el rostro en segundos sin necesidad de perforaciones. Su curva ergonómica se mantiene firme durante todo el día.",
    recommendedId: "lejen-earcuffs-anatomicos",
    cutoutImage: "/media/lejen/png/earcuff-anatomico-card.png",
  },
  {
    number: "03",
    label: "Volumen en Manos",
    length: "Talla 5 a 9",
    title: "Anillo Martillado y Brazalete Cepillado",
    description:
      "Cierra la composición combinando el contraste entre facetas martilladas y acabado satinado en el mismo tono de oro 18k.",
    recommendedId: "lejen-anillos-martillados",
    cutoutImage: "/media/lejen/png/anillo-martillado-card.png",
  },
];

export const CRAFTSMANSHIP_SPECS = [
  {
    label: "Base estructural",
    value: "Acero 316L",
    detail: "Grado quirúrgico biocompatible y libre de níquel irritante.",
  },
  {
    label: "Recubrimiento",
    value: "Baño Oro 18k",
    detail: "Sellado PVD al vacío que conserva su tono dorado cálido.",
  },
  {
    label: "Resistencia diaria",
    value: "100% Waterproof",
    detail: "Apto para ducha, brisa cálida de Cali, sudor y piscina.",
  },
  {
    label: "Entregas Cali",
    value: "Mismo día",
    detail: "Domicilio en El Peñón, Granada, Ciudad Jardín y envíos nacionales.",
  },
];

export const SHIPPING_ZONES = [
  {
    zone: "Santiago de Cali · Zona Oeste y Norte",
    neighborhoods: "El Peñón, Granada, San Antonio, Centenario, Juanambú",
    eta: "2 a 4 horas (mismo día)",
    fee: "$ 8.000 COP · Gratis desde $ 90.000",
  },
  {
    zone: "Santiago de Cali · Sur y Valle del Lili",
    neighborhoods: "Ciudad Jardín, Pance, Ingenio, Limonar, Capri",
    eta: "Mismo día hábil",
    fee: "$ 10.000 COP · Gratis desde $ 90.000",
  },
  {
    zone: "Envíos Nacionales Asegurados",
    neighborhoods: "Bogotá, Medellín, Barranquilla, Cartagena y todo el país",
    eta: "1 a 3 días hábiles",
    fee: "$ 14.000 COP · Gratis desde $ 130.000",
  },
];

export const FREE_SHIPPING_CALI_CENTS = 9000000; // $90.000 COP
