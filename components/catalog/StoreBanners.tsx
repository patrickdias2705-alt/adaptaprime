"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { brl, offers, type Offer } from "@/lib/offers";
import { featuredProducts } from "@/lib/products";
import { StoreIcon } from "./StoreIcon";
import "./banners.css";

type Slide = {
  id: string;
  title: string;
  label: string;
  description: string;
  offer?: Offer;
  link?: { href: string; text: string };
};

const miniOffer = offers.find(offer => offer.id === "mini-pilar")!;
const uclaOffer = offers.find(offer => offer.id === "ucla")!;
const mini: Slide = {
  id: "mini-pilar", title: miniOffer.name, label: "Mini Pilar",
  description: "CM 11,5° ou HE, em várias alturas.", offer: miniOffer,
};
const weekly: Slide = {
  id: "ofertas", title: "Ofertas da semana", label: "Ofertas",
  description: "UCLA Calcinável com parafuso para MP ou HE.", offer: uclaOffer,
};
const brand: Slide = {
  id: "adapta-prime", title: "Adapta Prime", label: "Adapta Prime",
  description: "Da escolha da conexão à confirmação das medidas, nossa equipe ajuda você a encontrar a peça certa para cada caso.",
  link: { href: "/sobre", text: "Conheça a Adapta" },
};
const catalog: Slide = {
  id: "catalogo", title: "Todos os produtos", label: "Produtos",
  description: "Explore os implantes, componentes protéticos, limas e kits. Confira medidas e compatibilidades por produto.",
  link: { href: "/produtos", text: "Explorar catálogo" },
};

function BannerArt({ id, first }: { id: string; first: boolean }) {
  const campaignPhoto = id === "lumina" || id === "pilar-solda";
  return (
    <div className="campaign-art" aria-hidden="true">
      <picture>
        {!campaignPhoto && <source media="(max-width: 700px)" srcSet={`/banners/${id}-mobile.webp`} />}
        <Image
          src={campaignPhoto ? `/ofertas/${id}.webp` : `/banners/${id}.webp`}
          alt="" width={1254} height={1254} unoptimized
          loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : "low"}
        />
      </picture>
      {id === "catalogo" && featuredProducts.map(product => (
        <Image key={product.slug} data-piece={product.slug} src={product.catalogImage}
          alt="" width={280} height={280} fetchPriority="low" />
      ))}
    </div>
  );
}

function BannerCopy({ slide, onOpen }: { slide: Slide; onOpen: (offer: Offer) => void }) {
  const { title, description, offer, link } = slide;
  return (
    <div className="campaign-copy">
      {offer && <div className="campaign-tag">
        <StoreIcon name="bolt" />{offer.id === "mini-pilar" ? "Mais vendido" : "Por tempo limitado"}
      </div>}
      <h2>{title}</h2>
      <p className="campaign-intro">{description}</p>
      {offer && (
        <div className="campaign-pricing">
          <p><strong>R$ {brl(offer.total / offer.quantity)}</strong> / un.</p>
          <span>Lote de {offer.quantity} unidades por <b>R$ {brl(offer.total)}</b></span>
        </div>
      )}
      <div className="campaign-actions">
        {offer && <button type="button" className="campaign-primary" onClick={() => onOpen(offer)}
          aria-label={`Conferir oferta de ${offer.name}`}>
          Conferir oferta <StoreIcon name="arrow" />
        </button>}
        {link && <Link className="campaign-primary" href={link.href} prefetch={false}>
          {link.text} <StoreIcon name="arrow" />
        </Link>}
        <a className="campaign-more" href="#ofertas">Ver ofertas <StoreIcon name="arrow" /></a>
      </div>
    </div>
  );
}

export function StoreBanners({ featured, onOpen }: { featured?: string; onOpen: (offer: Offer) => void }) {
  const campaign = offers.find(offer => offer.id === featured);
  let first = mini;
  if (campaign && campaign.id !== mini.id) {
    first = {
      id: campaign.id === "ucla" ? weekly.id : campaign.id,
      title: campaign.name,
      label: campaign.id === "ucla" ? "UCLA" : campaign.name,
      description: campaign.description,
      offer: campaign,
    };
  }
  const slides = [first, first.id === mini.id ? weekly : mini, brand, catalog];
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<"back" | "next">();
  const start = useRef<{ x: number; y: number } | null>(null);
  function step(direction: number) {
    setDirection(direction < 0 ? "back" : "next");
    setCurrent(index => (index + direction + slides.length) % slides.length);
  }

  return (
    <section className="campaign" aria-roledescription="carrossel" aria-label="Destaques da Adapta Prime"
      onKeyDown={e => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        step(e.key === "ArrowLeft" ? -1 : 1);
        if (e.target instanceof Element && !e.target.closest(".campaign-controls")) {
          e.currentTarget.querySelector<HTMLButtonElement>(".campaign-next")?.focus({ preventScroll: true });
        }
      }}
      onTouchStart={e => {
        const touch = e.touches[0];
        start.current = e.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchCancel={() => { start.current = null; }}
      onTouchEnd={e => {
        if (!start.current) return;
        const dx = e.changedTouches[0].clientX - start.current.x;
        const dy = e.changedTouches[0].clientY - start.current.y;
        start.current = null;
        if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) step(dx < 0 ? 1 : -1);
      }}>
      <h1 className="sr-only">Produtos odontológicos e ofertas da Adapta Prime</h1>
      <div className="campaign-stage" data-direction={direction} aria-live="polite" aria-atomic="true">
        {slides.map((slide, index) => (
          <div key={slide.id} className="campaign-slide" data-banner={slide.id}
            role="group" aria-roledescription="destaque" aria-label={`${index + 1} de ${slides.length}`}
            hidden={current !== index}>
            <div className="store-wrap campaign-body"><BannerCopy slide={slide} onOpen={onOpen} /></div>
            <div className="campaign-media">
              <BannerArt id={slide.id} first={index === 0} />
            </div>
          </div>
        ))}
      </div>
      <div className="store-wrap campaign-controls">
        <button type="button" className="campaign-prev" onClick={() => step(-1)} aria-label="Banner anterior"><StoreIcon name="arrow" /></button>
        <div className="campaign-choices">
          {slides.map((slide, index) => (
            <button type="button" key={slide.id} aria-current={current === index ? "true" : undefined}
              aria-label={`Mostrar ${slide.title}`} onClick={() => step(index - current)}>
              <span>{slide.label}</span>
            </button>
          ))}
        </div>
        <button type="button" className="campaign-next" onClick={() => step(1)} aria-label="Próximo banner"><StoreIcon name="arrow" /></button>
      </div>
    </section>
  );
}
