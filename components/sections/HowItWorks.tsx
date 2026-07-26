import Image from "next/image";

const steps = [
  {
    image: "/images/login.jpg",
    title: "1. Faça o login",
    description: "Entre na sua conta de forma rápida e segura.",
  },
  {
    image: "/images/cadastro.jpg",
    title: "2. Cadastre seu restaurante",
    description: "Configure seu restaurante e comece gratuitamente.",
  },
  {
    image: "/images/produtos.jpg",
    title: "3. Monte seu cardápio",
    description: "Cadastre produtos e organize seu cardápio digital.",
  },
  {
    image: "/images/painel.jpg",
    title: "4. Receba pedidos",
    description: "Acompanhe os pedidos e administre tudo pelo painel.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="border-t border-zinc-800 py-14"
    >
      <div className="container-site">
        <div className="mb-8 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-green-500">
            Como funciona
          </span>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Comece em poucos minutos
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-zinc-400">
            Em poucos passos seu restaurante estará pronto para receber pedidos
            online.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step) => (
            <article
              key={step.title}
              className="card p-4 text-center transition hover:border-green-500"
            >
              <div className="relative mx-auto mb-4 h-[180px] w-[100px]">
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  className="rounded-xl object-cover"
                  sizes="100px"
                />
              </div>

              <h3 className="mb-2 text-lg font-semibold">
                {step.title}
              </h3>

              <p className="text-sm leading-6 text-zinc-400">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}