"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";

const viewerScriptId = "adapta-model-viewer-runtime-4-3-1";
const modelSrc = "/models/adapta-prime-symbol.glb";
type Viewer = HTMLElement & {
  turntableRotation: number;
  resetTurntableRotation: (yaw: number) => void;
};

type BrandLogo3DProps = {
  className?: string;
  loading?: "lazy" | "eager";
};

export function BrandLogo3D({ className = "", loading = "lazy" }: BrandLogo3DProps) {
  const viewerRef = useRef<Viewer>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;

    let started = false;
    let frame = 0;
    let visible = false;
    let rendered = false;
    let initialTime: number | undefined;
    const stage = viewer.parentElement;
    if (!stage) return;
    const animate = (time: number) => {
      initialTime ??= time;
      const t = Math.min((time - initialTime) / 4800, 1);
      // A small turn keeps the front of the mark legible throughout.
      viewer.resetTurntableRotation(-0.56 * Math.sin(Math.PI * t) ** 2);
      if (t < 1) frame = requestAnimationFrame(animate);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      if (rendered) viewer.resetTurntableRotation(0);
    };
    const onRendered = () => {
      rendered = true;
      setReady(true);
      if (visible && !reduced.matches) frame = requestAnimationFrame(animate);
    };
    const onError = () => {
      cancelAnimationFrame(frame);
      rendered = false;
      setReady(false);
    };
    const start = () => {
      if (started || !visible || reduced.matches) return;
      started = true;
      preload(modelSrc, { as: "fetch", crossOrigin: "anonymous" });
      if (!customElements.get("model-viewer") && !document.getElementById(viewerScriptId)) {
        const script = document.createElement("script");
        script.id = viewerScriptId;
        script.type = "module";
        script.src = "/vendor/model-viewer/model-viewer.min.js?v=4.3.1-complete";
        script.onerror = () => script.remove();
        document.head.appendChild(script);
      }
      viewer.setAttribute("src", modelSrc);
    };
    const updateMotion = () => {
      if (reduced.matches || !visible) stop();
      else start();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateMotion();
    });
    let target = 0;
    const follow = () => {
      const delta = target - viewer.turntableRotation;
      if (Math.abs(delta) < 0.002) {
        viewer.resetTurntableRotation(target);
        return;
      }
      viewer.resetTurntableRotation(viewer.turntableRotation + 0.18 * delta);
      frame = requestAnimationFrame(follow);
    };
    const onPointer = (event: PointerEvent) => {
      if (!rendered || reduced.matches || !visible || event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      const rect = stage.getBoundingClientRect();
      target = event.type === "pointerleave" ? 0 : ((event.clientX - rect.left) / rect.width - 1) * 0.62;
      frame = requestAnimationFrame(follow);
    };

    viewer.addEventListener("poster-dismissed", onRendered);
    viewer.addEventListener("error", onError);
    stage.addEventListener("pointermove", onPointer);
    stage.addEventListener("pointerleave", onPointer);
    reduced.addEventListener("change", updateMotion);
    observer.observe(stage);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", updateMotion);
      stage.removeEventListener("pointermove", onPointer);
      stage.removeEventListener("pointerleave", onPointer);
      viewer.removeEventListener("poster-dismissed", onRendered);
      viewer.removeEventListener("error", onError);
    };
  }, []);

  return (
    <div className={`brand-logo-3d${ready ? " is-loaded" : ""} ${className}`} role="img" aria-label="Símbolo da Adapta Prime em 3D">
      <Image src="/brand/adapta-prime-symbol-3d.webp" width={768} height={768}
        alt="" preload={loading === "eager"} />
      <model-viewer
        ref={viewerRef}
        aria-hidden="true"
        alt=""
        loading={loading}
        reveal="auto"
        interaction-prompt="none"
        shadow-intensity="0"
        exposure="1.1"
        environment-image="neutral"
        camera-orbit="-18deg 82deg 140%"
        field-of-view="30deg"
      />
    </div>
  );
}
