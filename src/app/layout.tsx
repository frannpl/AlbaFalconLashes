import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Alba Falcón Beauty Lashes | Pestañas y Cejas en El Viso del Alcor",
  description: "Especialista en extensiones y lifting de pestañas, laminado de cejas y tratamientos de belleza en El Viso del Alcor. Realza tu mirada con Alba Falcón.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${cormorantGaramond.variable} ${montserrat.variable} font-sans text-af-black bg-af-white antialiased min-h-screen flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
