import type { Metadata } from "next";

import "./globals.css";



export const metadata: Metadata = {
  title: "AI Humanizer Pro - Humanizador de Texto con IA",
  description:
    "Humanizador avanzado de IA que transforma contenido de IA en escritura natural y humana, usando Claude.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body >{children}</body>
    </html>
  );
}
