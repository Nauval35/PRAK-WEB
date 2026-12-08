"use client";

import Link from "next/link";
import { motion } from "motion/react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="flex flex-col items-center justify-center py-16 px-6">
      <div className="max-w-4xl mx-auto w-full">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white text-center mb-12">
          TENTANG OBSIDIAN EDGE
        </h1>

        <p className="text-lg text-titanium-silver mb-8 leading-relaxed">
          OBSIDIAN EDGE adalah koleksi bilah dan kolektif yang dipilih — bukan toko senjata.
          Kami menciptakan objek yang disengaja, di mana setiap lengkung, garis, dan finishing
          telah dipertimbangkan sebelum tiba di tangan Anda.
        </p>

        <p className="text-lg text-titanium-silver mb-8 leading-relaxed">
          Kami percaya nilai sejati bilah tersembunyi dalam detailnya: materialnya,
          kerja tangan yang menindihnya, tanda tangan tenang yang kandungnya.
        </p>

        <p className="text-lg text-titanium-silver mb-8 leading-relaxed">
          Koleksi kami adalah galeri dari kesempurnaan kerajinan, disajikan untuk
          mereka yang menghargai tepi kebesaran. Setiap potongan diciptakan di
          bengkel artis dengan dekade pengetahuan yang diwariskan, diukur oleh
          potongan yang selesai dan kualitas yang bertahan hidup.
        </p>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">KOLEKSI BERSEJUK</h2>
          <p className="text-lg text-titanium-silver mb-6">
            Dari katana Jepang hingga bilah upacara Eropa, setiap linia membawa
            filosofi dan kerajinan masing-masing masing-masing.
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: "Koleksi Jepang", image: "/images/katana.jpg" },
              { name: "Koleksi Eropa", image: "/images/pedang.jpg" },
              { name: "Koleksi Modern", image: "/images/katana.jpg" },
              { name: "Koleksi Display", image: "/images/karambit.jpg" },
            ].map((collection) => (
              <Link key={collection.name} href="/collections">
                <motion.div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-midnight-blue/50 backdrop-blur-sm">
                  <Image src={collection.image} alt={collection.name} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-black/80 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <h3 className="absolute bottom-0 left-0 right-0 p-4 text-white font-bold">
                      {collection.name}
                    </h3>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}