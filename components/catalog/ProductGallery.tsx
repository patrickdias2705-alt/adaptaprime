"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import { productViews, type ProductView } from "@/lib/product-gallery";
import { StoreIcon } from "./StoreIcon";
import styles from "./ProductGallery.module.css";

type Props = {
  name: string;
  src: string;
  mode: "card" | "detail" | "offer" | "quick";
  href?: string;
  onOpen?: (index: number) => void;
  initialIndex?: number;
};

function Picture({ view, alt, priority }: { view: ProductView; alt: string; priority?: boolean }) {
  return <Image src={view.src} width={1254} height={1254} alt={alt} draggable={false}
    priority={priority} unoptimized
    style={view.zoom ? { transform: `scale(${view.zoom})`, transformOrigin: view.focus } : undefined} />;
}

type PanelProps = Props & {
  active: number;
  setActive: (index: number) => void;
  large?: boolean;
};

function GalleryPanel({ name, src, mode, href, onOpen, active, setActive, large = false }: PanelProps) {
  const views = productViews(src);
  const [ready, setReady] = useState(mode === "detail" || mode === "quick");
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const wrap = (i: number) => (i + views.length) % views.length;

  function start(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    dragged.current = false;
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    setReady(true);
  }

  function move(event: PointerEvent<HTMLElement>) {
    const origin = pointer.current;
    if (!origin || event.pointerId !== origin.id) return;
    const dx = event.clientX - origin.x;
    if (!dragged.current && (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(event.clientY - origin.y))) return;
    dragged.current = true;
    const target = event.currentTarget;
    target.dataset.dragging = "true";
    const limit = target.clientWidth;
    target.style.setProperty("--drag", Math.max(-limit, Math.min(dx, limit)) + "px");
  }

  function end(event: PointerEvent<HTMLElement>) {
    const origin = pointer.current;
    if (!origin || event.pointerId !== origin.id) return;
    pointer.current = null;
    const target = event.currentTarget;
    const dx = event.clientX - origin.x;
    target.style.removeProperty("--drag");
    delete target.dataset.dragging;
    if (dragged.current && event.type === "pointerup" && Math.abs(dx) > Math.min(50, target.clientWidth * .13)) {
      setActive(wrap(active + (dx < 0 ? 1 : -1)));
    }
  }

  function show(i: number) {
    setReady(true);
    setActive(wrap(i));
  }

  const thumbs = large || mode === "detail";
  const input = {
    className: styles.surface, draggable: false,
    onPointerDown: start, onPointerMove: move, onPointerUp: end,
    onPointerCancel: end, onLostPointerCapture: end,
  };
  const photos = views.map((view, i) => {
    if (!ready && i !== active) return null;
    const offset = wrap(i - active);
    return <span key={i} className={styles.slide} aria-hidden={i !== active}
      data-offset={offset === views.length - 1 ? -1 : offset}>
      <span className={styles.frame} data-zoom={view.zoom}>
        <Picture view={view} alt={name + " — " + view.label} priority={mode === "detail" && i === 0 && !large} />
      </span>
    </span>;
  });
  return <div role="group" aria-roledescription="carrossel" aria-label={`Imagens de ${name}`}
    className={styles.gallery} data-mode={large ? "large" : mode}
    onClickCapture={e => {
      if (dragged.current && e.detail && (e.target as Element).closest("." + styles.surface)) {
        e.preventDefault();
        e.stopPropagation();
        dragged.current = false;
      }
    }}
    onKeyDown={e => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      show(active + (e.key === "ArrowLeft" ? -1 : 1));
    }}>
    {href ? <Link {...input} href={href} prefetch={false} aria-label={`Conhecer ${name}`}>{photos}</Link>
      : <button {...input} type="button" aria-label={large ? "Fechar ampliação" :
        (mode === "offer" ? "Ver detalhes de " : "Ampliar imagem de ") + name}
        aria-haspopup={large ? undefined : "dialog"}
        onClick={() => onOpen?.(active)}>{photos}</button>}
    {[ -1, 1 ].map(step => <button type="button" key={step} className={styles.arrow}
      aria-label={(step < 0 ? "Imagem anterior de " : "Próxima imagem de ") + name}
      onClick={() => show(active + step)}>
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d={step < 0 ? "M12 4 6 10l6 6" : "m8 4 6 6-6 6"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>)}
    <div className={thumbs ? styles.thumbs : styles.dots}>
      {views.map((view,i) => <button key={i} type="button" aria-current={i === active ? "true" : undefined}
        aria-label={`Imagem ${i+1} de ${views.length} — ${view.label}`} onClick={() => show(i)}>
        {thumbs && <Picture view={view} alt="" />}
      </button>)}
    </div>
    <span aria-live="polite" aria-atomic="true" className={styles.status}>
      {active+1} de {views.length} · {views[active].label}
    </span>
    {(mode === "detail" || mode === "quick") && !large && <span className={styles.expand}><StoreIcon name="expand" /></span>}
  </div>;
}

export function ProductGallery(props: Props) {
  const [active, setActive] = useState(props.initialIndex ?? 0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const canExpand = props.mode === "detail" || props.mode === "quick";
  function enlarge() {
    setExpanded(true);
    dialog.current?.showModal();
  }
  return <>
    <GalleryPanel {...props} active={active} setActive={setActive} onOpen={canExpand ? enlarge : props.onOpen} />
    {canExpand && <dialog ref={dialog} aria-label={`Imagens ampliadas de ${props.name}`} className={styles.dialog}
      onClose={() => setExpanded(false)}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      {expanded && <GalleryPanel {...props} large active={active} setActive={setActive} onOpen={() => dialog.current?.close()} />}
      <button className={styles.close} type="button" aria-label="Fechar galeria" onClick={() => dialog.current?.close()}>
        <StoreIcon name="close" />
      </button>
    </dialog>}
  </>;
}
