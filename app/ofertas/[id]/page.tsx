import { notFound } from "next/navigation";
import { Storefront } from "@/components/catalog/Storefront";
import { createPageMetadata } from "@/lib/metadata";
import { brl, offers } from "@/lib/offers";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => offers.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const offer = offers.find(o => o.id === id);
  if (!offer) notFound();
  return createPageMetadata(offer.name + " em oferta",
    `${offer.quantity} unidades de ${offer.name} por R$ ${brl(offer.total)} com frete grátis. Peça pelo WhatsApp.`, "/");
}

export default async function OfferPage({ params }: Props) {
  const { id } = await params;
  if (!offers.some(o => o.id === id)) notFound();
  return <Storefront featured={id} campaign />;
}
