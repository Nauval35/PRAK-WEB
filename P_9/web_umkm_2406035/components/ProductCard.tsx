"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { formatPrice } from "@/lib/utils";
import { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const [isQuickViewOpen, setQuickViewOpen] = useState(false);

  return (
    <>
      {/* Product Card */}
      <motion.article
        className="group relative flex flex-col h-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        whileHover={{ y: -8 }}
      >
        <Link href={`/collections/${product.slug}`} className="block relative">
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-gradient-to-br from-midnight-blue to-obsidian-black">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority={priority}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian-black/80 via-transparent to-transparent" />

            {product.featured && (
              <span className="absolute top-3 left-3 bg-aurora-cyan/90 text-obsidian-black text-xs font-bold px-2 py-1 rounded">
                UNGGULAN
              </span>
            )}

            <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setQuickViewOpen(true);
                }}
                className="bg-titanium-silver/90 backdrop-blur-sm text-obsidian-black p-2 rounded-full hover:bg-white transition-colors"
                aria-label={`Pratinjau ${product.name}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>
            </div>
          </div>
        </Link>

        <div className="mt-4 flex flex-col flex-1">
          <p className="text-xs font-medium text-aurora-cyan tracking-wider uppercase">
            {product.category}
          </p>
          <Link href={`/collections/${product.slug}`} className="mt-1 block">
            <h3 className="text-lg font-bold text-white group-hover:text-aurora-cyan transition-colors">
              {product.name}
            </h3>
          </Link>
          <p className="text-sm text-titanium-silver mt-1 line-clamp-2">{product.shortDescription}</p>

          <div className="mt-auto flex items-center justify-between pt-4 border-t border-titanium-silver/20">
            <span className="text-lg font-bold text-aurora-cyan">
              {formatPrice(product.price)}
            </span>
            <Link
              href={`/collections/${product.slug}`}
              className="text-sm font-semibold text-aurora-cyan hover:text-white transition-colors"
            >
              Lihat Detail →
            </Link>
          </div>
        </div>
      </motion.article>

      {/* Quick View Dialog */}
      {isQuickViewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-obsidian-black/80 backdrop-blur-sm" onClick={() => setQuickViewOpen(false)} />
          <motion.div
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-midnight-blue rounded-2xl border border-titanium-silver/30 p-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <button
              onClick={() => setQuickViewOpen(false)}
              className="absolute top-4 right-4 text-titanium-silver hover:text-white transition-colors"
              aria-label="Tutup pratinjau"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-obsidian-black">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col">
                <p className="text-xs font-medium text-aurora-cyan tracking-wider uppercase">
                  {product.category}
                </p>
                <h2 className="text-2xl font-bold text-white mt-1">{product.name}</h2>
                <p className="text-titanium-silver mt-3">{product.shortDescription}</p>

                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-titanium-silver">Bahan</span>
                    <span className="text-white">{product.material}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-titanium-silver">Poles</span>
                    <span className="text-white">{product.finishing}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-titanium-silver">Koleksi</span>
                    <span className="text-white">{product.collection}</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center space-x-4">
                  <span className="text-2xl font-bold text-aurora-cyan">
                    {formatPrice(product.price)}
                  </span>
                  <Link
                    href={`/collections/${product.slug}`}
                    className="flex-1 bg-aurora-cyan text-obsidian-black font-semibold py-3 px-6 rounded-lg text-center hover:bg-aurora-cyan/90 transition-colors"
                  >
                    Lihat Detail Lengkap
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}