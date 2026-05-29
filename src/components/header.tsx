"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/cart-context";

export function Header() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-[var(--border)] bg-white/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="rounded-xl border border-[var(--border)] bg-white/94 p-2 shadow-sm">
            <Image
              src="/astra-logo.png"
              alt="Astra"
              width={361}
              height={139}
              priority
              className="h-auto w-[120px]"
            />
          </div>
          <span className="hidden text-xs font-bold uppercase tracking-[0.2em] text-[var(--primary)] sm:block">
            Loja
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
          >
            Início
          </Link>
          <Link
            href="/produtos"
            className="text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
          >
            Produtos
          </Link>
          <Link
            href="/sobre"
            className="text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
          >
            Sobre
          </Link>
          <Link
            href="/contato"
            className="text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
          >
            Contato
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/carrinho"
            className="relative flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/92 px-4 py-2 text-sm font-semibold transition-all hover:border-[var(--primary)] hover:text-[var(--primary)]"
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
            Carrinho
            {totalItems > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--secondary)] text-[10px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            className="flex items-center justify-center rounded-lg border border-[var(--border)] p-2 md:hidden"
            aria-label="Menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
