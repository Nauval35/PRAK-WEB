"use client";

import Link from "next/link";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden">
      {/* Latar Belakang Aurora */}\n      <div className="absolute inset-0 aurora-overlay z-0" />

      {/* Gambar Hero (SVG) */}\n      <div className="absolute inset-0 flex items-center justify-center z-10">
        <motion.div
          className="w-full h-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full object-cover"
            viewBox="0 0 800 600"
            preserveAspectRatio="xMidYMid slice"
          >
            <use href="/images/hero-bg.svg" width="100%" height="100%" />
          </svg>
        </motion.div>
      </div>

      {/* Konten Hero */}\n      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center py-20">
        <motion.h1
          className="text-4xl md:text-6xl lg:text-8xl font-extrabold text-white tracking-tight text-shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          SENI BAJA
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-titanium-silver max-w-2xl mx-auto mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Temukan koleksi bilah premium pilihan, dibuat dengan presisi dan
          disajikan sebagai karya seni abadi.
        </motion.p>
        <motion.div
          className="mt-12 flex flex-col sm:flex-row justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          <Link
            href="/collections"
            className="bg-aurora-cyan text-obsidian-black font-semibold py-3 px-8 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            JELAJAHI KOLEKSI
          </Link>
          <Link
            href="/about"
            className="bg-pearl-white text-obsidian-black font-semibold py-3 px-8 border border-titanium-silver border-2 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            TEMUKAN KERAJINAN KAMI
          </Link>
        </motion.div>
      </div>
    </section>
  );
}