import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { CartButton } from "@/components/catalog/Cart";
import { BrandLogo } from "./BrandLogo";
import { StoreIcon } from "@/components/catalog/StoreIcon";
import { getWhatsAppUrl } from "@/lib/site-config";

function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  window.addEventListener("popstate", notify);
  return () => {
    window.removeEventListener("hashchange", notify);
    window.removeEventListener("popstate", notify);
  };
}

export function StoreHeader() {
  const path = usePathname();
  const storefront = path === "/" || path === "/black-friday" || path.startsWith("/ofertas/");
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => "");
  const showOffers = storefront && (path !== "/" || hash === "#ofertas");
  return <header className="store-header">
    <div className="store-strip"><StoreIcon name="truck" /><span><b>Frete grátis</b> para todo o Brasil nos lotes em oferta</span></div>
    <div className="store-wrap store-nav">
      <BrandLogo priority />
      <nav aria-label="Menu principal">
        {path === "/" ? <a href="#produtos" aria-current={!showOffers ? "page" : undefined}>Produtos</a>
          : <Link href="/produtos" prefetch={false} aria-current={path.startsWith("/produtos") ? "page" : undefined}>Produtos</Link>}
        <a href={storefront ? "#ofertas" : "/#ofertas"} aria-current={showOffers ? "page" : undefined}>Ofertas</a>
        <Link href="/sobre" prefetch={false} aria-current={path === "/sobre" ? "page" : undefined}>Sobre nós</Link>
        <Link href={storefront ? "#duvidas" : "/#duvidas"}>Dúvidas</Link>
      </nav>
      <div className="store-tools">
        <a className="store-contact" aria-label="Falar com a equipe pelo WhatsApp" href={getWhatsAppUrl()} data-whatsapp-cta="true" data-lead-stage="discovery" data-lead-source="Cabeçalho" rel="noreferrer">
          <StoreIcon name="whatsapp" /><span>Falar com a equipe</span>
        </a>
        <CartButton />
      </div>
    </div>
  </header>;
}
