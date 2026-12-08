"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search, Heart, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Koleksi", href: "/collections" },
  { label: "Tentang Kami", href: "/about" },
  { label: "Hubungi Kami", href: "/contact" },
];

export default function Navbar() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  // Tutup menu saat route berubah (tanpa memicu cascading render)
  const previousPathname = useRef(pathname);
  useEffect(() => {
    if (pathname !== previousPathname.current) {
      previousPathname.current = pathname;
      setMenuOpen(false);
      setSearchOpen(false);
    }
  }, [pathname]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/collections?q=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false);
    setQuery("");
  }

  const linkClass = (href: string) => {
    const isActive =
      href === "/" ? pathname === "/" : pathname.startsWith(href.split("?")[0]);
    return `relative text-sm tracking-wide transition-colors hover:text-aurora-cyan ${
      isActive ? "text-aurora-cyan" : "text-titanium-silver"
    }`;
  };

  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-50 liquid-glass">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8">
          <Link
            href="/"
            className="group flex items-center gap-2 leading-none"
            aria-label="Beranda Obsidian Edge"
          >
            <span className="grid size-9 place-items-center rounded-full border border-aurora-cyan/40 bg-midnight-blue/60">
              <span className="block size-2 rotate-45 bg-aurora-cyan" />
            </span>
            <span className="flex flex-col">
              <span className="text-base font-bold tracking-[0.25em] text-white">
                OBSIDIAN
              </span>
              <span className="text-[0.6rem] font-medium tracking-[0.5em] text-aurora-cyan">
                EDGE
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link key={link.label} href={link.href} className={linkClass(link.href)}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Buka pencarian"
              className="grid size-9 place-items-center rounded-full text-titanium-silver transition-colors hover:bg-white/10 hover:text-white"
            >
              <Search className="size-[1.15rem]" />
            </button>
            <Link
              href="/wishlist"
              aria-label="Lihat wishlist"
              className="grid size-9 place-items-center rounded-full text-titanium-silver transition-colors hover:bg-white/10 hover:text-white"
            >
              <Heart className="size-[1.15rem]" />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Buka/tutup menu navigasi"
              aria-expanded={isMenuOpen}
              className="grid size-9 place-items-center rounded-full text-titanium-silver transition-colors hover:bg-white/10 hover:text-white lg:hidden"
            >
              {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <div
          className={`overflow-hidden border-t border-white/5 transition-all duration-300 lg:hidden ${
            isMenuOpen ? "max-h-96" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-1 px-5 py-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-titanium-silver transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {isSearchOpen && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center pt-28 px-4">
          <button
            aria-label="Tutup pencarian"
            className="absolute inset-0 bg-obsidian-black/80 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          />
          <div className="relative w-full max-w-xl liquid-glass rounded-2xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.3em] text-aurora-cyan">
                Cari Koleksi
              </p>
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Tutup pencarian"
                className="text-titanium-silver hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleSearch} className="flex items-center gap-3">
              <Search className="size-5 shrink-0 text-titanium-silver" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari katana, pedang panjang, karambit..."
                className="w-full bg-transparent text-white placeholder:text-steel-blue focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-aurora-cyan px-4 py-2 text-xs font-semibold text-obsidian-black"
              >
                Cari
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
