import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";

export const metadata: Metadata = {
  title: "Accesorios LEJEN · Joyería Waterproof en Acero 316L y Oro 18k | Cali",
  description:
    "Earcuffs anatómicos sin perforación, collares para layering y anillos graduables en acero quirúrgico 316L con baño de oro 18k. Taller en El Peñón, Santiago de Cali.",
  openGraph: {
    title: "Accesorios LEJEN · Joyería Contemporánea Waterproof en Cali",
    description:
      "Piezas en acero inoxidable 316L y baño de oro 18k resistentes al agua. Entregas el mismo día en Santiago de Cali y envíos a toda Colombia.",
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=IBM+Plex+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
