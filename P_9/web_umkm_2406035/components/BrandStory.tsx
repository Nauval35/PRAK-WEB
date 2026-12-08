"use client";

import { motion } from "motion/react";

export default function BrandStory() {
  return (
    <section className="py-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          LEBIH DARI SEJAK TEPI.
        </motion.h2>
        <div className="text-gray-300 text-lg leading-relaxed space-y-6 mt-8">
          <p>
            OBSIDIAN EDGE adalah merek bilah dan kolektif pilihan — bukan toko senjata. Kami
            menciptakan objek yang penuh kendali, di mana setiap lengkung, garis, dan finishing
            telah dipertimbangkan sebelum tiba di tangan Anda.
          </p>
          <p>
            Kami percaya nilai sejati bilah tersembunyi dalam detailnya: materialnya, kerja
            tangan yang menindihnya, dan tanda tangan tenang yang kandungnya.
          </p>
          <p>
            Koleksi ini adalah galeri dari kesempurnaan kerajinan, disajikan untuk mereka yang
            menghargai tepi kesempurnaan.
          </p>
        </div>
      </div>
    </section>
  );
}