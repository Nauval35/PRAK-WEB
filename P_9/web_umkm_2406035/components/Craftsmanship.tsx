"use client";

import Image from "next/image";
import { motion } from "motion/react";

export default function Craftsmanship() {
  return (
    <section className="py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          className="relative aspect-[4/5] rounded-2xl overflow-hidden"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <Image
            src="/images/detail-etching.svg"
            alt="Detail bilah dengan ukiran kerajinan tangan"
            fill
            className="object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            DETAILS MENDIFINISIKAN KESEMPURNAAN.
          </h2>
          <p className="text-xl text-titanium-silver mb-8 leading-relaxed">
            Setiap bilah OBSIDIAN EDGE dimulai jauh sebelum poles — dengan pemilihan material,
            tempa, dan kerja tangan yang berdisiplin yang memberi setiap potongan jiwa.
          </p>

          <div className="space-y-6">
            {[
              {
                title: "Bahan",
                text: "Dipilih dari baja alloy premium: tamahagane, VG-10, dan baja crucible, masing-masing dipilih untuk kekuatan dan retensi pinggiran.",
              },
              {
                title: "Poles",
                text: "Poles yang dikerjakan tangan — poles cermin, oboro, blued, dan hitam — berlapis perlahan untuk melindungi dan mengungkap karakter baja.",
              },
              {
                title: "Detail",
                text: "Ukiran tangan, filigree, inlay, dan ukiran tanda tangan yang mengubah setiap bilah menjadi karya seni unik.",
              },
              {
                title: "Kerajinan",
                text: "Bengkel artis yang terlatih dengan pengetahuan yang diwariskan selama dekade, diukur oleh potongan yang selesai dan kualitas yang bertahan hidup.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex gap-6 border-l-2 border-aurora-cyan pl-6 hover:border-violet transition-colors"
              >
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="text-titanium-silver mt-2">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}