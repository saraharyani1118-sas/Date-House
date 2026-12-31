import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import type { PageRoute } from '../types/catalog';
import { buildGeneralWhatsappUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Beranda' },
  { route: 'catalog', label: 'Katalog' },
  { route: 'about', label: 'Tentang Kami' },
  { route: 'faq', label: 'FAQ' },
  { route: 'contact', label: 'Kontak' },
];

export function Header({ activeRoute, onNavigate }: HeaderProps) {
  const [showAnnouncement, setShowAnnouncement] = useState(
    Boolean(SITE_CONFIG.announcement.enabled)
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const isNavActive = (route: PageRoute) => {
    if (route === 'catalog' && activeRoute === 'detail') return true;
    return activeRoute === route;
  };

  return (
    <div className="sticky top-0 z-40 w-full">
      {showAnnouncement && (
        <div className="bg-[#40291F] text-[#F8F3E9] px-4 h-9 flex items-center justify-center relative text-xs">
          <p className="truncate pr-7 text-center tracking-[0.01em]">
            <span>{SITE_CONFIG.announcement.text}</span>
            <button
              type="button"
              onClick={() => handleLinkClick('catalog')}
              className="ml-2 underline underline-offset-4 decoration-[#C5A46D] text-[#DFCBA4] hover:text-white transition-colors whitespace-nowrap"
            >
              {SITE_CONFIG.announcement.linkLabel}
            </button>
          </p>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Tutup pengumuman"
            className="absolute right-2 sm:right-4 p-1.5 text-[#DFCBA4] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A46D]"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <header className="bg-[#F8F3E9]/95 backdrop-blur-sm border-b border-[#40291F]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="font-display text-2xl sm:text-[26px] font-semibold tracking-[0.14em] text-[#40291F] hover:text-[#75452D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] rounded-sm"
          >
            {SITE_CONFIG.brandName}
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7 lg:gap-8 text-sm font-medium text-[#40291F]/80"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.route);
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] rounded-sm ${
                    active ? 'text-[#40291F] font-semibold' : 'hover:text-[#75452D]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C5A46D]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={buildGeneralWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-[0.04em] bg-[#40291F] text-[#F8F3E9] hover:bg-[#75452D] transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F3E9]"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#DFCBA4]" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#40291F] hover:text-[#75452D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] rounded-sm"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown navigation */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigasi seluler"
            className="md:hidden bg-[#FBF8F2] border-t border-[#40291F]/10 px-4 py-4 animate-soft-fade"
          >
            <div className="flex flex-col divide-y divide-[#40291F]/8">
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(item.route);
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleLinkClick(item.route)}
                    className={`py-3.5 text-left text-base flex items-center justify-between transition-colors ${
                      active
                        ? 'text-[#40291F] font-semibold'
                        : 'text-[#40291F]/80 hover:text-[#75452D]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="w-4 h-[1.5px] bg-[#C5A46D]" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
            <div className="pt-4">
              <a
                href={buildGeneralWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#40291F] text-[#F8F3E9] text-sm font-medium rounded-sm hover:bg-[#75452D] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#DFCBA4]" />
                <span>Hubungi via WhatsApp</span>
              </a>
            </div>
          </nav>
        )}
      </header>
    </div>
  );
}
