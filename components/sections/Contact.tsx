import { Mail, MessageCircle, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contato"
      className="section border-t border-zinc-900"
    >
      <div className="container-site">

        <div className="mx-auto max-w-4xl rounded-3xl border border-zinc-800 bg-zinc-900 p-12 text-center">

          <span className="font-semibold uppercase tracking-widest text-green-500">
            Contato
          </span>

          <h2 className="mt-5 text-4xl font-bold">
            Vamos colocar seu restaurante online?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Tire suas dúvidas, solicite uma demonstração ou
            comece gratuitamente a utilizar o Cardápio Pro.
          </p>

          <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">

            <a
              href="https://wa.me/5595991143280?text=Olá!%20Quero%20experimentar%20gratuitamente%20o%20Cardápio%20Pro%20e%20saber%20como%20funciona."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 rounded-xl bg-green-500 px-8 py-4 font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-green-400"
            >
              <MessageCircle size={20} />
              Falar pelo WhatsApp
            </a>

            <a
              href="mailto:tjas2x@gmail.com?subject=Contato%20-%20Cardápio%20Pro"
              className="flex items-center justify-center gap-3 rounded-xl border border-zinc-700 px-8 py-4 transition-all duration-300 hover:border-green-500 hover:bg-zinc-800"
            >
              <Mail size={20} />
              Enviar e-mail
            </a>

          </div>

          <div className="mt-10">

            <a
              href="https://wa.me/5595991143280?text=Olá!%20Quero%20criar%20minha%20conta%20no%20Cardápio%20Pro."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-green-500 transition-all duration-300 hover:gap-3 hover:text-green-400"
            >
              Criar minha conta
              <ArrowRight size={18} />
            </a>

          </div>

          <div className="mt-12 border-t border-zinc-800 pt-8">

            <p className="text-sm text-zinc-500">
              WhatsApp:
              <span className="ml-2 font-medium text-zinc-300">
                +55 (95) 99114-3280
              </span>
            </p>

            <p className="mt-2 text-sm text-zinc-500">
              E-mail:
              <span className="ml-2 font-medium text-zinc-300">
                tjas2x@gmail.com
              </span>
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}