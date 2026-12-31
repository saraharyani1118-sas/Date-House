import { ArrowRight } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { SITE_CONFIG } from '../config/site';
import { CATALOG_IMAGES, CATEGORY_ITEMS, PRODUCTS, REAL_PHOTOS } from '../data/products';
import type { PageRoute, Product, ProductCategory } from '../types/catalog';
import { buildGeneralWhatsappUrl } from '../utils/whatsapp';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectCategory: (category: ProductCategory) => void;
  onViewDetail: (product: Product) => void;
}

const STORE_PILLARS = [
  {
    index: '01',
    title: 'Kurasi Varian Pilihan',
    description:
      'Menghadirkan pilihan populer mulai dari Kurma Ajwa, Sukari, Ruthob, Medjool, Mixed Almond, hingga Kismis untuk berbagai selera.',
  },
  {
    index: '02',
    title: 'Pengemasan Rapi & Bersih',
    description:
      'Setiap pesanan disiapkan dengan kemasan tertutup sesuai varian untuk menjaga kerapian dan kualitas selama proses pengiriman.',
  },
  {
    index: '03',
    title: 'Fleksibel Satuan & Karton',
    description:
      'Melayani pembelian satuan untuk keluarga hingga harga grosir per karton pada varian pilihan untuk kebutuhan stok maupun acara.',
  },
  {
    index: '04',
    title: 'Pemesanan Langsung & Transparan',
    description:
      'Konfirmasi ketersediaan stok, ukuran kemasan, serta harga terbaru dilakukan langsung bersama admin kami melalui WhatsApp.',
  },
];

