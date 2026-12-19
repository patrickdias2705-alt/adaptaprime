// Lotes comerciais da Adapta. Preço total em centavos é a referência do pedido.
export const offers = [
  {
    id: "mini-pilar", name: "Mini Pilar Reto", quantity: 15, total: 49780,
    description: "CM 11,5° ou HE • Várias alturas",
    options: ["CM 11,5°", "HE"], optionLabel: "Conexão",
    info: "Indique a conexão e informe as alturas desejadas à equipe pelo WhatsApp.",
    links: [["Medidas CM", "mini-pilar-cm"], ["Medidas HE", "mini-pilar-he"]],
  },
  {
    id: "ucla", name: "UCLA Calcinável", quantity: 50, total: 44500,
    description: "MP ou HE • Com parafuso",
    options: ["Mini pilar (MP)", "HE"], optionLabel: "Conexão",
    info: "Lote com parafusos para mini pilar (MP) ou hexágono externo (HE). Confirme a plataforma no atendimento.",
  },
  {
    id: "pilar-solda", name: "Pilar para Solda", quantity: 50, total: 69500,
    description: "MP ou HE • Com parafuso",
    options: ["Mini pilar (MP)", "HE"], optionLabel: "Conexão",
    info: "Escolha entre mini pilar (MP) e hexágono externo (HE). O lote inclui os parafusos.",
  },
  {
    id: "lumina", name: "Lumina Bone ou Coat", quantity: 5, total: 51990,
    description: "Enxerto ósseo ou membrana",
    options: ["Lumina Bone", "Lumina Coat"], optionLabel: "Produto",
    info: "Selecione enxerto ósseo bovino Lumina Bone ou membrana de colágeno Lumina Coat. Consulte as apresentações disponíveis.",
  },
] as const;

export type Offer = typeof offers[number];
export const brl = (cents: number) => (cents / 100).toFixed(2).replace(".", ",");

// Add only verified previous totals in cents for the exact same lot and terms.
const previousTotals: Partial<Record<Offer["id"], number>> = {};

export function lotDiscount(offer: Offer, previous = previousTotals[offer.id]) {
  if (!previous || !Number.isSafeInteger(previous) || previous <= offer.total) return null;
  const percent = Math.floor((previous - offer.total) * 100 / previous);
  return percent > 0 ? { previous, percent } : null;
}
