import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { createPageMetadata } from "@/lib/metadata";
import { getWhatsAppUrl } from "@/lib/site-config";
import styles from "./BlackFriday.module.css";
import { Countdown } from "./Countdown";

export const metadata = createPageMetadata(
  "Black Friday",
  "Black Friday Adapta Prime até 30/11: mini pilares, UCLAs, pilares para solda e enxerto Lumina com preço fechado e frete grátis.",
  "/black-friday",
);

// Prices come from the Adapta team's offer list; change them here and in the Google Ads ads together.
// `off` compares the unit price with common per-unit prices listed on Mercado Livre on 23/11/2026
// (mini pilar reto CM R$ 58,50; pilar de solda kit 50 R$ 959 = R$ 19,18; Lumina Bone 0,5 g R$ 130,90).
// Rounded down on purpose; UCLA has no badge because marketplace kits are cheaper per unit.
const offers = [
  {
    id: "mini-pilar",
    title: "Mini Pilar Reto",
    detail: "CM 11,5° ou HE, escolha as alturas.",
    unit: "R$ 33,19",
    lot: "Lote de 15 unidades por R$ 497,80",
    off: "-40%",
    badge: "Último lote",
    image: "/black-friday/mini-pilar.jpg",
    request: "quero a oferta Black Friday de 15 mini pilares retos por R$ 497,80",
  },
  {
    id: "ucla",
    title: "UCLA Calcinável",
    detail: "Com parafuso, para mini pilar (MP) ou HE.",
    unit: "R$ 8,90",
    lot: "Mínimo de 50 unidades (R$ 445,00)",
    badge: "Estoque limitado",
    image: "/black-friday/ucla.jpg",
    request: "quero a oferta Black Friday de 50 UCLAs por R$ 445",
  },
  {
    id: "pilar-solda",
    title: "Pilar para Solda",
    detail: "Com parafuso, para mini pilar (MP) ou HE.",
    unit: "R$ 13,90",
    lot: "Mínimo de 50 unidades (R$ 695,00)",
    off: "-25%",
    badge: "Estoque limitado",
    image: "/black-friday/pilar-solda.jpg",
    request: "quero a oferta Black Friday de 50 pilares para solda por R$ 695",
  },
  {
    id: "lumina",
    title: "Lumina Bone ou Coat",
    detail: "Enxerto ósseo bovino ou membrana de colágeno.",
    unit: "R$ 103,98",
    lot: "Mínimo de 5 unidades (R$ 519,90)",
    off: "até -20%",
    badge: "Estoque limitado",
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
        <div className={`shell ${styles.sticky}`}>
          <Countdown />
        </div>
        <div className={`shell ${styles.grid}`}>
          {offers.map((offer) => (
            <article key={offer.id} id={offer.id} className={styles.card}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={offer.image} alt={`${offer.title} por ${offer.unit} a unidade, frete grátis`} width="1080" height="1080" loading="lazy" decoding="async" />
              <div className={styles.body}>
                <span className={offer.badge === "Último lote" ? `${styles.badge} ${styles.badgeHot}` : styles.badge}>{offer.badge}</span>
                <h2>{offer.title}</h2>
                <p>{offer.detail}</p>
                <p className={styles.price}>
                  {offer.unit}
                  <small>a unidade</small>
                  {offer.off ? <em className={styles.off}>{offer.off}</em> : null}
                </p>
                <p className={styles.lot}>{offer.lot} · Frete grátis</p>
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
        <p className={`shell ${styles.note}`}>
          Ofertas válidas até 30/11 ou enquanto durar o estoque. Descontos comparam o preço por unidade com preços
          de produtos equivalentes anunciados em lojas online em 23/11/2026.
        </p>
      </section>
      <FinalCta />
    </>
  );
}
