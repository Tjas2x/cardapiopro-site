export default function Pricing() {
  return (
    <section
      id="planos"
      className="section border-t border-zinc-900"
    >
      <div className="container-site">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="font-semibold uppercase tracking-widest text-green-500">
            Planos
          </span>

          <h2 className="mt-4 text-4xl font-bold">
            Comece gratuitamente
          </h2>

          <p className="mt-5 text-zinc-400">
            Experimente todos os recursos do Cardápio Pro antes
            de escolher seu plano.
          </p>

        </div>

        <div className="mx-auto max-w-lg">

          <div className="card p-10 text-center transition-all duration-300 hover:border-green-500 hover:shadow-[0_0_35px_rgba(34,197,94,.12)]">

            <span className="rounded-full bg-green-500/10 px-4 py-2 text-sm font-semibold text-green-500">
              TESTE GRATUITO
            </span>

            <h3 className="mt-8 text-5xl font-extrabold">
              7 Dias
            </h3>

            <p className="mt-3 text-zinc-400">
              Utilize todas as funcionalidades sem compromisso.
            </p>

            <div className="my-10 h-px bg-zinc-800" />

            <div className="space-y-5 text-left text-zinc-300">

              <p>✓ Cardápio Digital</p>

              <p>✓ QR Code Exclusivo</p>

              <p>✓ Pedidos Online</p>

              <p>✓ Painel Administrativo</p>

              <p>✓ Cadastro ilimitado de produtos</p>

              <p>✓ Atualizações gratuitas</p>

            </div>

            <a
              href="#contato"
              className="mt-10 inline-block w-full rounded-xl bg-green-500 py-4 text-center font-semibold text-black transition hover:bg-green-400"
            >
              Quero experimentar
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}