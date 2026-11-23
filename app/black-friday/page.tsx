import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { createPageMetadata } from "@/lib/metadata";
import { getWhatsAppUrl } from "@/lib/site-config";
import styles from "./BlackFriday.module.css";

export const metadata = createPageMetadata(
  "Black Friday",
  "Black Friday Adapta Prime até 30/11: mini pilares, UCLAs, pilares para solda e enxerto Lumina com preço fechado e frete grátis.",
  "/black-friday",
);

// Prices come from the Adapta team's offer list; change them here and in the Google Ads ads together.
const offers = [
  {
    id: "mini-pilar",
    title: "15 Mini Pilares Retos",
    detail: "CM 11,5° ou HE, escolha as alturas.",
    price: "R$ 497,80",
    image: "/black-friday/mini-pilar.jpg",
    request: "quero a oferta Black Friday de 15 mini pilares retos por R$ 497,80",
  },
  {
    id: "ucla",
    title: "50 UCLAs",
    detail: "UCLAs calcináveis com parafuso, para mini pilar (MP) ou HE.",
    price: "R$ 445,00",
    image: "/black-friday/ucla.jpg",
    request: "quero a oferta Black Friday de 50 UCLAs por R$ 445",
  },
  {
    id: "pilar-solda",
    title: "50 Pilares para Solda",
    detail: "Pilares para solda com parafuso, para mini pilar (MP) ou HE.",
    price: "R$ 695,00",
    image: "/black-friday/pilar-solda.jpg",
    request: "quero a oferta Black Friday de 50 pilares para solda por R$ 695",
  },
  {
    id: "lumina",
    title: "5 Lumina Bone ou Coat",
    detail: "Enxerto ósseo bovino Lumina Bone ou membrana de colágeno Lumina Coat.",
    price: "R$ 519,90",
    image: "/black-friday/lumina.jpg",
    request: "quero a oferta Black Friday de 5 Lumina por R$ 519,90",
  },
];

export default function BlackFridayPage() {
  return (
    <>
      <PageHero
        eyebrow="Black Friday · só até 30/11"
        title={<>Black Friday<br />Adapta Prime</>}
        description="Preço fechado, frete grátis para todo o Brasil e atendimento direto pelo WhatsApp. Escolha a oferta e fale com a nossa equipe."
      />
      <section className={`section ${styles.section}`} aria-label="Ofertas da Black Friday">
        <div className={`shell ${styles.grid}`}>
          {offers.map((offer) => (
            <article key={offer.id} id={offer.id} className={styles.card}>
              {offer.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={offer.image} alt={`${offer.title} por ${offer.price} com frete grátis`} width="1080" height="1080" loading="lazy" decoding="async" />
              ) : (
                <div className={styles.placeholder} aria-hidden="true">
                  <span>Black Friday</span>
                  <strong>{offer.title}</strong>
                </div>
              )}
              <div className={styles.body}>
                <h2>{offer.title}</h2>
                <p>{offer.detail}</p>
                <p className={styles.price}>{offer.price}<small>Frete grátis</small></p>
                <ButtonLink
                  href={getWhatsAppUrl(offer.request)}
                  leadSource={`Black Friday > ${offer.title}`}
                  leadStage="product"
                  leadInterest={`Black Friday ${offer.title}`}
                >
                  Quero essa oferta
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
        <p className={`shell ${styles.note}`}>Ofertas válidas até 30/11 ou enquanto durar o estoque.</p>
      </section>
      <FinalCta />
    </>
  );
}
