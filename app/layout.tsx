import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import ParticlesBackground from "@/components/ParticlesBackground";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
});
const text = Instrument_Sans({ subsets: ["latin"], variable: "--font-text" });

const title = "Nexus Tecnologia | IA e dados para a receita da sua empresa";
const description =
  "Agentes de IA no WhatsApp, automação, BI, organização e segurança de dados para empresas que querem vender mais com menos trabalho manual.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Nexus Tecnologia" }],
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: SITE_URL },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "Nexus Tecnologia",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nexus: IA e dados trabalhando pela receita da sua empresa",
      },
    ],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
  verification: {
    google: "jRA5L1U06mGwthlGIA85FvWKPRaC-IxOErLT5FXR5x0",
  },
};

export const viewport: Viewport = { themeColor: "#080c14" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${text.variable}`}>
      <body>
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <ParticlesBackground />
        <div className="page">{children}</div>
      </body>
    </html>
  );
}
