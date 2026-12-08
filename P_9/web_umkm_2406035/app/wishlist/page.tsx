"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { Product, formatPrice } from "@/lib/data";
import { Heart, X } from "lucide-react";
import Image from "next/image";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<Product[]>([]);

  const removeFromWishlist = (slug: string) => {
    setWishlist(wishlist.filter(p => p.slug !== slug));
  };

  return (
    <main className="flex flex-col items-center justify-center py-16 px-6">
      <div className="max-w-7xl mx-auto w-full">
        <motion.h1
          className="text-4xl font-extrabold text-white text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          WISHLIST ANDA
        </motion.h1>

        {wishlist.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="text-titanium-silver size-16 mx-auto mb-4" />
            <p className="text-titanium-silver text-lg">
              Wishlist Anda kosong.
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Jelajahi koleksi kami untuk menambahkan potongan ke wishlist Anda.
            </p>
            <Link href="/collections" className="mt-6 inline-block bg-aurora-cyan text-obsidian-black font-semibold py-3 px-6 rounded-lg hover:bg-aurora-cyan/90 transition-colors">
              Lihat Koleksi
            </Link>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {wishlist.map((product) => (
              <motion.div
                key={product.slug}
                className="relative bg-midnight-blue/50 backdrop-blur-sm rounded-xl p-4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <button
                  onClick={() => removeFromWishlist(product.slug)}
                  className="absolute top-3 right-3 text-titanium-silver hover:text-white transition-colors z-10"
                  aria-label={`Hapus ${product.name} dari wishlist`}
                >
                  <X className="size-5" />
                </button>

                <div className="relative aspect-[3/4] rounded-lg overflow-hidden mb-4">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <p className="text-xs font-medium text-aurora-cyan tracking-wider uppercase">
                  {product.category}
                </p>
                <h3 className="text-lg font-bold text-white mt-1">{product.name}</h3>
                <p className="text-sm text-titanium-silver mt-1 line-clamp-2">
                  {product.shortDescription}
                </p>
                <p className="text-lg font-bold text-aurora-cyan mt-3">
                  {formatPrice(product.price)}
                </p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </main>
  );
}