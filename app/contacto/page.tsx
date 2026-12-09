import type { Metadata } from "next";
import { ContactView } from "@/components/contact-view";

export const metadata: Metadata = {
  title: "Contacto & Asesoría · Accesorios LEJEN | Santiago de Cali",
  description:
    "Solicita asesoría de layering, empaques de regalo o pedidos personalizados con Accesorios LEJEN. Domicilios el mismo día en Cali y envíos a toda Colombia.",
};

export default function ContactoPage() {
  return <ContactView />;
}
