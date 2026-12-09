import type { Metadata, Viewport } from "next";
import { Alfa_Slab_One, Nunito_Sans } from "next/font/google";
import "./globals.css";
import { SITE, SITE_URL, INSTAGRAM_URL } from "@/lib/site";
import { MotionProvider } from "@/components/site/motion-provider";

const nunito = Nunito_Sans({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });
const alfa = Alfa_Slab_One({ subsets: ["latin"], weight: "400", variable: "--font-alfa", display: "swap" });

const TITULO = "André Animações | Brinquedos infláveis, recreação e show de mágica";
const DESCRICAO =
  "Locação de brinquedos infláveis, recreação infantil e show de mágica para a sua festa. Peça seu orçamento pelo WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE.nome,
    title: TITULO,
    description: DESCRICAO,
    url: "/",
    images: [
      {
        url: "/fotos/hero/hero-desktop-horizontal.jpg",
        width: 1672,
        height: 941,
        alt: "André, mágico e animador de festas, de cartola e terno preto",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: DESCRICAO,
    images: ["/fotos/hero/hero-desktop-horizontal.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0E1A3A",
};

/** Só dados confirmados: nome, telefone e Instagram. Endereço entra quando o André confirmar. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.nome,
  description: DESCRICAO,
  url: SITE_URL,
  image: `${SITE_URL}/fotos/hero/hero-desktop-horizontal.jpg`,
  telephone: `+${SITE.whatsappNumero}`,
  sameAs: [INSTAGRAM_URL],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${nunito.variable} ${alfa.variable}`}>
      <body className="min-h-dvh antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
