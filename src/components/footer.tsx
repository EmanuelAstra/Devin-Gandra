import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--border)] bg-white/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="rounded-xl border border-[var(--border)] bg-white/94 p-3 shadow-sm inline-block">
              <Image
                src="/astra-logo.png"
                alt="Astra"
                width={361}
                height={139}
                className="h-auto w-[100px]"
              />
            </div>
            <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
              Líder em soluções para água e esgoto. Qualidade, inovação e
              compromisso com o Brasil há décadas.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--foreground)]">
              Produtos
            </h4>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <Link
                  href="/produtos?categoria=calhas-e-rufos"
                  className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--primary)]"
                >
                  Calhas e Rufos
                </Link>
              </li>
              <li>
                <Link
                  href="/produtos?categoria=tubos-e-conexoes"
                  className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--primary)]"
                >
                  Tubos e Conexões
                </Link>
              </li>
              <li>
                <Link
                  href="/produtos?categoria=caixas-dagua"
                  className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--primary)]"
                >
                  Caixas d&apos;Água
                </Link>
              </li>
              <li>
                <Link
                  href="/produtos?categoria=acessorios-sanitarios"
                  className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--primary)]"
                >
                  Acessórios Sanitários
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--foreground)]">
              Institucional
            </h4>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <Link
                  href="/sobre"
                  className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--primary)]"
                >
                  Sobre a Astra
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--primary)]"
                >
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--foreground)]">
              Contato
            </h4>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-[var(--muted)]">
              <li>contato@astra-sa.com.br</li>
              <li>(11) 4133-9800</li>
              <li>Jundiaí - SP, Brasil</li>
            </ul>
          </div>
        </div>

        <div className="brand-divider mt-10" />

        <div className="mt-6 flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-[var(--muted)]">
            &copy; {new Date().getFullYear()} Astra S/A Indústria e Comércio. Todos os direitos reservados.
          </p>
          <div className="flex gap-4">
            <span className="text-xs text-[var(--muted)]">Política de Privacidade</span>
            <span className="text-xs text-[var(--muted)]">Termos de Uso</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
