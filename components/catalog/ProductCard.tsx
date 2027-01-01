"use client";

import Link from "next/link";
import { useState } from "react";
import { optionLabel, optionsByProduct, type CatalogOption } from "@/lib/catalog-options";
import { ProductVisual } from "./ProductVisual";
import { StoreIcon } from "./StoreIcon";
import type { Product } from "@/lib/products";
import { AddToCart } from "./Cart";

type ProductCardProps = {
  product: Product;
  origin: string;
  options?: CatalogOption[];
};

export function ProductCard({ product, origin, options = optionsByProduct[product.slug] ?? [] }: ProductCardProps) {
  const [row, setRow] = useState("");
  const choice = options.length === 1 ? options[0] : options.find(option => String(option.row) === row);
  const interest = choice ? optionLabel(choice) : product.name;
  const href = `/produtos/${product.slug}${choice ? "#opcao-" + choice.row : ""}`;

  return (
    <article className="catalog-card">
      <ProductVisual product={product} card href={href} />
      <div className="catalog-card__content">
        <div>
          <span className="product-family">{product.category}</span>
          <h3><Link href={href} prefetch={false}>{product.name}</Link></h3>
          <p>{product.description}</p>
        </div>
        {options.length > 1 ? <select className="catalog-choice" aria-label={`Opções de ${product.name}`}
          value={row} onChange={event => setRow(event.target.value)}>
          <option value="">Escolher opção ({options.length})</option>
          {options.map(option => <option key={option.row} value={option.row}>{optionLabel(option)}</option>)}
        </select> : choice && <p className="catalog-single">{interest}</p>}
        {choice && options.length > 1 && <p className="catalog-selection">{interest}</p>}
        <div className="catalog-card__actions">
          <Link href={href} prefetch={false} className="catalog-details">
            Ver detalhes <StoreIcon name="arrow" />
          </Link>
          <AddToCart product={product.slug} variant={choice ? String(choice.row) : ""} origin={origin} />
        </div>
      </div>
    </article>
  );
}
