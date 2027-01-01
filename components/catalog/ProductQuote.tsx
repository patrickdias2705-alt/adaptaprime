"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { optionLabel, optionsByProduct } from "@/lib/catalog-options";
import type { Product } from "@/lib/products";
import { AddToCart } from "./Cart";

type ProductQuoteProps = {
  product: Pick<Product, "slug" | "name" | "technicalData">;
};

type Selection = { group: number; height?: string };

function onHashChange(update: () => void) {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
}

export function ProductQuote({ product }: ProductQuoteProps) {
  const groups = product.technicalData?.groups ?? [];
  const options = optionsByProduct[product.slug] ?? [];
  const hash = useSyncExternalStore(onHashChange, () => location.hash, () => "");
  const [selected, setSelected] = useState<number>();
  const row = selected ?? options.find(option => hash === "#opcao-" + option.row)?.row;
  const choice = options.find(option => option.row === row) ?? (options.length === 1 ? options[0] : undefined);
  const [pick, setPick] = useState<Selection | null>(null);
  const [inlineVisible, setInlineVisible] = useState(false);
  const inlineRef = useRef<HTMLDivElement>(null);
  const group = pick ? groups[pick.group] : undefined;
  const picked = group
    ? [group.connection, pick?.height ? `${pick.height} mm` : group.configuration].join(" · ")
    : choice ? optionLabel(choice) : "";

  // The fixed bar steps aside while the in-page button is on screen, so only one CTA shows.
  useEffect(() => {
    const inline = inlineRef.current;
    if (!inline) return;
    const observer = new IntersectionObserver(([entry]) => setInlineVisible(entry.isIntersecting));
    observer.observe(inline);
    return () => observer.disconnect();
  }, []);

  function isPicked(groupIndex: number, height?: string) {
    return pick?.group === groupIndex && pick.height === height;
  }

  const variant = group
    ? [group.connection, group.configuration, pick?.height && `altura ${pick.height} mm`].filter(Boolean).join(" · ")
    : choice ? String(choice.row) : "";

  function cta(source: string) {
    return <AddToCart product={product.slug} variant={variant} origin={source} />;
  }

  return (
    <>
      {options.length > 0 && <div className="catalog-variants">
        <h2>{options.length === 1 ? "Opção do catálogo" : "Escolha a opção"}</h2>
        {options.length === 1 ? <p>{optionLabel(options[0])}</p> :
          <select className="catalog-choice" aria-label="Opção do produto" value={group ? "" : choice?.row ?? ""}
            onChange={event => { setPick(null); setSelected(Number(event.target.value)); }}>
            <option value="">Consultar a equipe</option>
            {options.map(option => <option key={option.row} value={option.row}>{optionLabel(option)}</option>)}
          </select>}
        {groups.length > 0 && <p>Se preferir, escolha uma medida abaixo para substituir a opção no carrinho.</p>}
      </div>}
      {groups.length ? (
        <section className="product-technical" aria-labelledby="product-technical-title">
          <div className="product-technical__heading">
            <div>
              <p>Toque para escolher</p>
              <h2 id="product-technical-title">Medidas disponíveis</h2>
            </div>
            <span>mm</span>
          </div>
          <div className="product-technical__groups">
            {groups.map((item, groupIndex) => (
              <article className="product-technical__group" key={`${item.connection}-${item.configuration}`}>
                <div className="product-technical__label">
                  <strong>{item.connection}</strong>
                  <span>{item.configuration}</span>
                </div>
                {item.heights?.length ? (
                  <ul aria-label={`Alturas disponíveis para ${item.connection}`}>
                    {item.heights.map((height) => (
                      <li key={height}>
                        <button
                          type="button"
                          className="product-technical__pick"
                          aria-pressed={isPicked(groupIndex, height)}
                          aria-label={`${item.connection}, ${item.configuration}, altura ${height} mm`}
                          onClick={() => setPick(isPicked(groupIndex, height) ? null : { group: groupIndex, height })}
                        >
                          <strong>{height}</strong><span>mm</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div>
                    {item.note ? <p>{item.note}</p> : null}
                    <button
                      type="button"
                      className="product-technical__pick product-technical__pick--wide"
                      aria-pressed={isPicked(groupIndex)}
                      onClick={() => setPick(isPicked(groupIndex) ? null : { group: groupIndex })}
                    >
                      <strong>Escolher {item.connection}</strong>
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
          <p className="product-technical__note">
            <span aria-hidden="true">i</span>
            Não achou ou ficou em dúvida? Adicione o produto e confirme a medida com a equipe no WhatsApp.
          </p>
        </section>
      ) : null}

      <div className="product-quote">
        <p className="product-quote__status" aria-live="polite">
          {group ? <>Medida escolhida <strong>{picked}</strong></> :
            choice && options.length > 1 ? <strong>{picked}</strong> : "Consulte preço, disponibilidade e frete pelo WhatsApp."}
        </p>
        <div ref={inlineRef}>{cta(`Página de produto > ${product.name}`)}</div>
      </div>

      <div className={`product-detail__sticky${inlineVisible ? " is-hidden" : ""}`} inert={inlineVisible}>
        {cta(`Página de produto > ${product.name} > Barra fixa`)}
      </div>
    </>
  );
}
