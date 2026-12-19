"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/catalog/ProductCard";
import { categories } from "@/lib/categories";
import { products } from "@/lib/products";
import { getWhatsAppUrl } from "@/lib/site-config";

export function ProductCatalog({ initialCategory = "todos" }: { initialCategory?: string }) {
  const validInitial = categories.some((category) => category.slug === initialCategory)
    ? initialCategory
    : "todos";
  const [active, setActive] = useState(validInitial);

  const filtered = useMemo(
    () => active === "todos" ? products : products.filter((product) => product.categorySlug === active),
    [active],
  );
  const selectedCategory = categories.find((category) => category.slug === active);
  const selectionOrigin = selectedCategory
    ? `Catálogo de produtos > Categoria ${selectedCategory.name}`
    : "Catálogo de produtos > Ajuda para escolher";
  const whatsappHref = getWhatsAppUrl(selectedCategory
    ? `Quero conhecer as opções de ${selectedCategory.name}.`
    : "Quero ajuda para escolher os produtos certos.");
  const whatsappExternal = whatsappHref.startsWith("http");

  function selectCategory(slug: string) {
    setActive(slug);
    const url = new URL(window.location.href);
    if (slug === "todos") url.searchParams.delete("categoria");
    else url.searchParams.set("categoria", slug);
    window.history.replaceState({}, "", url);
  }

  return (
    <section className="section catalog-section" aria-labelledby="catalog-title">
      <div className="shell">
        <div className="store-filters" role="group" aria-label="Filtrar por categoria">
          {[{slug:"todos", name:"Todos"}, ...categories].map(({slug, name}) => (
            <button key={slug} type="button" aria-pressed={active === slug}
              onClick={() => selectCategory(slug)}>{name}</button>
          ))}
        </div>
        <h2 id="catalog-title" className="sr-only" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "produto" : "produtos"} em {selectedCategory?.name ?? "todas as categorias"}
        </h2>
        {filtered.length ? (
          <>
            <div className="catalog-grid">
              {filtered.map((product) => (
                <ProductCard product={product} origin={selectionOrigin} key={product.slug} />
              ))}
            </div>
            <div className="store-help">
              <h2>Não encontrou o que procura?</h2>
              <a className="store-contact" href={whatsappHref} target="_blank" rel="noreferrer"
                data-whatsapp-cta="true" data-lead-stage="category"
                data-lead-source={selectionOrigin} data-lead-interest={selectedCategory?.name ?? "Orientação inicial"}>
                {selectedCategory ? `Consultar outras opções de ${selectedCategory.name}` : "Pedir ajuda pelo WhatsApp"}
              </a>
            </div>
          </>
        ) : (
          <div className="catalog-empty">
            <div>
              <p className="eyebrow eyebrow--light">Atendimento orientado</p>
              <h3>Vamos localizar a opção certa com você.</h3>
              <p>Essa categoria é atendida por consulta. Envie seu interesse e a equipe continua a conversa já com o contexto desta página.</p>
            </div>
            <Link
              href={whatsappHref}
              target={whatsappExternal ? "_blank" : undefined}
              rel={whatsappExternal ? "noreferrer" : undefined}
              data-whatsapp-cta="true"
              data-lead-stage="category"
              data-lead-source={`${selectionOrigin} > Sem item publicado`}
              data-lead-interest={selectedCategory?.name}
            >
              Consultar esta categoria <span aria-hidden="true">↗</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
