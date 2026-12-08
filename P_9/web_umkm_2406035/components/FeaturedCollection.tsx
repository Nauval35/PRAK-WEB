"use client";

import { motion } from "motion/react";
import { PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export default function FeaturedCollection() {
  const products = PRODUCTS.filter((p) => p.featured);

  return (
    <section className="py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-white text-center mb-4 tracking-tight"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          KOLEKSI ANDALAN
        </motion.h2>
        <p className="text-center text-xl text-titanium-silver mb-12 max-w-3xl mx-auto">
          Pilihan kurasi dari karya-karya terbaik kami, tempat bentuk bertemu kerajinan yang tak
          tertandingi.
        </p>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, staggerChildren: 0.1 }}
        >
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
