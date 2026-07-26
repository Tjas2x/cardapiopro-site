import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cardapiopro-site.vercel.app"),

  title: "Cardápio Pro | Sistema de Cardápio Digital",

  description:
    "Sistema de Cardápio Digital com QR Code, pedidos online e gestão completa para negócios que vendem por delivery. Ideal para restaurantes, pizzarias, hamburguerias, lanchonetes, marmitarias, açaiterias, cafeterias, docerias e muito mais.",

  keywords: [
    "cardápio digital",
    "cardápio online",
    "qr code",
    "delivery",
    "pedidos online",
    "restaurante",
    "pizzaria",
    "hamburgueria",
    "lanchonete",
    "marmitaria",
    "açaí",
    "cafeteria",
    "doceria",
    "cardápio pro",
  ],

  authors: [{ name: "Cardápio Pro" }],

  openGraph: {
    title: "Cardápio Pro | Sistema de Cardápio Digital",

    description:
      "Receba pedidos online pelo seu próprio cardápio digital. Ideal para qualquer negócio que venda por delivery.",

    url: "https://cardapiopro-site.vercel.app",

    siteName: "Cardápio Pro",

    locale: "pt_BR",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Cardápio Pro | Sistema de Cardápio Digital",

    description:
      "Receba pedidos online pelo seu próprio cardápio digital.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geist.className} bg-zinc-950 text-white`}>
        {children}
      </body>
    </html>
  );
}