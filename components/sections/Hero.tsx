"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const APK_URL =
  "https://drive.google.com/uc?export=download&id=1MHLyip6iBVevcnNlxMzMBfcerQhEJZIh";

export default function Hero() {
  return (
    <section className="section overflow-hidden py-8 lg:py-12">
      <div className="container-site">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm font-medium text-green-400">
              Sistema completo para restaurantes
            </span>

            <h1 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
              Seu restaurante recebendo pedidos pelo{" "}
              <span className="gradient-text">
                próprio cardápio digital
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-7 text-zinc-400">
              Cadastre produtos, compartilhe um QR Code exclusivo, receba
              pedidos em tempo real e gerencie tudo pelo aplicativo do
              comerciante.
            </p>

            <ul className="mt-6 space-y-2 text-zinc-300">
              <li>✓ Cardápio Digital</li>
              <li>✓ QR Code Exclusivo</li>
              <li>✓ Painel do Comerciante</li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={APK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-green-500 px-6 py-3 font-semibold text-black transition hover:scale-105"
              >
                ⬇️ Baixar App
              </a>

              <a
                href="https://wa.me/5595991143280"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-zinc-700 px-6 py-3 font-semibold transition hover:border-green-500"
              >
                WhatsApp
              </a>
            </div>

            <p className="mt-3 text-sm text-zinc-500">
              Android • Teste grátis por 7 dias
            </p>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="flex items-center gap-5">
              <video
                src="/videos/cardapiopro.mp4"
                controls
                autoPlay
                muted
                loop
                playsInline
                className="w-[320px] rounded-2xl border border-zinc-800 shadow-2xl"
              />

              <div className="relative h-[280px] w-[160px] overflow-hidden rounded-2xl border border-zinc-800 shadow-2xl">
                <Image
                  src="/images/Comerciante produtos.jpg"
                  alt="Painel do Comerciante"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}