import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-titanium-silver py-12 px-6 text-center">
      <div className="max-w-xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center space-x-0">
          <Link href="/" className="text-2xl font-bold text-white hover:text-titanium-silver transition-colors">
            OBSIDIAN EDGE
          </Link>
        </div>

        <div className="flex flex-col md:flex-row gap-4 text-sm text-muted-foreground">
          <p className="text-titanium-silver">Koleksi Bilah Premium</p>
          <p className="text-gray-400">Diciptakan dari Baja. Didefinisikan oleh Seni.</p>
        </div>

        <nav className="flex flex-wrap gap-8">
          <Link href="/" className="text-titanium-silver hover:text-primary transition-colors">
            Beranda
          </Link>
          <Link href="/collections" className="text-titanium-silver hover:text-primary transition-colors">
            Koleksi
          </Link>
          <Link href="/about" className="text-titanium-silver hover:text-primary transition-colors">
            Tentang Kami
          </Link>
          <Link href="/contact" className="text-titanium-silver hover:text-primary transition-colors">
            Hubungi Kami
          </Link>
          <Link href="/newsletter" className="text-titanium-silver hover:text-primary transition-colors">
            Berlangganan
          </Link>
        </nav>

        <div className="w-full md:w-96">
          <div className="flex items-center justify-center gap-2">
            <a href="#" aria-label="Instagram" className="text-aurora-cyan hover:text-white transition-colors">
              @obsidianedge
            </a>
          </div>
          <div className="flex items-center justify-center gap-2">
            <a href="#" aria-label="Kebijakan" className="text-titanium-silver hover:text-primary transition-colors">
              Kebijakan
            </a>
            <a href="#" aria-label="Hak Cipta" className="text-titanium-silver hover:text-primary transition-colors">
              Hak Cipta
            </a>
          </div>
        </div>

        <div className="mt-6 text-sm text-gray-500">
          &copy; OBSIDIAN EDGE. Semua hak dilindungi.
        </div>
      </div>
    </footer>
  );
}