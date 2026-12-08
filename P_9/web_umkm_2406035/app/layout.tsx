import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Obsidian Edge - Koleksi Bilah Premium",
  description: "Diciptakan dari Baja. Didefinisikan oleh Seni.",
  openGraph: {
    title: "Obsidian Edge",
    description: "Diciptakan dari Baja. Didefinisikan oleh Seni.",
    locale: "id_ID",
    url: "https://web_umkm_2406035.vercel.app",
    images: [
      {
        url: "/images/hero-bg.svg",
        alt: "Obsidian Edge Background Aurora Gradient",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gradient-to-br bg-cover bg-center bg-no-repeat bg-0%/100% bg-[var(--midnight-blue)]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}