import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavLinks from "./_components/NavLinks";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Definim el títol i la descripció de la pàgina.
export const metadata: Metadata = {
  title: "ASIAWAVE",
  description: "Projecte gestió d'events i venda d'entrades (EventHub)"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header>
          <h1>EventHub - Cultura asiática</h1>
        </header>
        <NavLinks />
        {/* Contingut de la pàgina actual */}
        {children}
      </body>

    </html>
  );
}
