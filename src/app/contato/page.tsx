"use client";

import { useState, type FormEvent } from "react";

export default function ContatoPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <span className="brand-chip">Contato</span>
        <h1 className="mt-4 text-3xl font-bold tracking-[-0.03em] md:text-5xl">
          Fale Conosco
        </h1>
        <p className="mt-3 max-w-xl text-base text-[var(--muted)]">
          Tem dúvidas sobre nossos produtos ou precisa de orientação técnica?
          Entre em contato e nossa equipe responderá o mais breve possível.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_400px]">
          {/* Form */}
          <div className="section-card rounded-[30px] p-8">
            {sent ? (
              <div className="flex flex-col items-center py-12 text-center">
                <span className="text-5xl">📨</span>
                <h2 className="mt-4 text-2xl font-bold">Mensagem Enviada!</h2>
                <p className="mt-3 text-sm text-[var(--muted)]">
                  Obrigado pelo contato. Retornaremos em até 24h úteis.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="brand-button-secondary mt-6"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
                      Nome
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Seu nome completo"
                      className="brand-input"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
                      E-mail
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="seu@email.com"
                      className="brand-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    placeholder="(11) 99999-9999"
                    className="brand-input"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
                    Assunto
                  </label>
                  <select className="brand-input" defaultValue="">
                    <option value="" disabled>
                      Selecione um assunto
                    </option>
                    <option>Dúvida sobre produto</option>
                    <option>Orçamento</option>
                    <option>Suporte técnico</option>
                    <option>Reclamação</option>
                    <option>Outro</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
                    Mensagem
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Descreva sua dúvida ou solicitação..."
                    className="brand-input resize-none"
                  />
                </div>

                <button type="submit" className="brand-button-primary w-full">
                  Enviar Mensagem
                </button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div className="flex flex-col gap-6">
            <div className="glass rounded-[22px] p-6">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--foreground)]">
                Endereço
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                Astra S/A Indústria e Comércio
                <br />
                Jundiaí — SP, Brasil
              </p>
            </div>

            <div className="glass rounded-[22px] p-6">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--foreground)]">
                Telefone
              </h3>
              <p className="mt-3 text-sm text-[var(--muted)]">(11) 4133-9800</p>
            </div>

            <div className="glass rounded-[22px] p-6">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--foreground)]">
                E-mail
              </h3>
              <p className="mt-3 text-sm text-[var(--muted)]">contato@astra-sa.com.br</p>
            </div>

            <div className="glass rounded-[22px] p-6">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--foreground)]">
                Horário de Atendimento
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                Segunda a Sexta: 8h às 18h
                <br />
                Sábado: 8h às 12h
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
