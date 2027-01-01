"use client";

import { useEffect, useRef, useState } from "react";

export function ProductFilm() {
  const player = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const manualPlay = useRef<boolean | null>(null);

  useEffect(() => {
    const video = player.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const phone = matchMedia("(max-width: 700px)");
    let inView = true;
    function refresh() {
      if (!inView || document.hidden || !(manualPlay.current ?? !reduce.matches)) {
        video.pause();
        return;
      }
      video.muted = true;
      video.play().catch(() => setPlaying(false));
    }
    function resize() {
      video.load();
      refresh();
    }
    function motionChanged() {
      manualPlay.current = null;
      if (reduce.matches) setReady(false);
      refresh();
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      refresh();
    });
    observer.observe(video);
    phone.addEventListener("change", resize);
    reduce.addEventListener("change", motionChanged);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      observer.disconnect();
      phone.removeEventListener("change", resize);
      reduce.removeEventListener("change", motionChanged);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return <div className="product-film">
    <video ref={player} loop playsInline muted preload="none" aria-hidden="true"
      data-ready={ready || undefined}
      onPlaying={() => { setReady(true); setPlaying(true); }}
      onPause={() => setPlaying(false)}
      onEmptied={() => { setReady(false); setPlaying(false); }}
      onError={() => { setReady(false); setPlaying(false); }}>
      <source src="/media/vitrine-mobile.mp4" media="(max-width: 700px)" type="video/mp4" />
      <source src="/media/vitrine.mp4" type="video/mp4" />
    </video>
    <button type="button" aria-label={playing ? "Pausar vídeo dos produtos" : "Reproduzir vídeo dos produtos"}
      onClick={() => {
        const video = player.current!;
        manualPlay.current = video.paused;
        if (!manualPlay.current) video.pause();
        else video.play().catch(() => setPlaying(false));
      }}>
      <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="currentColor">
        <path d={playing ? "M5 3h3.5v14H5zm6.5 0H15v14h-3.5z" : "M5 3v14l12-7z"} />
      </svg>
    </button>
  </div>;
}
