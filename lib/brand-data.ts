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
  options: string[];
};

export const BRAND_META: TenantMeta = {
  title: "Accesorios LEJEN",
  description:
    "Joyería contemporánea waterproof en acero inoxidable 316L con baño de oro 18k. Earcuffs anatómicos sin perforación, collares para layering y anillos graduables hechos en Santiago de Cali.",
  avatarUrl: "/media/lejen/collares-elegance.jpg",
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
    title: "Set Dúo Collares Superpuestos Elegance",
    priceCents: 3800000,
    slug: "set-duo-collares-superpuestos-elegance",
    description:
      "Cadena serpiente plana de 40 cm combinada con dije hexagonal satinado de 48 cm. Diseñado para crear caída en cascada sin enredos.",
    category: "Collares & Layering",
    finish: "Oro 18k",
    material: "Acero quirúrgico 316L · Baño de oro 18k",
    dimensions: "40 cm + 48 cm · Extensor de 5 cm",
    waterproof: true,
    featured: true,
    tagNote: "Más pedido",
    options: ["Baño de Oro 18k", "Acero Plateado 316L", "Empaque regalo con tarjeta"],
    photos: [{ url: "/media/lejen/collares-elegance.jpg" }],
  },
  {
    id: "lejen-earcuffs-anatomicos",
    title: "Trío de Earcuffs Anatómicos sin Perforación",
    priceCents: 2800000,
    slug: "trio-earcuffs-anatomicos-sin-perforacion",
    description:
      "Tres siluetas esculturales a presión suave que se adaptan al cartílago sin lastimar ni requerir perforación.",
    category: "Earcuffs sin Perforación",
    finish: "Oro 18k",
    material: "Acero 316L hipoalergénico · Oro 18k",
    dimensions: "Ajuste anatómico universal · 2.4 g c/u",
    waterproof: true,
    featured: true,
    tagNote: "Sin perforación",
    options: ["Baño de Oro 18k", "Acero Plateado 316L", "Dúo Mixto Oro & Plata"],
    photos: [{ url: "/media/lejen/earcuffs-anatomicos.jpg" }],
  },
  {
    id: "lejen-anillos-martillados",
    title: "Dúo de Anillos Ajustables Textura Martillada",
    priceCents: 2200000,
    slug: "duo-anillos-ajustables-textura-martillada",
    description:
      "Aros orgánicos con facetas martilladas a mano que reflejan la luz cálida. Apertura posterior graduable a cualquier talla.",
    category: "Anillos Ajustables",
    finish: "Oro 18k",
    material: "Acero inoxidable 316L · Oro 18k",
    dimensions: "Talla graduable 5 a 9 · Banda 4 mm",
    waterproof: true,
    featured: true,
    tagNote: "Talla graduable",
    options: ["Baño de Oro 18k", "Acero Plateado 316L", "Par combinado"],
    photos: [{ url: "/media/lejen/anillos-martillados.jpg" }],
  },
  {
    id: "lejen-aretes-gota",
    title: "Aretes Gota Líquida Escultural",
    priceCents: 3200000,
    slug: "aretes-gota-liquida-escultural",
    description:
      "Gota alargada de acabado espejo ultraliviana. Enmarca el rostro con presencia arquitectónica sin peso en el lóbulo.",
    category: "Aretes & Brazaletes",
    finish: "Oro 18k",
    material: "Acero 316L hueco ultraliviano · Oro 18k",
    dimensions: "Alto 3.6 cm · Peso 3.8 g por pieza",
    waterproof: true,
    featured: true,
    tagNote: "Ultralivianos",
    options: ["Baño de Oro 18k", "Acero Plateado 316L"],
    photos: [{ url: "/media/lejen/aretes-gota-liquida.jpg" }],
  },
  {
    id: "lejen-brazalete-organico",
    title: "Brazalete Abierto Escultura Brushed",
    priceCents: 4400000,
    slug: "brazalete-abierto-escultura-brushed",
    description:
      "Brazalete rígido abierto de relieve orgánico cepillado. Resiste el clima cálido de Cali, agua y perfume sin oxidarse.",
    category: "Aretes & Brazaletes",
    finish: "Oro 18k",
    material: "Acero 316L cepillado · Baño de oro 18k",
    dimensions: "Diámetro interno 5.8 cm · Ajustable",
    waterproof: true,
    featured: true,
    tagNote: "Edición de taller",
    options: ["Baño de Oro 18k", "Acero Plateado 316L"],
    photos: [{ url: "/media/lejen/brazalete-organico.jpg" }],
  },
  {
    id: "lejen-set-layering-completo",
    title: "Colección Completa Layering El Peñón (3 Piezas)",
    priceCents: 7800000,
    slug: "coleccion-completa-layering-el-penon",
    description:
      "Curaduría lista para usar: Set Collares Elegance + Trío de Earcuffs Anatómicos + Anillo Martillado en caja de lino del taller.",
    category: "Sets Regalo",
    finish: "Oro 18k",
    material: "Acero quirúrgico 316L · Baño de oro 18k",
    dimensions: "3 piezas coordinadas · Estuche de tela incluido",
    waterproof: true,
    featured: true,
    tagNote: "Ahorro de set",
    options: ["Set completo Oro 18k", "Set completo Plata 316L", "Con tarjeta dedicatoria"],
    photos: [{ url: "/media/lejen/atelier-editorial.jpg" }],
  },
];

