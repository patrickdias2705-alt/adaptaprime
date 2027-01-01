"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/catalog/ProductCard";
import { categories } from "@/lib/categories";
import { lines, matchesSearch, matchingOptions, searchTerms } from "@/lib/catalog-options";
import { products } from "@/lib/products";
import { getWhatsAppUrl } from "@/lib/site-config";

export function ProductCatalog({ initialCategory = "todos", home = false }: { initialCategory?: string; home?: boolean }) {
  const validInitial = categories.some((category) => category.slug === initialCategory)
    ? initialCategory
    : "todos";
  const [active, setActive] = useState(validInitial);

  const [query, setQuery] = useState("");
  const [line, setLine] = useState("");
  const filtered = useMemo(() => {
    const terms = searchTerms(query);
    return products.flatMap(product => {
      if (active !== "todos" && product.categorySlug !== active) return [];
      const matches = matchingOptions(product.slug, line, terms);
      if (matches.length) return [{ product, options: matches }];
      const measures = product.technicalData?.groups.some(group =>
        matchesSearch([product.name, group.connection, group.configuration, ...group.heights ?? [], "mm"].join(" "), terms));
      if (!matchesSearch(product.name, terms) && !measures) return [];
      const options = matchingOptions(product.slug, line, []);
      return line && !options.length ? [] : [{ product, options }];
    });
  }, [active, line, query]);
  const preview = home && !query && !line && active === "todos";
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
    if (home) return;
    const url = new URL(window.location.href);
    if (slug === "todos") url.searchParams.delete("categoria");
    else url.searchParams.set("categoria", slug);
    window.history.replaceState({}, "", url);
  }

  return (
    <section className="section catalog-section" aria-labelledby="catalog-title">
      <div className="shell">
        <div className="catalog-tools">
          <label>
            <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6" />
            </svg>
            <input type="search" aria-label="Buscar no catálogo" placeholder={home ? "Buscar produto ou medida" : "Buscar produto, conexão ou medida"}
              value={query} onChange={event => setQuery(event.target.value)} />
          </label>
          <select aria-label="Filtrar por linha" title="Filtrar por linha" value={line} onChange={event => setLine(event.target.value)}>
            <option value="">Todas as linhas</option>
            {Object.entries(lines).map(([key, label]) =>
              <option key={key} value={key}>{label}</option>)}
          </select>
        </div>
        <div className="store-filters" role="group" aria-label="Filtrar por categoria">
          {[{slug:"todos", name:"Todos"}, ...categories].map(({slug, name}) => (
            <button key={slug} type="button" aria-pressed={active === slug}
              onClick={() => selectCategory(slug)}>{name}</button>
          ))}
        </div>
        <div className="catalog-results">
          <h2 id="catalog-title" aria-live="polite">
            {preview ? "Em destaque" : filtered.length + (filtered.length === 1 ? " família de produtos" : " famílias de produtos")}
            {home && line && " · " + lines[line as keyof typeof lines]}
          </h2>
          {preview && <Link href="/produtos" prefetch={false}>Ver catálogo completo ({filtered.length})</Link>}
          {(active !== "todos" || line || query) && <button type="button" onClick={() => {
            setLine(""); setQuery(""); selectCategory("todos");
          }}>Limpar filtros</button>}
        </div>
        {filtered.length ? (
          <>
            <div className="catalog-grid">
              {(preview ? filtered.slice(0, 6) : filtered).map(({product, options}) => (
                <ProductCard product={product} options={options} origin={selectionOrigin}
                  key={product.slug + ":" + options.map(o => o.row).join("-")} />
              ))}
            </div>
            {home ? <Link className="home-all" href="/produtos" prefetch={false}>Ver todos os produtos</Link> : <div className="store-help">
              <h2>Não encontrou o que procura?</h2>
              <a className="store-contact" href={whatsappHref} rel="noreferrer"
                data-whatsapp-cta="true" data-lead-stage="category"
                data-lead-source={selectionOrigin} data-lead-interest={selectedCategory?.name ?? "Orientação inicial"}>
                {selectedCategory ? `Consultar outras opções de ${selectedCategory.name}` : "Pedir ajuda pelo WhatsApp"}
              </a>
            </div>}
          </>
        ) : (
          <div className="catalog-empty">
            <div>
              <p className="eyebrow eyebrow--light">Atendimento orientado</p>
              <h3>Nenhum produto encontrado.</h3>
              <p>Experimente outro termo, limpe os filtros ou peça ajuda à equipe.</p>
            </div>
            <a
              href={whatsappHref}
              rel={whatsappExternal ? "noreferrer" : undefined}
              data-whatsapp-cta="true"
              data-lead-stage="category"
              data-lead-source={`${selectionOrigin} > Sem item publicado`}
              data-lead-interest={selectedCategory?.name}
            >
              Consultar esta categoria <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
