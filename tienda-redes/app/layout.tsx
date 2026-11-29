// app/layout.tsx
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Providers } from "./providers"; // 👈 Asegúrate de que esta línea exista
import { Suspense } from "react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Tienda de Redes | Equipos Premium",
  description: "Conectividad de alto nivel",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-[#f5f2eb] text-[#1a1a1a] antialiased`}>
        
        {/* 👇 EL PROVIDERS DEBE ENVOLVER TODO ESTO */}
         <Providers>
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>
          {children}
          <Footer />
        </Providers>
        
      </body>
    </html>
  );
}