"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { consentKey, consentReadyEvent, gtmId, parseConsent, preferencesEvent, type ConsentChoice } from "@/lib/measurement";
import { reportPage, restoreMeasurementConsent, saveMeasurementConsent } from "@/lib/measurement-runtime";
import { StoreIcon } from "@/components/catalog/StoreIcon";
import styles from "./GoogleMeasurement.module.css";

export function GoogleMeasurement() {
  const pathname = usePathname();
  const [notice, setNotice] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setNotice(!restoreMeasurementConsent()));
    const ready = () => reportPage(window.location.pathname);
    const preferences = () => {
      const choice = restoreMeasurementConsent();
      setAnalytics(choice?.analytics ?? false);
      setAdvertising(choice?.advertising ?? false);
      dialog.current?.showModal();
    };
    const storage = (event: StorageEvent) => {
      if (event.key !== consentKey && event.key !== null) return;
      // Use the incoming value, including a deletion, rather than an older cookie.
      const choice = parseConsent(event.newValue);
      saveMeasurementConsent(choice);
      dialog.current?.close();
      setNotice(!choice);
    };
    window.addEventListener("storage", storage);
    window.addEventListener(consentReadyEvent, ready);
    window.addEventListener(preferencesEvent, preferences);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", storage);
      window.removeEventListener(consentReadyEvent, ready);
      window.removeEventListener(preferencesEvent, preferences);
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => reportPage(pathname), 0);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  function save(allowAnalytics: boolean, allowAdvertising: boolean) {
    const choice: ConsentChoice = { version: 1, analytics: allowAnalytics, advertising: allowAdvertising, updatedAt: Date.now() };
    saveMeasurementConsent(choice);
    dialog.current?.close();
    setNotice(false);
    // Native consent updates are applied at the end of the GTM tag's current event.
    window.setTimeout(() => reportPage(pathname), 0);
  }

  if (!gtmId) return null;
  return <>
    {notice && (
      <section className={styles.bar} aria-labelledby="cookie-notice" data-consent-panel="true">
        <span className={styles.symbol}><StoreIcon name="privacy" /></span>
        <div>
          <h2 id="cookie-notice">Cookies e privacidade</h2>
          <p>Usamos cookies opcionais para medir visitas e o desempenho dos anúncios.{" "}
            <Link href="/politica-de-privacidade#cookies">Saiba mais</Link>
          </p>
        </div>
        <div className={styles.actions}>
          <button type="button" className={styles.customize} aria-haspopup="dialog" onClick={openPreferences}>
            <StoreIcon name="settings" /> Personalizar
          </button>
          <button type="button" onClick={() => save(false, false)}>Recusar</button>
          <button type="button" className={styles.primary} onClick={() => save(true, true)}>Aceitar</button>
        </div>
      </section>
    )}

    <dialog ref={dialog} className={styles.panel} aria-labelledby="privacy-preferences-title"
      aria-describedby="privacy-preferences-description"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className={styles.content}>
        <header>
          <span className={styles.symbol}><StoreIcon name="privacy" /></span>
          <button className={styles.close} type="button" aria-label="Fechar sem salvar" onClick={() => dialog.current?.close()}>
            <StoreIcon name="close" />
          </button>
        </header>
        <h2 id="privacy-preferences-title">Preferências de cookies</h2>
        <p id="privacy-preferences-description">
          Escolha quais cookies opcionais podemos usar. Você pode mudar de ideia a qualquer momento pelo rodapé.
        </p>
        <div className={styles.choices}>
          <div>
            <div>Essenciais<small>Mantêm o site funcionando e guardam suas escolhas.</small></div>
            <span className={styles.always}>Sempre ativos</span>
          </div>
          <label>
            <span>Estatísticas<small>Medem visitas, interesse em produtos e velocidade das páginas.</small></span>
            <input type="checkbox" role="switch" checked={analytics} onChange={e => setAnalytics(e.target.checked)} />
          </label>
          <label>
            <span>Medição de anúncios<small>Registra cliques de contato vindos de campanhas, sem personalizar anúncios.</small></span>
            <input type="checkbox" role="switch" checked={advertising} onChange={e => setAdvertising(e.target.checked)} />
          </label>
        </div>
        <div className={styles.links}>
          <Link className={styles.policy} href="/politica-de-privacidade#cookies" onClick={() => dialog.current?.close()}>
            Política de Privacidade
          </Link>
          <button type="button" onClick={() => save(true, true)}>Aceitar opcionais</button>
        </div>
        <div className={styles.actions}>
          <button type="button" onClick={() => save(false, false)}>Recusar opcionais</button>
          <button type="button" className={styles.primary} onClick={() => save(analytics, advertising)}>Salvar escolhas</button>
        </div>
      </div>
    </dialog>
  </>;
}

function openPreferences() {
  window.dispatchEvent(new Event(preferencesEvent));
}

export function MeasurementPreferencesButton() {
  if (!gtmId) return null;
  return <button type="button" aria-haspopup="dialog" className={styles.preferences} onClick={openPreferences}>
    Preferências de cookies
  </button>;
}
