"use client";

import { useMemo, useState } from "react";
import { PRODUCTS, CATEGORIES, Category } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { motion } from "motion/react";
import { Search, ChevronDown } from "lucide-react";

type SortBy = "featured" | "price-low" | "price-high" | "name";

export default function CollectionsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");
  const [sortBy, setSortBy] = useState<SortBy>("featured");

  const categories = CATEGORIES;

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Filter by category
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Sort
    result = result.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return (a.price ?? 0) - (b.price ?? 0);
        case "price-high":
          return (b.price ?? 0) - (a.price ?? 0);
        case "name":
          return a.name.localeCompare(b.name);
        case "featured":
        default:
          return 0;
      }
    });

    return result;
  }, [searchQuery, selectedCategory, sortBy]);

  const activeFilters =
    searchQuery.trim() !== "" || selectedCategory !== "all";

  return (
    <main className="flex flex-col items-center justify-center py-16 px-6">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <motion.h1
          className="text-4xl font-extrabold text-white text-center mb-4 tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          KOLEKSI
        </motion.h1>
        <motion.p
          className="text-center text-titanium-silver mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Jelajahi pilihan kurasi kami dari bilah premium dan kolektif pilihan.
        </motion.p>

        {/* Search and Filter Bar */}
        <motion.div
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Cari katana, pedang, karambit..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full bg-midnight-blue/30 border border-input pl-11 pr-6 py-3 text-sm placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-primary/30 outline-none transition-colors"
              aria-label="Cari produk"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Category filter */}
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) =>
                  setSelectedCategory(e.target.value as Category | "all")
                }
                className="appearance-none rounded-full bg-midnight-blue/30 border border-input pl-4 pr-10 py-2.5 text-sm text-foreground focus:border-ring focus:ring-2 focus:ring-primary/30 outline-none transition-colors cursor-pointer"
              >
                <option value="all">Semua Kategori</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            </div>

            {/* Sort dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortBy)}
                className="appearance-none rounded-full bg-midnight-blue/30 border border-input pl-4 pr-10 py-2.5 text-sm text-foreground focus:border-ring focus:ring-2 focus:ring-primary/30 outline-none transition-colors cursor-pointer"
              >
                <option value="featured">Unggulan</option>
                <option value="price-low">Harga: Termurah</option>
                <option value="price-high">Harga: Termahal</option>
                <option value="name">Nama: A-Z</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            </div>

            {/* Clear filters */}
            {activeFilters && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                  setSortBy("featured");
                }}
                className="rounded-full bg-midnight-blue/30 border border-input px-4 py-2.5 text-sm text-muted-foreground hover:text-white hover:border-white/20 transition-colors"
              >
                Bersihkan
              </button>
            )}
          </div>
        </motion.div>

        {/* Results count */}
        <p className="text-sm text-titanium-silver mb-6">
          {filteredProducts.length} {filteredProducts.length === 1 ? "potongan" : "potongan"} ditemukan
        </p>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-titanium-silver text-lg mb-2">Tidak ada potongan yang cocok.</p>
            <p className="text-muted-foreground text-sm">
              Coba ubah pencarian atau filter Anda.
            </p>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.08 } },
            }}
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </motion.div>
        )}
      </div>
    </main>
  );
}