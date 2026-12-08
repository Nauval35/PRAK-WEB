"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <main className="py-24 px-6 md:px-12 bg-[var(--popover)]">
      <div className="max-w-xl mx-auto">
        <h2 className="text-4xl font-extrabold text-white mb-4 tracking-tight">
          BERGABUNG DENGAN KOLEKSI OBSIDIAN
        </h2>
        <p className="text-xl text-titanium-silver text-center mb-12">
          Berlangganan untuk menerima update eksklusif tentang rilis bilah baru, edisi terbatas,
          dan cerita artis dari bengkel OBSIDIAN EDGE.
        </p>
        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="email@anda.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 bg-transparent border border-input rounded-lg px-5 py-3 text-sm placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-primary w-full"
            aria-label="Alamat email"
          />
          <button
            type="submit"
            onClick={handleSubmit}
            className="bg-aurora-cyan text-obsidian-black font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            Berlangganan
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-titanium-silver">
          Anda akan menerima update eksklusif tentang bilah baru, edisi terbatas, dan cerita artis.
        </p>
      </div>
    </main>
  );
}