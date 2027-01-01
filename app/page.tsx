import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Nichos from "@/components/Nichos";
import Produtos from "@/components/Produtos";
import WhiteLabel from "@/components/WhiteLabel";
import { LINKEDIN_URL, SITE_URL } from "@/lib/site";

const produtos = [
  "Revenue AI",
  "Agente de IA no WhatsApp",
  "BI & Dados",
  "Dados sob Controle",
  "Dados Seguros",
  "Automação n8n + IA",
  "Auditoria de Dados & IA",
  "Sites e apps sob medida",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Nexus Tecnologia",
  description:
    "Produtos de tecnologia e IA para empresas que querem vender mais e operar com menos trabalho manual, com os dados organizados e protegidos.",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.png`,
  email: "nexustecnologia@proton.me",
  telephone: "+5547997537883",
  sameAs: [LINKEDIN_URL],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Joinville",
    addressRegion: "SC",
    addressCountry: "BR",
  },
  areaServed: { "@type": "Country", name: "Brasil" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Produtos",
    itemListElement: produtos.map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Produtos />
        <Nichos />
        <WhiteLabel />
      </main>
      <Footer />
    </>
  );
}
