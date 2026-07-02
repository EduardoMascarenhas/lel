import Image from "next/image";
import type { Product } from "@/lib/types";

const priceFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export default function ProductCard({
  product,
  onSelect,
}: {
  product: Product;
  onSelect: (product: Product) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(product)}
      className="flex flex-col rounded-xl border border-zinc-200 bg-white p-4 text-left shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative mb-3 aspect-square w-full overflow-hidden rounded-lg bg-zinc-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-contain"
        />
      </div>
      <h3 className="font-semibold text-zinc-900">{product.name}</h3>
      <p className="mt-1 flex-1 text-sm text-zinc-500">{product.description}</p>
      <div className="mt-3 flex items-baseline justify-between">
        <span className="text-lg font-bold text-brand-navy">
          {priceFormatter.format(product.price)}
        </span>
        <span className="text-xs text-zinc-400">/ {product.unit}</span>
      </div>
    </button>
  );
}
