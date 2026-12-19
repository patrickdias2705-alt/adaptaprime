import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";
import { StoreIcon } from "@/components/catalog/StoreIcon";
import { getWhatsAppUrl } from "@/lib/site-config";

export function StoreHeader() {
  const path = usePathname();
  const storefront = path === "/" || path === "/black-friday" || path.startsWith("/ofertas/");
  return <header className="store-header">
    <div className="store-strip"><StoreIcon name="truck" /><span><b>Frete grátis</b> para todo o Brasil nos lotes em oferta</span></div>
    <div className="store-wrap store-nav">
      <BrandLogo priority />
      <nav aria-label="Menu principal">
        <Link href={storefront ? "#ofertas" : "/#ofertas"} aria-current={storefront ? "page" : undefined}>Ofertas</Link>
        <Link href="/produtos" prefetch={false} aria-current={path.startsWith("/produtos") ? "page" : undefined}>Produtos</Link>
        <Link href="/sobre" prefetch={false} aria-current={path === "/sobre" ? "page" : undefined}>Sobre nós</Link>
        <Link href={storefront ? "#duvidas" : "/#duvidas"}>Dúvidas</Link>
      </nav>
      <a className="store-contact" href={getWhatsAppUrl()} data-whatsapp-cta="true" data-lead-stage="discovery" data-lead-source="Cabeçalho" target="_blank" rel="noreferrer">
        <StoreIcon name="whatsapp" /><span>Falar com a equipe</span>
      </a>
    </div>
  </header>;
}
