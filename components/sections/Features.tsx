import Image from "next/image";

const features = [
  {
    image: "/images/Painel.jpg",
    title: "Painel do Comerciante",
    description:
      "Gerencie produtos, pedidos e seu restaurante em um único lugar.",
    contain: false,
  },
  {
    image: "/images/Pedidos.jpg",
    title: "Pedidos em Tempo Real",
    description:
      "Receba e acompanhe os pedidos conforme chegam ao aplicativo.",
    contain: false,
  },
  {
    image: "/images/qrcode.jpg",
    title: "QR Code Exclusivo",
    description:
      "Compartilhe seu cardápio digital com um QR Code exclusivo.",
    contain: true,
  },
];

export default function Features() {
  return (
    <section
      id="recursos"
      className="border-t border-zinc-800 py-14"
    >
      <div className="container-site">
        <div className="mb-8 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-green-500">
            Recursos
          </span>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Tudo para vender mais
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-zinc-400">
            As principais ferramentas para administrar seu restaurante e receber
            pedidos online.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((item) => (
            <article
              key={item.title}
              className="card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-green-500"
            >
              <div className="flex justify-center bg-zinc-950 p-4">
                <div className="relative h-[230px] w-[135px]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className={
                      item.contain
                        ? "rounded-xl object-contain"
                        : "rounded-xl object-cover"
                    }
                  />
                </div>
              </div>

              <div className="p-4">
                <h3 className="mb-2 text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="text-sm leading-6 text-zinc-400">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}