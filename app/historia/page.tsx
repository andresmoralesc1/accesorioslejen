import type { Metadata } from "next";
import { StoryView } from "@/components/story-view";

export const metadata: Metadata = {
  title: "El Taller · Accesorios LEJEN | Acero 316L & Oro 18k en Cali",
  description:
    "Conoce la historia de Accesorios LEJEN en El Peñón, Santiago de Cali, nuestra garantía waterproof en acero quirúrgico 316L y guía de cuidado.",
};

export default function HistoriaPage() {
  return <StoryView />;
}
