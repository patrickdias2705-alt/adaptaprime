"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { offers, brl, lotDiscount, retailExamples, type Offer } from "@/lib/offers";
import { getWhatsAppUrl } from "@/lib/site-config";
import { products } from "@/lib/products";
import { consentReadyEvent, pushMeasurement } from "@/lib/measurement";
import { OfferPicture } from "./OfferPicture";
import { StoreIcon } from "./StoreIcon";
import { StoreBanners } from "./StoreBanners";

function itemData(offer: Offer) {
  return { item_id: offer.id, item_name: offer.name, item_list_id: "ofertas-lotes",
    price: offer.total / 100, quantity: 1, units_per_pack: offer.quantity };
}

function Price({ offer, detail = false }: { offer: Offer; detail?: boolean }) {
  const [whole, cents] = brl(offer.total / offer.quantity).split(",");
  const discount = lotDiscount(offer);
  const example = retailExamples[offer.id];
  return <div className="store-pricing">
    {discount ? <div className="store-saving">
      <s>Lote de R$ {brl(discount.previous)}</s>
      <b>{discount.percent}% OFF</b>
    </div> : !detail && example.unit * offer.quantity > offer.total && (
      <a className="store-reference" href={`#referencia-${offer.id}`}
        aria-label={`Ver referência de ${example.variant} avulso em outra loja, R$ ${brl(example.unit)}`}>
        <s>R$ {brl(example.unit)}</s> {example.variant} avulso em outra loja <StoreIcon name="info" />
      </a>
    )}
    <p className="store-price"><span>R$</span> {whole}<sup>,{cents}</sup> <small>/ un.</small></p>
    <p className="store-lot">{offer.quantity} unidades por <b>R$ {brl(offer.total)}</b></p>
  </div>;
}

function Order({ offer, option = "", detail = false }: { offer: Offer; option?: string; detail?: boolean }) {
  const request = `quero a oferta de ${offer.name}${option ? " (" + option + ")" : ""}, ${offer.quantity} unidades por R$ ${brl(offer.total)} com frete grátis. Pode confirmar a disponibilidade?`;
  return <a className="store-order" href={getWhatsAppUrl(request)} target="_blank" rel="noreferrer"
    data-whatsapp-cta="true" data-lead-stage="product" data-lead-interest={offer.name}
    data-lead-source={detail ? "Vitrine > Detalhes" : "Vitrine > Oferta"} data-offer-id={offer.id}
    aria-label={`Pedir ${offer.name} pelo WhatsApp`}>
    <StoreIcon name="whatsapp" />Pedir pelo WhatsApp
  </a>;
}

