"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Product, formatPrice } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export default function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  return (
    <main className="flex flex-col items-center justify-center py-16 px-6">
      <div className="max-w-6xl mx-auto w-full">
        <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground" aria-label="Jalur navigasi">
          <Link href="/" className="hover:text-primary transition-colors">Beranda</Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-primary transition-colors">Koleksi</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Gallery */}
          <motion.div
            className="relative flex flex-col gap-4"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="grid grid-cols-4 gap-3">
              {[product.image, ...product.gallery].slice(0, 4).map((img, idx) => (
                <button
                  key={idx}
                  className="relative flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 border-transparent hover:border-aurora-cyan/50 transition-colors"
                >
                  <Image src={img} alt={`${product.name} ${idx + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            className="flex flex-col"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-sm font-medium text-aurora-cyan tracking-wider uppercase">
              {product.category}
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-2 mb-4 tracking-tight">
              {product.name}
            </h1>
            <p className="text-xl text-titanium-silver mb-8">{product.shortDescription}</p>

            <div className="space-y-3 mb-8 border-t border-b border-titanium-silver/20 py-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Bahan
                  </p>
                  <p className="text-white">{product.material}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Poles
                  </p>
                  <p className="text-white">{product.finishing}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Koleksi
                  </p>
                  <p className="text-white">{product.collection}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Harga
                  </p>
                  <p className="text-2xl font-bold text-aurora-cyan">{formatPrice(product.price)}</p>
                </div>
              </div>
            </div>

            {product.dimensions.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-white mb-4">Dimensi &amp; Spesifikasi</h3>
                <dl className="grid grid-cols-2 gap-3">
                  {product.dimensions.map((dim) => (
                    <div key={dim.label} className="border border-titanium-silver/20 rounded-lg p-3">
                      <dt className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {dim.label}
                      </dt>
                      <dd className="text-white">{dim.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-titanium-silver/20">
              <button className="flex-1 bg-aurora-cyan text-obsidian-black font-semibold py-4 px-8 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                Tambah ke Koleksi
              </button>
              <Link
                href="/wishlist"
                className="flex-1 bg-midnight-blue border border-input text-titanium-silver font-semibold py-4 px-8 rounded-lg text-center hover:bg-midnight-blue/80 transition-colors"
              >
                Tambah ke Wishlist
              </Link>
            </div>
          </motion.div>
        </div>

        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="text-3xl font-extrabold text-white mb-8">KAMU MUNGKIN SUKA</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}