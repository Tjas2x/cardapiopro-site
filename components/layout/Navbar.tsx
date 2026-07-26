"use client";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between">

        <a
          href="#"
          className="text-2xl font-bold tracking-tight"
        >
          <span className="text-green-500">Cardápio</span>Pro
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-300">

          <a
            href="#recursos"
            className="transition hover:text-white"
          >
            Recursos
          </a>

          <a
            href="#comofunciona"
            className="transition hover:text-white"
          >
            Como funciona
          </a>

          <a
            href="#planos"
            className="transition hover:text-white"
          >
            Planos
          </a>

          <a
            href="#contato"
            className="transition hover:text-white"
          >
            Contato
          </a>

        </nav>

        <a
          href="#planos"
          className="rounded-lg bg-green-500 px-5 py-2 font-semibold text-black transition hover:bg-green-400"
        >
          Teste grátis
        </a>

      </div>
    </header>
  );
}