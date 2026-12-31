import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { ALL_CATEGORIES } from '../data/products';
import type { PageRoute, ProductCategory } from '../types/catalog';
import { buildGeneralWhatsappUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onSelectCategory: (category: ProductCategory) => void;
}

export function Footer({ onNavigate, onSelectCategory }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#40291F] text-[#F8F3E9] border-t border-[#C5A46D]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-3xl font-semibold tracking-[0.14em] text-[#F8F3E9] hover:text-[#DFCBA4] transition-colors"
            >
              {SITE_CONFIG.brandName}
            </button>
            <p className="text-sm text-[#F8F3E9]/75 leading-relaxed max-w-sm">
              {SITE_CONFIG.subTagline} Seluruh pemesanan dan konfirmasi ketersediaan
              dilayani langsung oleh admin kami melalui WhatsApp.
            </p>
            <div className="pt-2">
              <a
                href={buildGeneralWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#C5A46D] text-[#2C1B14] hover:bg-[#DFCBA4] transition-colors rounded-sm whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Pesan via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#DFCBA4]">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F3E9]/75">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="hover:text-white transition-colors"
                >
                  Katalog Produk
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors"
                >
                  Tentang Kami
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('faq')}
                  className="hover:text-white transition-colors"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors"
                >
                  Kontak Kami
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#DFCBA4]">
              Kategori Kurma
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm text-[#F8F3E9]/75">
              {ALL_CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="hover:text-white transition-colors text-left"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact summary */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#DFCBA4]">
              Kontak Admin
            </h3>
            <div className="space-y-2 text-sm text-[#F8F3E9]/75 leading-relaxed">
              <p>{SITE_CONFIG.contact.displayPhone}</p>
              {SITE_CONFIG.contact.email && <p>{SITE_CONFIG.contact.email}</p>}
              <p>{SITE_CONFIG.contact.hours}</p>
              {SITE_CONFIG.contact.address && (
                <p className="text-[#F8F3E9]/60">{SITE_CONFIG.contact.address}</p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#F8F3E9]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#F8F3E9]/60">
          <p>
            © {year} {SITE_CONFIG.brandName}. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