export const HERO_PENDANT_ITEMS: PendantLamp[] = [
  {
    id: "lejen-earcuffs-anatomicos",
    name: "Earcuffs Anatómicos",
    tag: "$ 28.000 COP",
    drop: 0.62,
    glow: "#E8C97B",
    description:
      "Trío escultural a presión suave que se ajusta sin perforación. Acero 316L hipoalergénico con baño de oro 18k.",
    details: ["Sin perforación", "Acero 316L Waterproof", "Baño de oro 18k"],
    image: "/media/lejen/earcuffs-anatomicos.jpg",
    imageOn: "/media/lejen/earcuffs-anatomicos.jpg",
  },
  {
    id: "lejen-aretes-gota",
    name: "Aretes Gota Líquida",
    tag: "$ 32.000 COP",
    drop: 0.88,
    glow: "#F0D188",
    description:
      "Acabado espejo ultraliviano de 3.8 gramos. Iluminan el perfil desde la mañana hasta una cena en Granada.",
    details: ["3.8 g ultralivianos", "Acabado espejo", "Resistentes al agua"],
    image: "/media/lejen/aretes-gota-liquida.jpg",
    imageOn: "/media/lejen/aretes-gota-liquida.jpg",
  },
  {
    id: "lejen-collares-elegance",
    name: "Collares Elegance",
    tag: "$ 38.000 COP",
    drop: 0.56,
    glow: "#F3D992",
    description:
      "Dúo de cadena serpiente y dije hexagonal satinado. La base perfecta para un layering limpio y sin enredos.",
    details: ["40 cm + 48 cm", "Extensor de 5 cm", "Oro 18k sobre 316L"],
    image: "/media/lejen/collares-elegance.jpg",
    imageOn: "/media/lejen/collares-elegance.jpg",
  },
  {
    id: "lejen-anillos-martillados",
    name: "Anillos Martillados",
    tag: "$ 22.000 COP",
    drop: 0.96,
    glow: "#E5C16E",
    description:
      "Facetas orgánicas que capturan la luz natural. Apertura graduable que se adapta a cualquier dedo.",
    details: ["Talla graduable 5–9", "Textura orgánica", "No mancha la piel"],
    image: "/media/lejen/anillos-martillados.jpg",
    imageOn: "/media/lejen/anillos-martillados.jpg",
  },
  {
    id: "lejen-brazalete-organico",
    name: "Brazalete Escultura",
    tag: "$ 44.000 COP",
    drop: 0.72,
    glow: "#E9C774",
    description:
      "Cuff abierto de metal cepillado a mano. Diseño atemporal resistente a la humedad del Valle del Cauca.",
    details: ["Acabado cepillado", "Ajuste anatómico", "Garantía Waterproof"],
    image: "/media/lejen/brazalete-organico.jpg",
    imageOn: "/media/lejen/brazalete-organico.jpg",
  },
];

export const LAYERING_STEPS = [
  {
    number: "01",
    label: "Base Choker",
    length: "38 – 40 cm",
    title: "Cadena serpiente junto a la clavícula",
    description:
      "Define la línea superior del escote con un plano luminoso de eslabón liso que refleja la luz de manera continua.",
    recommendedId: "lejen-collares-elegance",
  },
  {
    number: "02",
    label: "Punto Focal",
    length: "45 – 48 cm",
    title: "Medalla geométrica o dije satinado",
    description:
      "Crea aire entre capas y añade un centro visual equilibrado que acompaña camisas abiertas, escotes en V o básicos de lino.",
    recommendedId: "lejen-earcuffs-anatomicos",
  },
  {
    number: "03",
    label: "Balance de Perfil",
    length: "Sin perforación",
    title: "Earcuffs anatómicos y anillos orgánicos",
    description:
      "Cierra la composición llevando el mismo tono de oro 18k a las orejas y manos sin sobrecargar el conjunto.",
    recommendedId: "lejen-anillos-martillados",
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
