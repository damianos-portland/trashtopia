import type { Metadata } from "next";
import { Anton, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const mono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-mono-sg", display: "swap" });

export const metadata: Metadata = {
  title: "TRASHTOPIA STUDIO — Multidisciplinary practice, Athens",
  description: "Trashtopia Studio: a multidisciplinary practice based in Athens working at the edges of architecture, art and research — following the dirt.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${grotesk.variable} ${mono.variable}`}>
      <body className="grain">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
