import { Storefront } from "@/components/catalog/Storefront";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata("Ofertas por lote", "Confira os lotes de componentes odontológicos da Adapta Prime e peça pelo WhatsApp.", "/");

export default function BlackFridayPage() {
  return <Storefront campaign />;
}