function QuickView({ offer, onClose }: { offer: Offer; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [option, setOption] = useState("");
  useEffect(() => {
    const modal = ref.current!;
    modal.showModal();
    return () => modal.close();
  }, []);
  return <dialog className="store-dialog" ref={ref} onCancel={onClose} aria-labelledby="offer-name"
    onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="store-detail">
      <button className="store-close" onClick={onClose} aria-label="Fechar detalhes"><StoreIcon name="close" /></button>
      <div className="offer-stage"><OfferPicture id={offer.id} /></div>
      <div>
        <span className="free-shipping"><StoreIcon name="truck" />Frete grátis</span>
        <h2 id="offer-name">{offer.name}</h2>
        <p>{offer.info}</p>
        {"links" in offer && <div className="store-links">{offer.links.map(([name, slug]) => <a key={slug} href={`/produtos/${slug}`}>{name} ↗</a>)}</div>}
        <fieldset><legend>{offer.optionLabel} <small>(opcional)</small></legend>
          {offer.options.map(opt => <button key={opt} aria-pressed={option === opt} onClick={() => setOption(opt === option ? "" : opt)}>{opt}</button>)}
        </fieldset>
        <Price offer={offer} detail />
        <Order offer={offer} option={option} detail />
        <a className="store-volume" target="_blank" rel="noreferrer"
          data-whatsapp-cta="true" data-lead-stage="product" data-lead-interest={offer.name}
          data-lead-source="Vitrine > Desconto por volume" data-offer-id={offer.id}
          href={getWhatsAppUrl(`quero mais de ${offer.quantity} unidades de ${offer.name}${option ? " (" + option + ")" : ""}. Há desconto para esse volume?`)}>
          Consultar desconto para um lote maior
        </a>
      </div>
    </div>
  </dialog>;
}

export function Storefront({ featured }: { featured?: string }) {
  const [selected, select] = useState<Offer | null>(null);
  const ordered = [...offers].sort((a,b) => Number(b.id === featured) - Number(a.id === featured));
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const seen = new Set<string>();
    const visible = new Set<string>();
    const report = () => {
      const items = offers.filter(o => visible.has(o.id) && !seen.has(o.id));
      if (!items.length) return;
      if (pushMeasurement({ event: "view_item_list", ecommerce: {
        currency: "BRL", item_list_id: "ofertas-lotes", items: items.map(itemData) } })) {
        items.forEach(o => seen.add(o.id));
      }
    };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= 0.4) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      report();
    }, { threshold: 0.4 });
    grid.current?.querySelectorAll("article").forEach(el => observer.observe(el));
    window.addEventListener(consentReadyEvent, report);
    return () => { observer.disconnect(); window.removeEventListener(consentReadyEvent, report); };
  }, [featured]);
  function inspect(offer: Offer) {
    select(offer);
    pushMeasurement({ event: "select_item", ecommerce: { currency: "BRL", item_list_id: "ofertas-lotes", items: [itemData(offer)] } });
  }
  return <>
    <StoreBanners key={featured} featured={featured} onOpen={inspect} />
    <div className="store-wrap">
      <section id="ofertas" className="store-showcase" aria-labelledby="offers-heading">
        <div className="store-heading">
          <h2 id="offers-heading">Ofertas em destaque</h2>
          <a href="#catalogo">Ver catálogo <StoreIcon name="arrow" /></a>
        </div>
        <div className="offer-grid" ref={grid}>{ordered.map(offer =>
          <article className="offer-card" key={offer.id} id={offer.id}>
            <button className="offer-stage" onClick={() => inspect(offer)} aria-label={`Ver detalhes de ${offer.name}`}>
              <span className="offer-badge"><StoreIcon name="bolt" />Em oferta</span>
              <span className="offer-expand"><StoreIcon name="expand" /></span>
              <OfferPicture id={offer.id} />
            </button>
            <div className="offer-content">
              <h3><button onClick={() => inspect(offer)}>{offer.name}</button></h3>
              <p className="offer-description">{offer.description}</p>
              <Price offer={offer} />
              <span className="free-shipping"><StoreIcon name="truck" />Frete grátis</span>
              <Order offer={offer} />
            </div>
          </article>)}
        </div>
        <details className="store-sources">
          <summary><StoreIcon name="info" />Como comparamos os preços?</summary>
          <p>Os preços avulsos riscados são exemplos de outras lojas consultadas em 18/12/2026.
            A Adapta oferece o preço por unidade na compra do lote indicado.
            Marcas, medidas, apresentações, frete e condições de pagamento podem variar.</p>
          <ul>{offers.filter(o => !lotDiscount(o)).map(o => {
            const ref = retailExamples[o.id];
            return <li key={o.id} id={`referencia-${o.id}`}>
              {ref.description} • R$ {brl(ref.unit)} na <a href={ref.url} target="_blank" rel="noreferrer">{ref.store} ↗</a>
            </li>;
          })}</ul>
        </details>
        {selected && <QuickView offer={selected} onClose={() => select(null)} />}
      </section>
      <div className="store-benefits">
        <div><StoreIcon name="truck" /><span><b>Entrega em todo o Brasil</b>Frete grátis nos lotes em oferta</span></div>
        <div><StoreIcon name="headset" /><span><b>Atendimento técnico</b>Ajuda com conexões e medidas</span></div>
        <div><StoreIcon name="box" /><span><b>Pedidos pelo WhatsApp</b>Confirme estoque e prazo com a equipe</span></div>
      </div>
      <section id="catalogo" className="store-catalog">
        <div className="store-heading"><h2>Catálogo de produtos</h2><Link href="/produtos" prefetch={false}>Ver todos <StoreIcon name="arrow" /></Link></div>
        <div className="store-products">{products.map(p => <a key={p.slug} href={`/produtos/${p.slug}`}>
          <Image src={p.catalogImage} alt="" width={84} height={84} />
          <span><small>{p.category}</small>{p.name}</span><StoreIcon name="arrow" />
        </a>)}</div>
      </section>
      <section id="duvidas" className="store-faq">
        <h2>Dúvidas frequentes</h2>
        <div>{[
          ["Como faço meu pedido?", "Escolha o lote e toque em Pedir pelo WhatsApp. A mensagem já inclui produto, quantidade e total. A equipe confirma estoque, prazo e pagamento antes de fechar o pedido."],
          ["Como funciona o preço por unidade?", "O valor unitário vale para a quantidade indicada em cada lote e é arredondado para centavos. O total do lote é o valor do pedido. Para outras quantidades, solicite uma cotação."],
          ["Quais pedidos têm frete grátis?", "O frete é grátis para os quatro lotes em destaque em todo o Brasil. Informe seu CEP no atendimento para consultar o prazo de entrega."],
          ["Como confirmar a conexão e as medidas?", "Abra a foto do produto para selecionar uma opção. Se tiver dúvidas, informe a marca, a conexão e a plataforma do implante à equipe antes de fazer o pedido."],
        ].map(([question, answer]) => <details key={question}><summary>{question}<StoreIcon name="plus" /></summary><p>{answer}</p></details>)}</div>
      </section>
    </div>
  </>;
}
