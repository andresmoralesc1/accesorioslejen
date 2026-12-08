import type { TenantMeta } from "@/components/tenant-layout";
import type { ProductItem } from "@/components/client-interactions";

export const BRAND_META: TenantMeta = {
  "title": "Accesorios LEJEN",
  "description": "Earcuffs anatómicos a presión sin perforación y collares superpuestos",
  "avatarUrl": "/media/vendors/lejen/avatar.webp",
  "whatsappPhone": "+573156324428",
  "email": "accesorioslejen@gatocolectivo.com",
  "ciudad": "El Peñón, Cali",
  "subdomain": "accesorioslejen",
  "customDomain": "accesorioslejen.local",
  "briefAnswers": {
    "instagram": "@accesorioslejen"
  }
};

export const BRAND_PRODUCTS: ProductItem[] = [
  {
    "id": "accesorioslejen-1",
    "title": "Set Dúo de Collares Superpuestos Elegance (Acero 316L)",
    "priceCents": 3800000,
    "slug": "set-duo-de-collares-superpuestos-elegance-acero-316l",
    "description": "Set Dúo de Collares Superpuestos Elegance (Acero 316L) — $38.000 COP",
    "category": "Earcuffs Sin Perforación & Layering",
    "photos": [
      {
        "url": "/media/vendors/lejen/anillos-ajustables.webp"
      }
    ]
  },
  {
    "id": "accesorioslejen-2",
    "title": "Trío de Aretes & Earcuffs Anatómicos sin Perforación",
    "priceCents": 2800000,
    "slug": "trio-de-aretes-earcuffs-anatomicos-sin-perforacion",
    "description": "Trío de Aretes & Earcuffs Anatómicos sin Perforación — $28.000 COP",
    "category": "Earcuffs Sin Perforación & Layering",
    "photos": [
      {
        "url": "/media/vendors/lejen/aretes-earcuffs.webp"
      }
    ]
  },
  {
    "id": "accesorioslejen-3",
    "title": "Anillos Ajustables con Textura Orgánica Martillada",
    "priceCents": 2200000,
    "slug": "anillos-ajustables-con-textura-organica-martillada",
    "description": "Anillos Ajustables con Textura Orgánica Martillada — $22.000 COP",
    "category": "Earcuffs Sin Perforación & Layering",
    "photos": [
      {
        "url": "/media/vendors/lejen/set-collares-elegance.webp"
      }
    ]
  }
];
