import { Storefront } from "@/components/catalog/Storefront";
import { offers } from "@/lib/offers";
import { StructuredData } from "@/components/ui/StructuredData";
import { categories } from "@/lib/categories";
import { createPageMetadata } from "@/lib/metadata";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

export const metadata = {
  ...createPageMetadata(
    "Distribuidora de Produtos Odontológicos",
    "Veja os preços de mini pilares, UCLAs, pilares para solda e Lumina por lote. Frete grátis nas ofertas e atendimento técnico pelo WhatsApp.",
    "/",
  ),
  title: { absolute: "Distribuidora de Produtos Odontológicos | Adapta Prime" },
};

export default function Home() {
  const structuredData = siteConfig.siteUrl
    ? [
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": `${siteConfig.siteUrl}/#organization`,
          name: siteConfig.name,
          alternateName: siteConfig.alternateName,
          url: siteConfig.siteUrl,
          logo: {
            "@type": "ImageObject",
            url: absoluteUrl("/brand/adapta-prime-symbol-mobile.png"),
            contentUrl: absoluteUrl("/brand/adapta-prime-symbol-mobile.png"),
            width: 500,
            height: 500,
            caption: siteConfig.name,
          },
          description: siteConfig.description,
          areaServed: {
            "@type": "Country",
            name: "Brasil",
          },
          knowsAbout: categories.map((category) => category.name),
          ...(siteConfig.email ? { email: siteConfig.email } : {}),
          ...(siteConfig.whatsapp ? { telephone: siteConfig.whatsapp } : {}),
          contactPoint: {
            "@type": "ContactPoint",
            telephone: `+${siteConfig.whatsapp}`,
            contactType: "customer service",
            availableLanguage: "Portuguese",
            areaServed: "BR",
          },
          ...(siteConfig.instagram ? { sameAs: [siteConfig.instagram] } : {}),
        },
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${siteConfig.siteUrl}/#website`,
          url: siteConfig.siteUrl,
          name: siteConfig.name,
          alternateName: siteConfig.alternateName,
          inLanguage: "pt-BR",
          publisher: { "@id": `${siteConfig.siteUrl}/#organization` },
        },
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Ofertas em destaque",
          itemListElement: offers.map((offer, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: offer.name,
            url: absoluteUrl(`/#${offer.id}`),
          })),
        },
      ]
    : null;

  return (
    <>
      {structuredData ? <StructuredData data={structuredData} /> : null}
      <Storefront />
    </>
  );
}
