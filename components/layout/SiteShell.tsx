"use client";

import { usePathname } from "next/navigation";
import { LeadClickTracker } from "@/components/analytics/LeadClickTracker";
import { GoogleMeasurement } from "@/components/analytics/GoogleMeasurement";
import { WebVitalsReporter } from "@/components/analytics/WebVitalsReporter";
import { Footer } from "./Footer";
import { StoreHeader } from "./StoreHeader";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/crm" || pathname.startsWith("/crm/")) return <>{children}</>;
  return (
    <div className="public-store">
      <a className="skip-link" href="#conteudo-principal">Pular para o conteúdo</a>
      <StoreHeader />
      <main id="conteudo-principal">{children}</main>
      <Footer />
      <GoogleMeasurement />
      <LeadClickTracker />
      <WebVitalsReporter />
    </div>
  );
}
