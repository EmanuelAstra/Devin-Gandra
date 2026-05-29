"use client";

import Link from "next/link";
import Image from "next/image";
import { ProductCard } from "@/components/product-card";
import { categories, getFeaturedProducts } from "@/lib/products";

const benefits = [
  {
    icon: "🏭",
    title: "Fabricação Nacional",
    description: "Produtos fabricados no Brasil com matéria-prima de alta qualidade e controle rigoroso.",
  },
  {
    icon: "🛡️",
    title: "Garantia de Fábrica",
    description: "Até 5 anos de garantia em toda a linha de calhas e produtos de PVC.",
  },
  {
    icon: "🚚",
    title: "Entrega para Todo Brasil",
    description: "Rede logística nacional com entregas rápidas e frete competitivo.",
  },
  {
    icon: "📞",
    title: "Suporte Técnico",
    description: "Equipe especializada para orientação na escolha e instalação dos produtos.",
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="glass rounded-[36px] p-10 md:p-16">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <span className="brand-chip">Loja Oficial Astra</span>
                <h1 className="mt-6 text-4xl font-bold leading-tight tracking-[-0.04em] md:text-6xl">
                  Soluções completas em{" "}
                  <span className="bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] bg-clip-text text-transparent">
                    água e esgoto
                  </span>
                </h1>
                <p className="mt-6 max-w-lg text-base leading-7 text-[var(--muted)] md:text-lg">
                  Calhas, tubos, conexões, caixas d&apos;água e acessórios sanitários com a qualidade
                  e a confiança da marca Astra.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/produtos" className="brand-button-primary gap-2">
                    Ver Produtos
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                  <Link href="/contato" className="brand-button-secondary">
                    Fale Conosco
                  </Link>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="rounded-3xl border border-[var(--border)] bg-white/94 p-8 shadow-lg">
                  <Image
                    src="/astra-logo.png"
                    alt="Astra S/A"
                    width={361}
                    height={139}
                    priority
                    className="h-auto w-[260px] md:w-[320px]"
                  />
                  <p className="mt-4 text-center text-sm font-semibold text-[var(--muted)]">
                    Desde 1951 cuidando da água no Brasil
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="brand-chip">Categorias</span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] md:text-4xl">
              Navegue por Categoria
            </h2>
            <p className="mt-3 text-base text-[var(--muted)]">
              Encontre exatamente o que você precisa para sua obra ou reforma.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Link key={cat.slug} href={`/produtos?categoria=${cat.slug}`}>
                <div className="category-card">
                  <span className="text-4xl">{cat.icon}</span>
                  <h3 className="mt-3 text-lg font-semibold text-[var(--foreground)]">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">{cat.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="brand-chip">Destaques</span>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] md:text-4xl">
                Produtos em Destaque
              </h2>
            </div>
            <Link
              href="/produtos"
              className="brand-button-secondary gap-2"
            >
              Ver Todos
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="section-card rounded-[30px] p-8 md:p-12">
            <div className="text-center">
              <span className="brand-chip">Por que Astra?</span>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] md:text-4xl">
                Qualidade que Você Confia
              </h2>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="text-center">
                  <span className="text-4xl">{benefit.icon}</span>
                  <h3 className="mt-3 text-base font-semibold text-[var(--foreground)]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="glass rounded-[36px] p-10 text-center md:p-16">
            <h2 className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">
              Precisa de ajuda para escolher?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[var(--muted)]">
              Nossa equipe técnica está pronta para ajudar você a encontrar os produtos ideais
              para o seu projeto. Entre em contato!
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contato" className="brand-button-primary gap-2">
                Falar com um Especialista
              </Link>
              <Link href="/produtos" className="brand-button-secondary gap-2">
                Explorar Produtos
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
