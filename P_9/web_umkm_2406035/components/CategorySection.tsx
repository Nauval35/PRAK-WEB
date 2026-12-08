"use client";

import { COLLECTIONS } from "@/lib/data";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

export default function CategorySection() {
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
          KOLEKSI KAMI
        </motion.h2>
        <p className="text-center text-titanium-silver mb-12 max-w-2xl mx-auto">
          Jelajahi garis berbeda dari keluarga bilah kuri ya.
        </p>

        {/* Category Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, staggerChildren: 0.1 }}
        >
          {COLLECTIONS.map((collection) => (
            <Link key={collection.name} href="/collections">
              <motion.div
                className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-midnight-blue/50 backdrop-blur-sm group transition-all duration-500 hover:bg-midnight-blue/60"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-black/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{collection.name}</h3>
                  <p className="text-sm text-titanium-silver">{collection.description}</p>
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}