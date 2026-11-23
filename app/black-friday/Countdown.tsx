"use client";

import { useEffect, useState } from "react";
import styles from "./BlackFriday.module.css";

// Real end of the offer (same date as the Google Ads campaign end); never reset it to fake urgency.
export const OFFER_END = new Date("2026-11-30T23:59:59-03:00");

const units = [
  ["dias", 86_400_000],
  ["horas", 3_600_000],
  ["min", 60_000],
  ["seg", 1_000],
] as const;

export function split(ms: number) {
  let rest = Math.max(0, ms);
  return units.map(([label, size]) => {
    const value = Math.floor(rest / size);
    rest -= value * size;
    return [label, value] as const;
  });
}

export function Countdown() {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setLeft(OFFER_END.getTime() - Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (left !== null && left <= 0) {
    return <p className={styles.countdown} role="status">As ofertas de Black Friday foram encerradas.</p>;
  }

  return (
    <div className={styles.countdown} role="timer" aria-live="off">
      <p>
        <strong>Black Friday acabando</strong>
        <span className={styles.longText}>Estoque limitado: as ofertas terminam em 30/11 às 23h59 ou quando o lote acabar.</span>
      </p>
      <div className={styles.clock} aria-label="Tempo restante">
        {split(left ?? 0).map(([label, value]) => (
          <span key={label}>
            <b>{left === null ? "--" : String(value).padStart(2, "0")}</b>
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
