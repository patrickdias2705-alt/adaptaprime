import Image from "next/image";
import type { Offer } from "@/lib/offers";

export function OfferPicture({ id }: { id: Offer["id"] }) {
  return (
    <Image className={`offer-photo photo-${id}`} alt="" width={1254} height={1254}
      src={`/ofertas/${id}.webp`} unoptimized />
  );
}