export function HomePage({
  onNavigate,
  onSelectCategory,
  onViewDetail,
}: HomePageProps) {
  const bestSellers = PRODUCTS.filter((p) => p.labels.includes('Best Seller')).slice(0, 3);
  const newArrivals = [...PRODUCTS]
    .sort((a, b) => b.arrivalOrder - a.arrivalOrder)
    .filter((p) => p.labels.includes('New Arrival'))
    .slice(0, 3);

  return (
    <div className="w-full">
      {/* HERO BANNER */}
      <section className="relative bg-[#2C1B14] overflow-hidden">
        <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[650px] flex items-center">
          <div className="absolute inset-0">
            <SafeImage
              src={CATALOG_IMAGES.hero}
              alt="Koleksi kurma premium DATE HOUSE di atas nampan kuningan"
              fallbackLabel={SITE_CONFIG.brandName}
              loading="eager"
              className="w-full h-full object-cover object-center lg:object-[65%_center]"
            />
            {/* Measured dark scrim ensuring WCAG AA/AAA text legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#2C1B14]/92 via-[#2C1B14]/72 to-[#2C1B14]/25 sm:via-[#2C1B14]/65"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#2C1B14]/70 via-transparent to-[#2C1B14]/25"
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
            <div className="max-w-xl animate-soft-fade">
              <p className="text-xs font-medium tracking-[0.18em] text-[#DFCBA4] mb-4">
                {SITE_CONFIG.brandName}
              </p>
              <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.25rem)] font-medium leading-[1.06] text-[#F8F3E9] text-balance tracking-[-0.01em]">
                {SITE_CONFIG.tagline}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#F8F3E9]/85 leading-relaxed max-w-[44ch]">
                {SITE_CONFIG.subTagline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C5A46D] text-[#2C1B14] text-sm font-semibold tracking-[0.03em] hover:bg-[#DFCBA4] transition-colors rounded-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2C1B14]"
                >
                  <span>Lihat Katalog</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={buildGeneralWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#F8F3E9]/35 text-[#F8F3E9] text-sm font-medium hover:bg-[#F8F3E9]/10 hover:border-[#DFCBA4] transition-colors rounded-sm whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#DFCBA4]" />
                  <span>Tanya Admin</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KATEGORI PRODUK */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-22">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#40291F]/12">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#75452D] mb-2">
              Koleksi Pilihan
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#40291F]">
              Jelajahi Kategori
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#40291F] hover:text-[#75452D] transition-colors self-start sm:self-auto whitespace-nowrap"
          >
            <span className="underline underline-offset-4 decoration-[#C5A46D]">
              Semua Kategori
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {CATEGORY_ITEMS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className="group text-left flex flex-col bg-white border border-[#40291F]/8 hover:border-[#C5A46D]/70 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#F5F2EC] border-b border-[#40291F]/8">
                <SafeImage
                  src={cat.image}
                  alt={cat.title}
                  fallbackLabel={cat.title}
                  className="w-full h-full object-cover object-[50%_60%] transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4 flex flex-col flex-1">
                <h3 className="font-display text-xl font-semibold text-[#40291F] group-hover:text-[#75452D] transition-colors leading-snug">
                  {cat.title}
                </h3>
                <p className="mt-1 text-xs text-[#40291F]/65 leading-relaxed line-clamp-2">
                  {cat.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* PRODUK BEST SELLER */}
      <section className="bg-[#FBF8F2] border-y border-[#40291F]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-22">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#75452D] mb-2">
                Paling Diminati
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#40291F]">
                Produk Best Seller
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#40291F] hover:text-[#75452D] transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              <span className="underline underline-offset-4 decoration-[#C5A46D]">
                Lihat Semua Produk
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetail={onViewDetail}
              />
            ))}
          </div>
        </div>
      </section>

      {/* BANNER PROMO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-22">
        <div className="bg-[#40291F] text-[#F8F3E9] grid grid-cols-1 lg:grid-cols-12 overflow-hidden border border-[#C5A46D]/25">
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.16em] text-[#DFCBA4] mb-3">
              Harga Grosir Karton
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.12] text-balance">
              Lebih Hemat untuk Pembelian Karton
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#F8F3E9]/80 leading-relaxed max-w-md">
              Nikmati harga grosir otomatis pada varian pilihan kemasan dus 250 g, 500 g,
              1 kg, hingga 3 kg saat jumlah pesanan mencapai 1 karton.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#C5A46D] text-[#2C1B14] text-sm font-semibold hover:bg-[#DFCBA4] transition-colors rounded-sm whitespace-nowrap"
              >
                <span>Lihat Katalog</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={buildGeneralWhatsappUrl(
                  'Halo Admin DATE HOUSE, saya ingin berkonsultasi mengenai harga grosir pembelian karton. Terima kasih.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#DFCBA4] hover:text-white underline underline-offset-4 decoration-[#C5A46D]/70 whitespace-nowrap"
              >
                Konsultasi Grosir
              </a>
            </div>
          </div>
          <div className="lg:col-span-6 min-h-[280px] sm:min-h-[340px] lg:min-h-full relative bg-[#2C1B14]">
            <SafeImage
              src={REAL_PHOTOS.ajwaRoyal3kg}
              alt="Kurma Ajwa Organik Royal kemasan dus 3 kg"
              fallbackLabel="Harga Grosir Karton"
              className="w-full h-full object-cover object-[50%_55%]"
            />
          </div>
        </div>
      </section>

      {/* PRODUK TERBARU */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-16 lg:pb-22">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#40291F]/12 mb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#75452D] mb-2">
              Baru Hadir
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#40291F]">
              Produk Terbaru
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#40291F] hover:text-[#75452D] transition-colors self-start sm:self-auto whitespace-nowrap"
          >
            <span className="underline underline-offset-4 decoration-[#C5A46D]">
              Buka Katalog Lengkap
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetail={onViewDetail}
            />
          ))}
        </div>
      </section>

      {/* KEUNGGULAN TOKO */}
      <section className="bg-[#EFE7D8]/70 border-y border-[#40291F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-22">
          <div className="max-w-xl mb-12">
            <p className="text-xs font-medium tracking-[0.14em] text-[#75452D] mb-2">
              Mengapa {SITE_CONFIG.brandName}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#40291F] text-balance">
              Dirancang untuk Kemudahan dan Ketenangan Memilih Kurma
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {STORE_PILLARS.map((item) => (
              <div
                key={item.index}
                className="pt-5 border-t border-[#40291F]/18 flex flex-col"
              >
                <span className="font-display text-xl text-[#C5A46D] font-semibold tabular-nums">
                  {item.index}.
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#40291F] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#40291F]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA WHATSAPP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-22">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-medium tracking-[0.16em] text-[#75452D] mb-3">
            Layanan Pemesanan
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#40291F] text-balance leading-tight">
            Siap Memesan Kurma Pilihan Anda?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#40291F]/75 leading-relaxed">
            Tidak perlu registrasi atau checkout rumit. Hubungi admin kami melalui
            WhatsApp untuk cek stok terbaru, harga terkini, dan estimasi pengiriman.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={buildGeneralWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#40291F] text-[#F8F3E9] text-sm font-semibold hover:bg-[#75452D] transition-colors rounded-sm whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#DFCBA4]" />
              <span>Pesan via WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#40291F]/25 text-[#40291F] text-sm font-medium hover:border-[#40291F] hover:bg-white/60 transition-colors rounded-sm whitespace-nowrap"
            >
              <span>Jelajahi Katalog</span>
            </button>
          </div>
          <p className="mt-6 text-xs text-[#40291F]/55">
            {SITE_CONFIG.pricingDisclaimer}
          </p>
        </div>
      </section>
    </div>
  );
}
