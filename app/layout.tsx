import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const cormorant = localFont({
  variable: "--f-ser",
  src: [
    { path: "./fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-500-italic.woff2", weight: "500", style: "italic" },
  ],
});
const inter = localFont({
  variable: "--f-san",
  src: [
    { path: "./fonts/inter-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/inter-latin-500-normal.woff2", weight: "500" },
  ],
});

export const metadata: Metadata = {
  title: { default: "Ella Candell | Tarot, espiritualidade e autoconhecimento", template: "%s | Ella Candell" },
  description: "Descubra o que o Tarot revela sobre sua jornada. Agende sua leitura com Ella Candell.",
};
export const viewport: Viewport = { themeColor: "#050303" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${inter.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
