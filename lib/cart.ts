import { optionLabel, optionsByProduct } from "./catalog-options";
import { brl, offers } from "./offers";
import { products } from "./products";
import { salesItems } from "./sales-items";
import { getWhatsAppUrl } from "./site-config";

type Variant = { id: string; label: string };
export type CartProduct = {
  id: string;
  title: string;
  image: string;
  options: Variant[];
  price?: number;
  pack?: number;
  offerId?: string;
};
export type CartLine = { product: string; variant: string; quantity: number };

export const cartProducts = new Map<string, CartProduct>();
for (const offer of offers) {
  const id = "offer/" + offer.id;
  cartProducts.set(id, {
    id, title: offer.name, image: `/ofertas/${offer.id}.webp`,
    options: offer.options.map(label => ({ id: label, label })),
    price: offer.total, pack: offer.quantity, offerId: offer.id,
  });
}
for (const product of products) {
  const rows = (optionsByProduct[product.slug] ?? []).map(row => ({
    id: String(row.row), label: optionLabel(row),
  }));
  const measures = (product.technicalData?.groups ?? []).flatMap(group =>
    (group.heights ?? [""]).map(height => {
      const label = [group.connection, group.configuration, height && `altura ${height} mm`].filter(Boolean).join(" · ");
      return { id: label, label };
    }));
  cartProducts.set(product.slug, {
    id: product.slug, title: product.name, image: product.catalogImage, options: [...rows, ...measures],
  });
}
for (const item of salesItems) {
  const product = cartProducts.get(item.productSlug);
  if (!product || item.availability !== "in_stock") continue;
  const id = "sku/" + item.id;
  cartProducts.set(id, {
    id, title: item.title, image: product.image, options: [], price: Math.round(item.priceBRL * 100),
  });
}

export function cartKey(line: Pick<CartLine, "product" | "variant">) {
  return JSON.stringify([line.product, line.variant]);
}

// Only persist identifiers and counts. Restore labels and current prices from the catalog.
export function readCart(value: string | null): CartLine[] {
  if (!value) return [];
  try {
    const data = JSON.parse(value);
    if (!Array.isArray(data)) return [];
    const lines = new Map<string, CartLine>();
    for (const row of data) {
      const product = cartProducts.get(row?.product);
      if (!product || !validQuantity(row.quantity)) continue;
      if (row.variant !== "" && !product.options.some(o => o.id === row.variant)) continue;
      const line = { product: product.id, variant: row.variant, quantity: row.quantity };
      lines.set(cartKey(line), line);
    }
    return [...lines.values()];
  } catch {
    return [];
  }
}

export function validQuantity(quantity: number) {
  return Number.isSafeInteger(quantity) && quantity >= 1 && quantity <= 999999;
}

// The most recently added or reconfigured item stays at the top of the drawer.
export function addLine(lines: CartLine[], line: CartLine) {
  const key = cartKey(line);
  const previous = lines.find(item => cartKey(item) === key);
  const quantity = (previous?.quantity ?? 0) + line.quantity;
  if (!validQuantity(quantity)) return lines;
  return [{ ...line, quantity }, ...lines.filter(item => cartKey(item) !== key)];
}

export function cartSummary(lines: CartLine[]) {
  let subtotal = 0;
  let hasQuote = false;
  let hasPacks = false;
  let count = 0;
  const descriptions = lines.map(line => {
    const product = cartProducts.get(line.product)!;
    const option = product.options.find(o => o.id === line.variant)?.label;
    const quantity = line.quantity;
    count += quantity;
    const amount = product.pack
      ? `${quantity} ${quantity === 1 ? "lote" : "lotes"} de ${product.pack} un. (${quantity * product.pack} un.)`
      : `${quantity} un.`;
    const name = product.title + (option ? " — " + option : "");
    const total = product.price ? product.price * quantity : 0;
    subtotal += total;
    if (!product.price) hasQuote = true;
    if (product.pack) hasPacks = true;
    return `• ${amount} de ${name} · ${total ? "R$ " + brl(total) : "sob consulta"}`;
  });
  const text = [
    "quero finalizar meu pedido.", ...descriptions,
    subtotal ? `\n${hasQuote ? "Subtotal dos itens com preço" : "Subtotal"} R$ ${brl(subtotal)}.` : "",
    hasPacks ? "Frete grátis nos lotes em oferta." : "",
    "Podem confirmar os valores, a disponibilidade e o prazo de entrega?",
  ].filter(Boolean).join("\n");
  return { count, subtotal, hasQuote, hasPacks, href: getWhatsAppUrl(text) };
}
