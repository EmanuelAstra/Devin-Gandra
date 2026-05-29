"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/products";

export default function CarrinhoPage() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <section className="px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="glass rounded-[36px] p-12">
            <span className="text-6xl">🛒</span>
            <h1 className="mt-6 text-3xl font-bold tracking-[-0.03em]">
              Seu carrinho está vazio
            </h1>
            <p className="mt-3 text-base text-[var(--muted)]">
              Adicione produtos ao carrinho para continuar comprando.
            </p>
            <Link href="/produtos" className="brand-button-primary mt-8 inline-flex gap-2">
              Explorar Produtos
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <span className="brand-chip">Carrinho</span>
        <h1 className="mt-4 text-3xl font-bold tracking-[-0.03em] md:text-4xl">
          Seu Carrinho
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* Items */}
          <div className="flex flex-col gap-4">
            {items.map((item) => (
              <div
                key={item.product.slug}
                className="section-card flex flex-col gap-4 rounded-[22px] p-5 sm:flex-row sm:items-center"
              >
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-3xl">
                  {item.product.category === "calhas-e-rufos" && "🏠"}
                  {item.product.category === "tubos-e-conexoes" && "🔧"}
                  {item.product.category === "caixas-dagua" && "💧"}
                  {item.product.category === "acessorios-sanitarios" && "🚿"}
                  {item.product.category === "ralos-e-grelhas" && "🔩"}
                  {item.product.category === "torneiras-e-registros" && "🚰"}
                </div>

                <div className="flex-1">
                  <Link
                    href={`/produtos/${item.product.slug}`}
                    className="text-base font-semibold text-[var(--foreground)] hover:text-[var(--primary)]"
                  >
                    {item.product.name}
                  </Link>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {formatPrice(item.product.price)} un.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center rounded-xl border border-[var(--border)]">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.product.slug, item.quantity - 1)
                      }
                      className="px-3 py-2 text-sm font-bold text-[var(--muted)] hover:text-[var(--primary)]"
                    >
                      −
                    </button>
                    <span className="min-w-[2rem] text-center text-sm font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.product.slug, item.quantity + 1)
                      }
                      className="px-3 py-2 text-sm font-bold text-[var(--muted)] hover:text-[var(--primary)]"
                    >
                      +
                    </button>
                  </div>

                  <p className="min-w-[80px] text-right text-base font-bold text-[var(--primary)]">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeItem(item.product.slug)}
                    className="rounded-lg p-2 text-[var(--muted)] transition-colors hover:bg-[var(--secondary-soft)] hover:text-[var(--secondary)]"
                    aria-label="Remover"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="glass h-fit rounded-[22px] p-6">
            <h2 className="text-lg font-bold text-[var(--foreground)]">
              Resumo do Pedido
            </h2>

            <div className="mt-6 flex flex-col gap-3">
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Subtotal</span>
                <span className="font-semibold">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Frete</span>
                <span className="font-semibold text-green-600">A calcular</span>
              </div>
              <div className="brand-divider my-2" />
              <div className="flex justify-between">
                <span className="text-base font-bold">Total</span>
                <span className="text-xl font-bold text-[var(--primary)]">
                  {formatPrice(totalPrice)}
                </span>
              </div>
              <p className="text-xs text-[var(--muted)]">
                ou 3x de {formatPrice(totalPrice / 3)} sem juros
              </p>
            </div>

            <button
              type="button"
              className="brand-button-primary mt-6 w-full"
              onClick={() => alert("Funcionalidade de checkout será implementada em breve!")}
            >
              Finalizar Compra
            </button>

            <button
              type="button"
              onClick={clearCart}
              className="mt-3 w-full text-center text-sm font-semibold text-[var(--muted)] transition-colors hover:text-[var(--secondary)]"
            >
              Limpar Carrinho
            </button>

            <Link
              href="/produtos"
              className="brand-button-secondary mt-4 w-full text-center"
            >
              Continuar Comprando
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
