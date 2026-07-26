import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 bg-zinc-950">
      <div className="container-site py-14">

        <div className="grid gap-10 md:grid-cols-3">

          {/* Marca */}

          <div>

            <h3 className="text-2xl font-bold">
              <span className="text-green-500">Cardápio</span> Pro
            </h3>

            <p className="mt-4 leading-7 text-zinc-400">
              A maneira moderna de apresentar seu cardápio,
              receber pedidos online e aumentar as vendas do seu
              restaurante.
            </p>

          </div>

          {/* Navegação */}

          <div>

            <h4 className="mb-5 font-semibold text-white">
              Navegação
            </h4>

            <nav className="space-y-3">

              <Link
                href="#recursos"
                className="block text-zinc-400 transition hover:text-green-500"
              >
                Recursos
              </Link>

              <Link
                href="#comofunciona"
                className="block text-zinc-400 transition hover:text-green-500"
              >
                Como funciona
              </Link>

              <Link
                href="#planos"
                className="block text-zinc-400 transition hover:text-green-500"
              >
                Planos
              </Link>

              <Link
                href="#contato"
                className="block text-zinc-400 transition hover:text-green-500"
              >
                Contato
              </Link>

            </nav>

          </div>

          {/* Contato */}

          <div>

            <h4 className="mb-5 font-semibold text-white">
              Fale conosco
            </h4>

            <div className="space-y-4">

              <a
                href="https://wa.me/5595991143280?text=Olá!%20Gostaria%20de%20conhecer%20o%20Cardápio%20Pro."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-zinc-400 transition hover:text-green-500"
              >
                <MessageCircle size={18} />
                +55 (95) 99114-3280
              </a>

              <a
                href="mailto:tjas2x@gmail.com"
                className="flex items-center gap-3 text-zinc-400 transition hover:text-green-500"
              >
                <Mail size={18} />
                tjas2x@gmail.com
              </a>

            </div>

          </div>

        </div>

        <div className="mt-12 border-t border-zinc-800 pt-8 text-center text-sm text-zinc-500">

          © {new Date().getFullYear()} Cardápio Pro.
          Todos os direitos reservados.

        </div>

      </div>
    </footer>
  );
}