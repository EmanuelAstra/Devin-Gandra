"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { ProductCard } from "@/components/product-card";
import { categories, products, getProductsByCategory } from "@/lib/products";

function ProductsContent() {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("categoria") || "";

  const filtered = activeCategory
    ? getProductsByCategory(activeCategory)
    : products;

  const activeCategoryName = categories.find(
    (c) => c.slug === activeCategory
  )?.name;

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div>
          <span className="brand-chip">Catálogo</span>
          <h1 className="mt-4 text-3xl font-bold tracking-[-0.03em] md:text-5xl">
            {activeCategoryName || "Todos os Produtos"}
          </h1>
          <p className="mt-3 text-base text-[var(--muted)]">
            {filtered.length} produto{filtered.length !== 1 ? "s" : ""} encontrado
            {filtered.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Category filters */}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/produtos"
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
              !activeCategory
                ? "border-transparent bg-gradient-to-r from-[var(--primary)] to-[var(--primary-strong)] text-white shadow-md"
                : "border-[var(--border)] bg-white/92 text-[var(--foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
            }`}
          >
            Todos
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/produtos?categoria=${cat.slug}`}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
                activeCategory === cat.slug
                  ? "border-transparent bg-gradient-to-r from-[var(--primary)] to-[var(--primary-strong)] text-white shadow-md"
                  : "border-[var(--border)] bg-white/92 text-[var(--foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
              }`}
            >
              {cat.icon} {cat.name}
            </Link>
          ))}
        </div>

        {/* Product grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-16 text-center">
            <p className="text-lg text-[var(--muted)]">
              Nenhum produto encontrado nesta categoria.
            </p>
            <Link href="/produtos" className="brand-button-primary mt-6 inline-flex">
              Ver Todos os Produtos
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default function ProdutosPage() {
  return (
    <Suspense
      fallback={
        <div className="px-6 py-12">
          <div className="mx-auto max-w-7xl">
            <p className="text-[var(--muted)]">Carregando produtos...</p>
          </div>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
