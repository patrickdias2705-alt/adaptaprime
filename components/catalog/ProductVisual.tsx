import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { Product3DButton } from "./Product3DButton";

export function ProductVisual({ product, card = false }: { product: Product; card?: boolean }) {
  const photo = (
    <Image
      src={product.catalogImage}
      alt={card ? "" : product.name}
      width={1254}
      height={1254}
      priority={!card}
      unoptimized
    />
  );

  return (
    <div className={card ? "catalog-photo" : "product-detail__visual"} data-model={product.modelVariant}>
      {card ? (
        <Link href={`/produtos/${product.slug}`} className="catalog-card__visual" aria-label={`Conhecer ${product.name}`}>
          {photo}
        </Link>
      ) : photo}
      {product.imageNote && <small className="product-image-note">{product.imageNote}</small>}
      {product.model3d && (
        <Product3DButton name={product.name} src={product.model3d} variant={product.modelVariant} />
      )}
    </div>
  );
}
