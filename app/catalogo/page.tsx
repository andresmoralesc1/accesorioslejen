import type { Metadata } from "next";
import { CatalogView } from "@/components/catalog-view";

export const metadata: Metadata = {
  title: "Catálogo · Accesorios LEJEN | Joyería Waterproof en Cali",
  description:
    "Explora nuestra colección de earcuffs sin perforación, collares superpuestos, anillos graduables y brazaletes en acero 316L con baño de oro 18k.",
};

export default function CatalogoPage() {
  return <CatalogView />;
}
