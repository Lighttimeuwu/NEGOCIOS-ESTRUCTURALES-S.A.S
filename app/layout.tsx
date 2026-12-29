import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { CookieBanner } from "@/components/layout/cookie-banner";
import "./globals.css";

const head = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Negocios Estructurales S.A.S | Trabaja con nosotros",
  description: "Únete al equipo de gestión de cobranza de Negocios Estructurales S.A.S. Vacantes, capacitación y plan de carrera en Colombia.",
  openGraph: { title: "Negocios Estructurales S.A.S", description: "Vacantes en gestión de cobranza.", locale: "es_CO", type: "website", images: ["/logo.jpeg"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className={`${head.variable} ${body.variable}`}>
      <body>
        <SmoothScroll />
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
