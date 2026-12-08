import { AccesoriosLejenBespokeHome } from "@/components/brand-home";
import { BRAND_META, BRAND_PRODUCTS } from "@/lib/brand-data";

export default function HomePage() {
  return <AccesoriosLejenBespokeHome meta={BRAND_META} products={BRAND_PRODUCTS} />;
}
