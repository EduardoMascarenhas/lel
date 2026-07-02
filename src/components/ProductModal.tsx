"use client";

import { useEffect } from "react";
import Image from "next/image";
import type { Product } from "@/lib/types";

const priceFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export default function ProductModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-xl bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-zinc-500 shadow-sm hover:bg-zinc-100"
        >
          ✕
        </button>

        <div className="relative h-72 w-full shrink-0 bg-zinc-50">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="512px"
            className="object-contain"
          />
        </div>

        <div className="flex flex-col overflow-y-auto p-5">
          <h3 className="text-xl font-bold text-zinc-900">{product.name}</h3>
          <p className="mt-2 text-sm text-zinc-600">{product.description}</p>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-brand-navy">
              {priceFormatter.format(product.price)}
            </span>
            <span className="text-sm text-zinc-400">/ {product.unit}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
