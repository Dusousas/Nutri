import type { Metadata } from "next";
import { Roboto, Charm, Open_Sans } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";

// Fonte para textos principais (leitura)
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

// Fonte para UI (botões, labels, navegação)
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

// Fonte elegante para títulos e destaques
const charm = Charm({
  variable: "--font-charm",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Juliana Facheti | Nutricionista",
  description:
    "Nutrição consciente, sem dietas restritivas, com leveza e resultados sustentáveis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${openSans.variable} ${roboto.variable} ${charm.variable} antialiased`}
      >
        {children}
        <Footer/> 
      </body>
    </html>
  );
}
