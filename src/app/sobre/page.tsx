import Image from "next/image";
import Link from "next/link";

const timeline = [
  { year: "1951", text: "Fundação da Astra S/A Indústria e Comércio em Jundiaí, SP." },
  { year: "1970", text: "Expansão da linha de produtos com tubos e conexões em PVC." },
  { year: "1990", text: "Lançamento da linha Aquapluv de calhas pluviais em PVC." },
  { year: "2005", text: "Consolidação como líder nacional em soluções para água e esgoto." },
  { year: "2015", text: "Certificações ambientais e novas linhas sustentáveis." },
  { year: "2024", text: "Inovação digital e expansão do e-commerce direto ao consumidor." },
];

const values = [
  {
    icon: "🎯",
    title: "Missão",
    text: "Oferecer soluções completas e inovadoras para o manejo da água, com qualidade, acessibilidade e responsabilidade ambiental.",
  },
  {
    icon: "👁️",
    title: "Visão",
    text: "Ser referência nacional e internacional em produtos e serviços para infraestrutura hidráulica, reconhecida pela excelência e sustentabilidade.",
  },
  {
    icon: "💎",
    title: "Valores",
    text: "Qualidade, inovação, sustentabilidade, respeito ao cliente, ética e compromisso com o desenvolvimento do Brasil.",
  },
];

export default function SobrePage() {
  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="glass rounded-[36px] p-10 md:p-16">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="brand-chip">Institucional</span>
              <h1 className="mt-6 text-3xl font-bold leading-tight tracking-[-0.04em] md:text-5xl">
                Sobre a{" "}
                <span className="bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] bg-clip-text text-transparent">
                  Astra S/A
                </span>
              </h1>
              <p className="mt-6 text-base leading-7 text-[var(--muted)] md:text-lg">
                Há mais de 70 anos, a Astra é sinônimo de qualidade e inovação em soluções
                para água e esgoto no Brasil. Com sede em Jundiaí (SP), somos referência
                nacional em calhas, tubos, conexões, caixas d&apos;água e acessórios sanitários.
              </p>
            </div>
            <div className="flex items-center justify-center">
              <div className="rounded-3xl border border-[var(--border)] bg-white/94 p-8 shadow-lg">
                <Image
                  src="/astra-logo.png"
                  alt="Astra S/A"
                  width={361}
                  height={139}
                  className="h-auto w-[240px]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="section-card rounded-[22px] p-6">
              <span className="text-3xl">{v.icon}</span>
              <h3 className="mt-3 text-lg font-bold text-[var(--foreground)]">{v.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{v.text}</p>
            </div>
          ))}
        </div>

        {/* Numbers */}
        <div className="mt-16 section-card rounded-[30px] p-8 md:p-12">
          <h2 className="text-center text-2xl font-bold tracking-[-0.03em] md:text-3xl">
            Astra em Números
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: "70+", label: "Anos de Mercado" },
              { value: "5.000+", label: "Produtos no Catálogo" },
              { value: "100k+", label: "Pontos de Venda" },
              { value: "26", label: "Estados Atendidos" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl font-bold text-[var(--primary)]">{stat.value}</p>
                <p className="mt-2 text-sm font-semibold text-[var(--muted)]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-16">
          <h2 className="text-center text-2xl font-bold tracking-[-0.03em] md:text-3xl">
            Nossa Trajetória
          </h2>
          <div className="mt-10 flex flex-col gap-6">
            {timeline.map((item) => (
              <div
                key={item.year}
                className="flex items-start gap-6 rounded-[22px] border border-[var(--border)] bg-white p-6"
              >
                <span className="shrink-0 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--primary-strong)] px-4 py-2 text-lg font-bold text-white shadow-md">
                  {item.year}
                </span>
                <p className="text-base leading-7 text-[var(--muted)]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold tracking-[-0.03em]">
            Conheça nossos produtos
          </h2>
          <p className="mt-3 text-base text-[var(--muted)]">
            Explore nosso catálogo completo e encontre a solução ideal para o seu projeto.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/produtos" className="brand-button-primary">
              Ver Catálogo
            </Link>
            <Link href="/contato" className="brand-button-secondary">
              Fale Conosco
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
