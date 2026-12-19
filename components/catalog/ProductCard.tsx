import Link from "next/link";
import { ProductVisual } from "./ProductVisual";
import { StoreIcon } from "./StoreIcon";
import type { Product } from "@/lib/products";
import { getWhatsAppUrl } from "@/lib/site-config";

type ProductCardProps = {
  product: Product;
  origin: string;
};

export function ProductCard({ product, origin }: ProductCardProps) {
  const whatsappHref = getWhatsAppUrl(`quero um orçamento de ${product.name}`);
  const external = whatsappHref.startsWith("http");

  return (
    <article className="catalog-card">
      <ProductVisual product={product} card />
      <div className="catalog-card__content">
        <div>
          <span className="product-family">{product.category}</span>
          <h3><Link href={`/produtos/${product.slug}`}>{product.name}</Link></h3>
          <p>{product.description}</p>
        </div>
        <div className="catalog-card__actions">
          <Link href={`/produtos/${product.slug}`} className="catalog-details">
            Ver detalhes <StoreIcon name="arrow" />
          </Link>
          <Link
            href={whatsappHref}
            className="catalog-card__whatsapp"
            aria-label={`Falar sobre este produto no WhatsApp — ${product.name}`}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            data-whatsapp-cta="true"
            data-lead-stage="product"
            data-lead-source={`${origin} > ${product.name}`}
            data-lead-interest={product.name}
          >
            <StoreIcon name="whatsapp" /> Cotar agora
          </Link>
        </div>
      </div>
    </article>
  );
}
