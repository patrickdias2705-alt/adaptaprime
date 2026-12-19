"use client";

import { useRef, useState } from "react";
import { ProductModelViewer } from "@/components/ui/ProductModelViewer";
import { StoreIcon } from "./StoreIcon";
import type { Product } from "@/lib/products";

type Props = {
  name: string;
  src: string;
  variant?: Product["modelVariant"];
};

export function Product3DButton({ name, src, variant }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="product-3d-button"
        aria-label={`Ver em 3D — ${name}`}
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        <StoreIcon name="cube" /> Ver em 3D
      </button>
      <dialog
        className="product-3d-dialog"
        aria-label={`Modelo 3D interativo — ${name}`}
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <button
          type="button"
          className="product-3d-close"
          aria-label="Fechar modelo 3D"
          onClick={() => dialog.current?.close()}
        >
          <StoreIcon name="close" />
        </button>
        {open && <ProductModelViewer name={name} src={src} variant={variant} inDialog />}
      </dialog>
    </>
  );
}
