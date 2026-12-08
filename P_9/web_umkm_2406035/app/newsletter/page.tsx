"use client";

import { useState } from "react";
import Link from "next/link";

export default function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <main className="flex flex-col items-center justify-center py-24 px-6">
      <div className="max-w-xl mx-auto">
        <h1 className="text-4xl font-extrabold text-white text-center mb-8">
          BERGABUNG DENGAN KOLEKSI OBSIDIAN
        </h1>
        <p className="text-xl text-titanium-silver text-center mb-12">
          Berlangganan untuk menerima update eksklusif tentang rilis bilah baru, edisi terbatas, dan
          cerita artis dari bengkel OBSIDIAN EDGE.
        </p>

        <form className="flex flex-col md:flex-row max-w-md mx-auto space-y-4">
          <input
            type="email"
            placeholder="email@anda.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 bg-transparent border border-input rounded-lg px-5 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary w-full"
            aria-label="Alamat email"
          />
          <button
            type="submit"
            onClick={handleSubmit}
            className="bg-aurora-cyan text-obsidian-black font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            Berlangganan
          </button>
        </form>

        {subscribed && (
          <div className="mt-8 text-center text-green-400">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1112 3c-.53 0-1.01.22-1.52 0.8l5.83 5.83c.28.28.68.48.98.48A9 9 0 1121 12.79z" />
            </svg>
            <p className="text-center">Anda sudah berlangganan!</p>
            <p className="text-sm text-titanium-silver mt-2">
              <Link href="/collections" className="text-aurora-cyan hover:underline">
                Jelajahi koleksi &rarr;
              </Link>
            </p>
          </div>
        )}
      </div>
    </main>
  );
}