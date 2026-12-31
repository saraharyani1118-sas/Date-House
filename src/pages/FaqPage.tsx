import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { SITE_CONFIG } from '../config/site';
import { FAQ_ITEMS } from '../data/products';
import { buildGeneralWhatsappUrl } from '../utils/whatsapp';

export function FaqPage() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      <div className="pb-8 border-b border-[#40291F]/12">
        <p className="text-xs font-medium tracking-[0.16em] text-[#75452D] mb-2">
          Bantuan & Informasi
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#40291F]">
          Pertanyaan yang Sering Diajukan
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#40291F]/75 max-w-2xl leading-relaxed">
          Temukan jawaban ringkas seputar cara pemesanan, pengemasan, penyimpanan kurma,
          serta ketentuan harga grosir karton di {SITE_CONFIG.brandName}.
        </p>
      </div>

      <div className="divide-y divide-[#40291F]/12 border-b border-[#40291F]/12">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="py-1">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : item.id)}
                className="w-full py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] rounded-sm"
              >
                <span className="font-display text-xl sm:text-2xl font-semibold text-[#40291F] leading-snug">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#75452D] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="pb-6 pr-8 text-sm sm:text-base text-[#40291F]/78 leading-relaxed animate-soft-fade">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-12 p-6 sm:p-8 bg-white border border-[#40291F]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#40291F]">
            Masih punya pertanyaan lain?
          </h2>
          <p className="mt-1 text-sm text-[#40291F]/70">
            Tim admin kami siap membantu menjawab pertanyaan Anda langsung melalui WhatsApp.
          </p>
        </div>
        <a
          href={buildGeneralWhatsappUrl(
            'Halo Admin DATE HOUSE, saya memiliki beberapa pertanyaan terkait produk dan pemesanan. Terima kasih.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#40291F] text-[#F8F3E9] text-sm font-semibold hover:bg-[#75452D] transition-colors rounded-sm whitespace-nowrap shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4 text-[#DFCBA4]" />
          <span>Tanya via WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
