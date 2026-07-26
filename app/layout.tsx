import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cardápio Pro | Sistema para Restaurantes",
  description:
    "Cardápio Digital com QR Code, pedidos online e gestão completa para restaurantes.",
  keywords: [
    "cardápio digital",
    "qr code",
    "restaurante",
    "pedidos online",
    "delivery",
    "cardápio pro",
  ],
  authors: [{ name: "Cardápio Pro" }],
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