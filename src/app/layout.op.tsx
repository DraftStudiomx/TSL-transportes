// Layout de la versión one-page temporal: copia del layout del sitio completo (next/font no permite reexportarlo).
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import { ContentProvider } from "@/components/ContentProvider";
import { getContent } from "@/lib/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCta from "@/components/MobileCta";
import "./globals.css";
import "./pages.css";
import "./people.css";
import "./legal.css";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TSL México | Transporte terrestre nacional e internacional",
    template: "%s | TSL México",
  },
  description:
    "Transportes y Soluciones Logísticas: 15 años moviendo carga en los 32 estados de México, con cruces a Laredo TX, certificación C-TPAT y seguimiento real 24/7.",
  metadataBase: new URL("https://tslmexico.com"),
  authors: [{ name: "Draft Studio", url: "https://draftstudio.mx" }],
  creator: "Draft Studio",
  publisher: "TSL México",
  openGraph: {
    title: "TSL México — Tu carga, nuestra responsabilidad.",
    description: "Transporte terrestre nacional e internacional con cobertura en los 32 estados.",
    images: ["/img/og.jpg"],
    locale: "es_MX",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#01203f",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Contenido de Sanity (se lee una vez al construir el sitio)
  const content = await getContent();

  return (
    <html lang="es-MX" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Marca que JS está activo para ocultar los elementos que entran animados (evita parpadeo) */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <ContentProvider content={content}>
          <SmoothScroll />
          <Header />
          <main>{children}</main>
          <Footer />
          <MobileCta />
        </ContentProvider>
      </body>
    </html>
  );
}
