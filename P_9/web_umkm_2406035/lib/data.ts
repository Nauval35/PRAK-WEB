export type Product = {
  slug: string;
  name: string;
  category: Category;
  collection: string;
  material: string;
  finishing: string;
  price: number | null;
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
  featured: boolean;
  dimensions: { label: string; value: string }[];
};

export const CATEGORIES = [
  "Katana",
  "Pedang Panjang",
  "Pisau Koleksi",
  "Karambit",
  "Koleksi Ornamen",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const COLLECTIONS = [
  {
    name: "Koleksi Jepang",
    description: "Garis yang terukir dan siluet yang berdisiplin, terinspirasi dari berabad-abad pembuatan bilah Jepang.",
    image: "/images/cat-japanese.svg",
  },
  {
    name: "Koleksi Eropa",
    description: "Bentuk upacara yang megah dan arsitektur berlapis emas dari bengkel-bengkel besar Eropa.",
    image: "/images/cat-european.svg",
  },
  {
    name: "Koleksi Modern",
    description: "Abstraksi kontemporer dalam baja berkinerja tinggi untuk para kolektor modern.",
    image: "/images/cat-modern.svg",
  },
  {
    name: "Koleksi Display",
    description: "Karya berkutat museum yang diciptakan untuk dikagumi di balik kaca dan cahaya redup.",
    image: "/images/cat-display.svg",
  },
];

export const PRODUCTS: Product[] = [
  {
    slug: "kensei-grand-katana",
    name: "Kensei Grand Katana",
    category: "Katana",
    collection: "Koleksi Jepang",
    material: "Baja Tamahagane, gagang tsuka dibungkus sutra",
    finishing: "Poles cermin, hamon ukir tangan",
    price: 4200,
    shortDescription:
      "Katana upacara dengan lengkungan yang seimbang sempurna dan ukiran perak yang halus.",
    description:
      "Kensei Grand Katana membawa otoritas tenang sang santo pedang. Setiap lengkung dibentuk dengan tangan selama berminggu-minggu proses tempa, lalu disempurnakan melalui ritual polesing sebelas tahap. Garis hamon, gelombang halus kristal yang ditempa, adalah unik untuk bilah ini — sidajari dari api dan kesabaran.",
    image: "/images/katana.jpg",
    gallery: ["/images/katana.jpg", "/images/detail-etching.svg", "/images/detail-finish.svg"],
    featured: true,
    dimensions: [
      { label: "Panjang Total", value: "108 cm" },
      { label: "Panjang Bilah", value: "78 cm" },
      { label: "Berat", value: "1.1 kg" },
      { label: "Titik Keseimbangan", value: "6 cm di atas pengaman" },
    ],
  },
  {
    slug: "oni-shadow-katana",
    name: "Oni Shadow Katana",
    category: "Katana",
    collection: "Koleksi Jepang",
    material: "Baja karbon tinggi tempa lipatan, kulit rayi oniks",
    finishing: "Bilah hitam legam, poles oboro",
    price: 5600,
    shortDescription:
      "Katana tengah malam yang tenang, dengan bilah hitam gagak dan hamon yang seperti bayangan.",
    description:
      "Bayangan bukan ketiadaan cahaya, melainkan murid paling berdisiplin dari cahaya itu. Oni Shadow Katana ditempa dalam kegelapan, lalu dipoles hingga hamon muncul seperti bisikan, bukan garis. Gagang tsuka dibungkus kulit rayi yang diwarnai oniks dan sutra hitam dengan pola katate-maki tradisional.",
    image: "/images/katana_oni.jpg",
    gallery: ["/images/katana_oni.jpg", "/images/detail-etching.svg"],
    featured: true,
    dimensions: [
      { label: "Panjang Total", value: "103 cm" },
      { label: "Panjang Bilah", value: "72 cm" },
      { label: "Berat", value: "1.05 kg" },
      { label: "Kissaki", value: "O-kissaki" },
    ],
  },
  {
    slug: "regember-long-sword",
    name: "Regember Long Sword",
    category: "Pedang Panjang",
    collection: "Koleksi Eropa",
    material: "Baja crucible, sarung beludru",
    finishing: "Bila biru dengan pengaman berlapis perak",
    price: 6800,
    shortDescription:
      "Pedang panjang upacara dengan pengaman silang berlapis emas dan ukiran ular yang tak berujung.",
    description:
      "Regember adalah perayaan pedang upacara. Pengaman silangnya dicetak dari perak dan dilapisi emas yang lembut, melingkar menjadi ular yang matanya disematkan mutiara air tawar. Bilahnya diwarna biru hingga cobalt pekat dan diukir dengan pola kontinental yang mengalir.",
    image: "/images/pedang.jpg",
    gallery: ["/images/pedang.jpg", "/images/detail-finish.svg", "/images/detail-etching.svg"],
    featured: true,
    dimensions: [
      { label: "Panjang Total", value: "122 cm" },
      { label: "Panjang Bilah", value: "96 cm" },
      { label: "Berat", value: "1.5 kg" },
      { label: "Gagang", value: "Gagang terikat kawat" },
    ],
  },
  {
    slug: "tempest-broadsword",
    name: "Tempest Broadsword",
    category: "Pedang Panjang",
    collection: "Koleksi Eropa",
    material: "Baja Damaskus, gagang kulit",
    finishing: "Finishing tempa rustic, segel lilin lebah",
    price: 3900,
    shortDescription:
      "Bilah lebar dan sederhana dengan pola Damaskus yang bergelombang dan gagang kulit yang sudah lapuk.",
    description:
      "Tempest ditempa untuk dipamerkan dan dihayati. Permukaan Damaskusnya bergelombang seperti awan badai di atas laut, dan gagang kulitnya menunjukkan keausan jujur dari sebuah karya yang diciptakan untuk dikagumi, bukan digenggam. Pedang kolektor bagi mereka yang mencintai puisi baja yang belum dipoles.",
    image: "/images/pedang.jpg",
    gallery: ["/images/pedang.jpg", "/images/detail-finish.svg"],
    featured: false,
    dimensions: [
      { label: "Panjang Total", value: "110 cm" },
      { label: "Lebar Bilah", value: "5.4 cm" },
      { label: "Berat", value: "1.35 kg" },
      { label: "Pengaman", value: "Besi tempa tangan" },
    ],
  },
  {
    slug: "obsidian-collector-knife",
    name: "Obsidian Collector Knife",
    category: "Pisau Koleksi",
    collection: "Koleksi Modern",
    material: "Baja inti VG-10, serat karbon",
    finishing: "Finishing satin, tulang punggung cermin",
    price: 850,
    shortDescription:
      "Pisau kolektor presisi dengan gagang serat karbon dan keseimbangan bobot yang seimbang.",
    description:
      "Obsidian Collector Knife adalah objek presisi yang tenang. Inti VG-10 dibungkus jaket stainless lembut, diasah hingga tepi yang hampir geometris, dan diakhiri dengan gagang serat karbon yang berubah antara arang dan grafit saat terkena cahaya.",
    image: "/images/belati.jpg",
    gallery: ["/images/belati.jpg", "/images/detail-finish.svg"],
    featured: true,
    dimensions: [
      { label: "Panjang Total", value: "24 cm" },
      { label: "Panjang Bilah", value: "12 cm" },
      { label: "Berat", value: "180 g" },
      { label: "Tebal Bilah", value: "3.2 mm" },
    ],
  },
  {
    slug: "ivory-heritage-knife",
    name: "Ivory Heritage Knife",
    category: "Pisau Koleksi",
    collection: "Koleksi Display",
    material: "Baja berpola, maple distabilkan",
    finishing: "Poles tangan, spacer kuningan",
    price: 1240,
    shortDescription:
      "Pisau lipat warisan dengan gagang maple hangat dan bilah yang dipoles seperti cermin.",
    description:
      "Ivory Heritage adalah surat cinta bagi craftsmanship pisau lipat kuno: gagang maple bergambar yang hangat, spacer kuningan yang sudah aus halus oleh generasi, dan bilah yang dipoles hingga cermin lembut. Ia hadir dalam kotak kayu walnut berlapis felt, menunggu pengagum berikutnya.",
    image: "/images/belati.jpg",
    gallery: ["/images/belati.jpg", "/images/detail-etching.svg"],
    featured: false,
    dimensions: [
      { label: "Panjang Total", value: "21 cm" },
      { label: "Panjang Bilah", value: "9 cm" },
      { label: "Berat", value: "145 g" },
      { label: "Kunci", value: "Kunci liner" },
    ],
  },
  {
    slug: "crescent-karambit",
    name: "Crescent Karambit",
    category: "Karambit",
    collection: "Koleksi Modern",
    material: "Baja Bohler N690, gagang G10",
    finishing: "Cucian batu tumbled, pommel cincin",
    price: 620,
    shortDescription:
      "Karambit koleksi yang skulptural dengan bilah melengkung dan cincin jari khas.",
    description:
      "Crescent adalah karambit sebagai patung. Profil melengkungnya mengikuti satu lengkung kontinu dari pommel cincin hingga ujung bilah, dan finishing stonewash memberikan baja tekstur lembut yang disinari bulan. Sebuah karya display yang menghormati geometri bentuknya.",
    image: "/images/product-karambit.svg",
    gallery: ["/images/product-karambit.svg", "/images/detail-finish.svg"],
    featured: true,
    dimensions: [
      { label: "Panjang Total", value: "18 cm" },
      { label: "Panjang Bilah", value: "7 cm" },
      { label: "Berat", value: "110 g" },
      { label: "Gagang", value: "G10, ukir" },
    ],
  },
  {
    slug: "verdigris-ornamental-blade",
    name: "Verdigris Ornamental Blade",
    category: "Koleksi Ornamen",
    collection: "Koleksi Display",
    material: "Baja berlapis perunggu, kabus jade",
    finishing: "Patina hijau, inlay emas",
    price: 3100,
    shortDescription:
      "Bilah ornamen dengan patina verdigris, filigree emas, dan kabus jade.",
    description:
      "Verdigris adalah objek upacara. Bilahnya dicelupkan ke patina hidup yang berubah dari teal ke zamrud, lalu dipoles dengan filigree emas dan satu kabus jade yang ditanam di pommel. Ini adalah bilah untuk dinding dan vitrin, bukan untuk lapangan.",
    image: "/images/product-ornamental.svg",
    gallery: ["/images/product-ornamental.svg", "/images/detail-etching.svg"],
    featured: true,
    dimensions: [
      { label: "Panjang Total", value: "84 cm" },
      { label: "Material Bilah", value: "Baja berlapis perunggu" },
      { label: "Berat", value: "1.2 kg" },
      { label: "Pommel", value: "Kabus jade" },
    ],
  },
  {
    slug: "lumen-display-sword",
    name: "Lumen Display Sword",
    category: "Koleksi Ornamen",
    collection: "Koleksi Display",
    material: "Baja cermin, pommel kristal",
    finishing: "Poles cermin rodium, dasar display LED",
    price: null,
    shortDescription: "Pedang ornamen display-only yang dipresentasikan di atas dasar kristal bercahaya.",
    description:
      "Lumen dirancang untuk hadir dalam cahaya redup. Bilah yang dipoles seperti cermin, pommel kristal, dan finishing rodium menangkap cahaya terkecil dan mengembalikannya berkali lipat. Ia dipresentasikan di atas dasar display yang bercahaya dan ditawarkan sebagai koleksi display saja.",
    image: "/images/product-display.svg",
    gallery: ["/images/product-display.svg", "/images/detail-finish.svg"],
    featured: false,
    dimensions: [
      { label: "Panjang Total", value: "76 cm" },
      { label: "Dasar", value: "Walnut bercahaya" },
      { label: "Berat", value: "1.6 kg (dengan dasar)" },
      { label: "Koleksi", value: "Khusus display" },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return PRODUCTS.filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, limit)
    .concat(
      PRODUCTS.filter((p) => p.slug !== product.slug && p.category !== product.category).slice(0, limit)
    )
    .slice(0, limit);
}

export function formatPrice(price: number | null): string {
  if (price === null) return "Harga atas permintaan";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}
