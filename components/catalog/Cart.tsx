"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { addLine, cartKey, cartProducts, cartSummary, readCart, validQuantity, type CartLine } from "@/lib/cart";
import { brl } from "@/lib/offers";
import { pushMeasurement } from "@/lib/measurement";
import { siteConfig } from "@/lib/site-config";
import { StoreIcon } from "./StoreIcon";

const key = "adapta:cart:v1";
const Cart = createContext<{ count: number; open: () => void; add: (line: CartLine, origin: string) => void } | null>(null);

export function CartButton() {
  const cart = useContext(Cart)!;
  return <button className="cart-trigger" type="button" aria-haspopup="dialog" onClick={cart.open}
    aria-label={`Abrir carrinho, ${cart.count} ${cart.count === 1 ? "item" : "itens"}`}>
    <StoreIcon name="cart" /><span>Carrinho</span><b aria-live="polite">{cart.count}</b>
  </button>;
}

export function AddToCart({ product, variant = "", origin, onAdded, className = "" }: {
  product: string; variant?: string; origin: string; onAdded?: () => void; className?: string;
}) {
  const cart = useContext(Cart)!;
  const item = cartProducts.get(product)!;
  return <button type="button" className={`store-order cart-add ${className}`} aria-haspopup="dialog"
    data-offer-id={item.offerId} aria-label={`Adicionar ao carrinho — ${item.title}`}
    onClick={() => {
      onAdded?.();
      cart.add({ product, variant, quantity: 1 }, origin);
    }}>
    <StoreIcon name="cart" />Adicionar ao carrinho
  </button>;
}

function Quantity({ value, label, change }: { value: number; label: string; change: (value: number) => void }) {
  const [draft, setDraft] = useState<string>();
  return <div className="cart-step">
    <button type="button" aria-label={`Diminuir ${label}`} disabled={value <= 1} onClick={() => change(value - 1)}>−</button>
    <input inputMode="numeric" aria-label={`Quantidade de ${label}`} value={draft ?? value} maxLength={6}
      onFocus={e => e.target.select()}
      onChange={e => {
        const raw = e.target.value.replace(/\D/g, "");
        setDraft(raw);
        if (validQuantity(Number(raw))) change(Number(raw));
      }}
      onBlur={() => setDraft(undefined)}
      onKeyDown={e => { if (e.key === "Enter") e.currentTarget.blur(); }} />
    <button type="button" aria-label={`Aumentar ${label}`} disabled={!validQuantity(value + 1)} onClick={() => change(value + 1)}>+</button>
  </div>;
}

function measurement(lines: CartLine[], event: string, origin?: string) {
  const items = lines.map(line => {
    const product = cartProducts.get(line.product)!;
    return { item_id: product.offerId ?? product.id, item_name: product.title,
      item_variant: line.variant || undefined, quantity: line.quantity,
      price: product.price ? product.price / 100 : undefined, units_per_pack: product.pack };
  });
  pushMeasurement({ event, ...(origin && { item_list_name: origin }), ecommerce: { currency: "BRL", items } });
}

