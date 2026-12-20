import type { Metadata } from "next";
import { CatalogView } from "@/components/catalog-view";
import { BRAND_META, BRAND_PRODUCTS } from "@/lib/brand-data";
import { loadLiveCatalog } from "@/lib/gato-catalog";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Catálogo · Accesorios LEJEN | Joyería Waterproof en Cali",
  description:
    "Explora nuestra colección de earcuffs sin perforación, collares superpuestos, anillos graduables y brazaletes en acero 316L con baño de oro 18k.",
};

export default async function CatalogoPage() {
  const { products } = await loadLiveCatalog({
    subdomain: "accesorioslejen",
    fallbackMeta: BRAND_META,
    fallbackProducts: BRAND_PRODUCTS,
    priceMultiplier: 100,
  });
  return <CatalogView products={products} />;
}
