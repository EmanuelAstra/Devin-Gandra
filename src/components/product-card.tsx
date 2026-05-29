"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatPrice, type Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  return (
    <div className="product-card flex flex-col">
      <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-[var(--primary-soft)] to-white p-6">
        {product.badge && (
          <span className={`brand-badge absolute left-3 top-6 ${
            product.badge === "Promoção" || product.badge === "Oferta"
              ? "brand-badge-secondary"
              : "brand-badge-primary"
          }`}>
            {product.badge}
          </span>
        )}
        <div className="text-5xl opacity-40">
          {product.category === "calhas-e-rufos" && "🏠"}
          {product.category === "tubos-e-conexoes" && "🔧"}
          {product.category === "caixas-dagua" && "💧"}
          {product.category === "acessorios-sanitarios" && "🚿"}
          {product.category === "ralos-e-grelhas" && "🔩"}
          {product.category === "torneiras-e-registros" && "🚰"}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <Link href={`/produtos/${product.slug}`} className="group">
          <h3 className="text-base font-semibold leading-tight text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)]">
            {product.name}
          </h3>
        </Link>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">
          {product.description}
        </p>

        <div className="mt-4">
          {product.originalPrice && (
            <p className="text-xs text-[var(--muted)] line-through">
              {formatPrice(product.originalPrice)}
            </p>
          )}
          <p className="text-xl font-bold text-[var(--primary)]">
            {formatPrice(product.price)}
          </p>
          <p className="text-xs text-[var(--muted)]">
            ou 3x de {formatPrice(product.price / 3)} sem juros
          </p>
        </div>

        <button
          type="button"
          onClick={() => addItem(product)}
          className="brand-button-primary mt-4 w-full gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="8" cy="21" r="1" />
            <circle cx="19" cy="21" r="1" />
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
          </svg>
          Adicionar ao Carrinho
        </button>
      </div>
    </div>
  );
}
