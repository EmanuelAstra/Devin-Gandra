"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useCart } from "@/lib/cart-context";
import {
  getProductBySlug,
  getProductsByCategory,
  formatPrice,
  categories,
} from "@/lib/products";
import { ProductCard } from "@/components/product-card";

type Props = {
  params: Promise<{ slug: string }>;
};

export default function ProductDetailPage({ params }: Props) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  const { addItem } = useCart();

  if (!product) {
    notFound();
  }

  const categoryName =
    categories.find((c) => c.slug === product.category)?.name || product.category;

  const related = getProductsByCategory(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[var(--muted)]">
          <Link href="/" className="hover:text-[var(--primary)]">
            Início
          </Link>
          <span>/</span>
          <Link href="/produtos" className="hover:text-[var(--primary)]">
            Produtos
          </Link>
          <span>/</span>
          <Link
            href={`/produtos?categoria=${product.category}`}
            className="hover:text-[var(--primary)]"
          >
            {categoryName}
          </Link>
          <span>/</span>
          <span className="text-[var(--foreground)]">{product.name}</span>
        </nav>

        {/* Product detail */}
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          {/* Image */}
          <div className="section-card flex items-center justify-center rounded-[30px] p-12">
            <div className="relative">
              {product.badge && (
                <span
                  className={`brand-badge absolute -left-2 top-2 ${
                    product.badge === "Promoção" || product.badge === "Oferta"
                      ? "brand-badge-secondary"
                      : "brand-badge-primary"
                  }`}
                >
                  {product.badge}
                </span>
              )}
              <div className="text-[120px] opacity-30">
                {product.category === "calhas-e-rufos" && "🏠"}
                {product.category === "tubos-e-conexoes" && "🔧"}
                {product.category === "caixas-dagua" && "💧"}
                {product.category === "acessorios-sanitarios" && "🚿"}
                {product.category === "ralos-e-grelhas" && "🔩"}
                {product.category === "torneiras-e-registros" && "🚰"}
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <span className="brand-chip w-fit">{categoryName}</span>
            <h1 className="mt-4 text-3xl font-bold tracking-[-0.03em] md:text-4xl">
              {product.name}
            </h1>

            <div className="mt-6">
              {product.originalPrice && (
                <p className="text-sm text-[var(--muted)] line-through">
                  {formatPrice(product.originalPrice)}
                </p>
              )}
              <p className="text-3xl font-bold text-[var(--primary)]">
                {formatPrice(product.price)}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                ou 3x de {formatPrice(product.price / 3)} sem juros no cartão
              </p>
            </div>

            <p className="mt-6 text-base leading-7 text-[var(--muted)]">
              {product.longDescription}
            </p>

            {/* Specs */}
            <div className="mt-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--foreground)]">
                Especificações
              </h3>
              <div className="mt-4 grid gap-3">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--primary-soft)] px-4 py-3"
                  >
                    <span className="text-sm font-semibold text-[var(--foreground)]">
                      {key}
                    </span>
                    <span className="text-sm text-[var(--muted)]">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => addItem(product)}
                className="brand-button-primary flex-1 gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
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
              <Link href="/carrinho" className="brand-button-secondary flex-1 text-center">
                Ir para o Carrinho
              </Link>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold tracking-[-0.03em]">
              Produtos Relacionados
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
