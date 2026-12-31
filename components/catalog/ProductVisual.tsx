import type { Product } from "@/lib/products";
import { Product3DButton } from "./Product3DButton";
import { ProductGallery } from "./ProductGallery";

export function ProductVisual({ product, card = false, href }: { product: Product; card?: boolean; href?: string }) {
  const gallery = <ProductGallery name={product.name} src={product.catalogImage}
    mode={card ? "card" : "detail"} href={card ? href ?? `/produtos/${product.slug}` : undefined} />;

  return (
    <div className={card ? "catalog-photo" : "product-detail__visual"} data-model={product.modelVariant}>
      {card ? <div className="catalog-card__visual">{gallery}</div> : gallery}
      <small className="product-image-note">{product.imageNote ?? "Imagem ilustrativa"}</small>
      {product.model3d && (
        <Product3DButton name={product.name} src={product.model3d} variant={product.modelVariant} />
      )}
    </div>
  );
}
