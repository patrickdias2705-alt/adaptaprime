import Image from "next/image";
import Link from "next/link";
import { StoreIcon } from "@/components/catalog/StoreIcon";
import { BrandLogo3D } from "@/components/ui/BrandLogo3D";
import { StructuredData } from "@/components/ui/StructuredData";
import { createPageMetadata } from "@/lib/metadata";
import { getWhatsAppUrl } from "@/lib/site-config";
import { informationPage } from "@/lib/structured-data";
import styles from "./about.module.css";

const description =
  "Somos uma distribuidora de produtos odontológicos. Fornecemos implantes, componentes protéticos e instrumentais de Endodontia para dentistas e clínicas em todo o Brasil.";

export const metadata = createPageMetadata("Sobre nós", description, "/sobre");

export default function AboutPage() {
  const schema = informationPage("AboutPage", "Sobre a Adapta Prime", description, "/sobre");
  return (
    <>
      {schema ? <StructuredData data={schema} /> : null}
      <section className={styles.intro} aria-labelledby="about-title">
        <div className={`store-wrap ${styles.layout}`}>
          <div className={styles.copy}>
            <h1 id="about-title">Sobre a Adapta Prime</h1>
            <p>{description}</p>
            <div className={styles.actions}>
              <Link className="store-order" href="/produtos">
                Ver catálogo <StoreIcon name="arrow" />
              </Link>
              <a className="store-contact" href={getWhatsAppUrl("Quero ajuda para escolher um produto.")}
                target="_blank" rel="noreferrer" data-whatsapp-cta="true"
                data-lead-source="Sobre nós" data-lead-stage="discovery"
                data-lead-interest="Orientação sobre o portfólio">
                <StoreIcon name="whatsapp" /> Falar com a equipe
              </a>
            </div>
          </div>
          <div className={styles.studio}>
            <BrandLogo3D className={styles.symbol} loading="eager" />
          </div>
        </div>
      </section>

      <section className={`store-wrap ${styles.service}`} aria-labelledby="service-title">
        <Image className={styles.photo} src="/banners/adapta-prime-mobile.webp"
          width={828} height={828} alt="Profissional examinando um componente odontológico" />
        <div>
          <h2 id="service-title">Como ajudamos na escolha</h2>
          <p>
            Dois componentes podem parecer iguais e ter conexões diferentes.
            Por isso, nossa equipe confere com você as especificações do produto antes do pedido.
          </p>
          <p>
            Para escolher um mini pilar, por exemplo, você pode nos enviar pelo WhatsApp
            a referência do implante e a altura que procura. Com esses dados, verificamos
            as opções disponíveis, os valores e o prazo de entrega para o seu CEP.
          </p>
          <Link className={styles.link} href="/produtos/mini-pilar-cm">
            Ver medidas do Mini Pilar CM <StoreIcon name="arrow" />
          </Link>
        </div>
      </section>
    </>
  );
}
