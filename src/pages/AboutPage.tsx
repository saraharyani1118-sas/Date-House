import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { SITE_CONFIG } from '../config/site';
import { CATALOG_IMAGES } from '../data/products';
import type { PageRoute } from '../types/catalog';
import { buildGeneralWhatsappUrl } from '../utils/whatsapp';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 border-b border-[#40291F]/12">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-medium tracking-[0.16em] text-[#75452D]">
            Tentang {SITE_CONFIG.brandName}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#40291F] leading-tight text-balance">
            Menghadirkan Pilihan Kurma Berkualitas
          </h1>
          <p className="text-sm sm:text-base text-[#40291F]/80 leading-relaxed">
            {SITE_CONFIG.brandName} hadir sebagai katalog kurma pilihan untuk memudahkan
            keluarga, penikmat camilan alami, dan penyelenggara acara dalam menemukan
            berbagai varian pilihan—mulai dari Kurma Ajwa, Sukari, Ruthob, Medjool,
            Mixed Almond, hingga Kismis.
          </p>
          <p className="text-sm sm:text-base text-[#40291F]/75 leading-relaxed">
            Kami mengutamakan kemudahan bertransaksi secara personal. Setiap pertanyaan
            seputar karakter rasa, pilihan berat kemasan, maupun penyiapan bingkisan
            dilayani langsung oleh tim admin melalui WhatsApp.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] overflow-hidden bg-[#EFE7D8] border border-[#40291F]/10">
            <SafeImage
              src={CATALOG_IMAGES.hero}
              alt={`Koleksi kurma ${SITE_CONFIG.brandName}`}
              fallbackLabel={SITE_CONFIG.brandName}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Principles */}
      <div className="py-14 border-b border-[#40291F]/12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
        <div className="pt-4 border-t border-[#C5A46D]">
          <span className="font-display text-lg text-[#C5A46D] font-semibold">01.</span>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#40291F]">
            Kurasi yang Jelas
          </h2>
          <p className="mt-2 text-sm text-[#40291F]/75 leading-relaxed">
            Setiap varian dikelompokkan berdasarkan karakter buah dan kebutuhannya agar
            pelanggan mudah memilih sesuai preferensi rasa maupun keperluan hadiah.
          </p>
        </div>
        <div className="pt-4 border-t border-[#C5A46D]">
          <span className="font-display text-lg text-[#C5A46D] font-semibold">02.</span>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#40291F]">
            Komunikasi Langsung
          </h2>
          <p className="mt-2 text-sm text-[#40291F]/75 leading-relaxed">
            Tidak perlu login atau formulir panjang. Cukup pilih varian dan jumlah, lalu
            lanjutkan konfirmasi stok dan harga terbaru langsung dengan admin WhatsApp.
          </p>
        </div>
        <div className="pt-4 border-t border-[#C5A46D]">
          <span className="font-display text-lg text-[#C5A46D] font-semibold">03.</span>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#40291F]">
            Siap untuk Momen Spesial
          </h2>
          <p className="mt-2 text-sm text-[#40291F]/75 leading-relaxed">
            Selain konsumsi harian, kami juga menyediakan harga grosir per karton pada
            varian dus pilihan sesuai jumlah kebutuhan Anda.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="pt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-3xl font-semibold text-[#40291F]">
            Ingin mengenal varian kami lebih dekat?
          </h2>
          <p className="mt-1.5 text-sm text-[#40291F]/70">
            Jelajahi katalog atau tanyakan rekomendasi varian yang cocok melalui WhatsApp.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#40291F] text-[#F8F3E9] text-sm font-semibold hover:bg-[#75452D] transition-colors rounded-sm whitespace-nowrap"
          >
            <span>Lihat Katalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={buildGeneralWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 border border-[#40291F]/25 text-[#40291F] text-sm font-medium hover:border-[#40291F] transition-colors rounded-sm whitespace-nowrap"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#75452D]" />
            <span>Chat Admin</span>
          </a>
        </div>
      </div>
    </div>
  );
}