function Checkout({ lines }: { lines: CartLine[] }) {
  const { subtotal, hasQuote, hasPacks, href } = cartSummary(lines);
  const [copied, setCopied] = useState("");
  const text = new URL(href).searchParams.get("text")!;
  const long = href.length > 1900;
  const [manual, setManual] = useState(false);
  const needsCopy = long && copied !== text && !manual;

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
    } catch {
      setManual(true);
    }
  }
  const single = lines.length === 1 ? cartProducts.get(lines[0].product) : undefined;
  return <footer className="cart-summary">
    <div><span>{subtotal && hasQuote ? "Subtotal com preço" : "Subtotal"}</span>
      <strong>{subtotal ? "R$ " + brl(subtotal) : "Sob consulta"}</strong></div>
    <p>{hasQuote && (subtotal ? "Itens sob consulta fora do subtotal. " : "A equipe confirma os preços no WhatsApp. ")}
      {hasPacks && "Frete grátis nos lotes em oferta. "}</p>
    {long && <p>Pedido extenso. Copie a lista e cole na conversa do WhatsApp.</p>}
    {needsCopy ? <button type="button" className="cart-finish" onClick={copy}>Copiar pedido para finalizar</button>
    : <a href={long ? href.split("?")[0] : href} rel="noreferrer"
      className="cart-finish" data-whatsapp-cta="true" data-lead-stage="product" data-lead-source="Carrinho"
      data-lead-interest={single?.title ?? "Pedido com vários produtos"} data-offer-id={single?.offerId}
      onClick={() => measurement(lines, "begin_checkout")}>
      <StoreIcon name="whatsapp" />Finalizar compra no WhatsApp
    </a>}
    {!needsCopy && <button type="button" className="cart-copy" onClick={copy} aria-live="polite">
      {copied === text ? "Pedido copiado" : "Copiar pedido"}
    </button>}
    {manual && <textarea aria-label="Pedido para copiar" readOnly onFocus={e => e.target.select()} value={text} />}
    <small>Se o WhatsApp não abrir, envie a lista para <b>+{siteConfig.whatsapp.replace(/^(55)(\d{2})(\d{4})/, "$1 ($2) $3-")}</b>.</small>
  </footer>;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [limit, setLimit] = useState(false);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  useEffect(() => {
    const sync = () => {
      try { setLines(readCart(localStorage.getItem(key))); } catch { /* Session only. */ }
    };
    const storage = (event: StorageEvent) => { if (event.key === key || !event.key) sync(); };
    sync();
    window.addEventListener("storage", storage);
    return () => window.removeEventListener("storage", storage);
  }, []);

  function update(next: CartLine[]) {
    setLimit(false);
    setLines(next);
    try {
      if (next.length) localStorage.setItem(key, JSON.stringify(next));
      else localStorage.removeItem(key);
    } catch { /* Keep the cart usable even when storage is disabled. */ }
  }

  function open() {
    setVisible(true);
    dialog.current?.showModal();
    if (body.current) body.current.scrollTop = 0;
  }
  function close() { dialog.current?.close(); }
  function add(line: CartLine, origin: string) {
    const next = addLine(lines, line);
    open();
    if (next === lines) return setLimit(true);
    update(next);
    measurement([line], "add_to_cart", origin);
  }

  return <Cart.Provider value={{ count, open, add }}>
    {children}
    <dialog ref={dialog} className="cart-drawer" aria-labelledby="cart-title"
      onClose={() => { setVisible(false); setLimit(false); }} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="cart-panel">
        <header>
          <h2 id="cart-title">Seu carrinho</h2>
          <button type="button" aria-label="Fechar carrinho" onClick={close}><StoreIcon name="close" /></button>
        </header>
        <div className="cart-body" ref={body}>
          {limit && <p role="alert">A quantidade máxima por opção é 999.999. A lista foi mantida.</p>}
          {lines.length === 0 && <div className="cart-empty">
            <StoreIcon name="cart" /><h3>Seu carrinho está vazio</h3>
            <Link href="/produtos" onClick={close}>Explorar produtos <StoreIcon name="arrow" /></Link>
          </div>}
          {lines.map((line, index) => {
            const item = cartProducts.get(line.product)!;
            const remaining = () => lines.filter((_, i) => index !== i);
            return <article className="cart-item" key={cartKey(line)}>
              <Image alt="" width={80} height={84} src={item.image} />
              <div className="cart-info">
                <h3>{item.title}</h3>
                {item.pack && <p>Lote de {item.pack} un. · R$ {brl(item.price!)}</p>}
                {item.options.length > 0 && <select aria-label={`Opção de ${item.title}`} value={line.variant}
                  onChange={event => {
                    const rest = remaining();
                    const next = addLine(rest, { ...line, variant: event.target.value });
                    if (next === rest) return setLimit(true);
                    update(next);
                    body.current?.scrollTo(0, 0);
                  }}>
                  <option value="">Definir com a equipe</option>
                  {item.options.map(opt => <option value={opt.id} key={opt.id}>{opt.label}</option>)}
                </select>}
                {line.variant && !item.pack && <p className="cart-variant">{item.options.find(o => o.id === line.variant)?.label}</p>}
              </div>
              <div className="cart-controls">
                <div>
                  <Quantity label={(item.pack ? "lotes de " : "") + item.title} value={line.quantity}
                    change={quantity => update(lines.map((entry, i) => i === index ? { ...entry, quantity } : entry))} />
                  <button type="button" className="cart-remove" aria-label={`Remover ${item.title}`} onClick={() => {
                    update(remaining());
                    measurement([line], "remove_from_cart");
                  }}>Remover</button>
                </div>
                <div><strong>{item.price ? "R$ " + brl(item.price * line.quantity) : "Sob consulta"}</strong>
                  {item.pack && <small>{line.quantity * item.pack} unidades</small>}</div>
              </div>
            </article>;
          })}
          {lines.length > 0 && <button type="button" className="cart-continue" onClick={close}>
            <StoreIcon name="plus" />Continuar comprando
          </button>}
        </div>
        {visible && lines.length > 0 && <Checkout lines={lines} />}
      </div>
    </dialog>
  </Cart.Provider>;
}
