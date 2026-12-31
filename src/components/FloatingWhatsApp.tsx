import { buildGeneralWhatsappUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FloatingWhatsAppProps {
  /** Sembunyikan di mobile saat PDP menampilkan sticky bottom bar agar tidak tumpang tindih */
  hideOnMobile?: boolean;
}

export function FloatingWhatsApp({ hideOnMobile = false }: FloatingWhatsAppProps) {
  return (
    <a
      href={buildGeneralWhatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi Admin DATE HOUSE melalui WhatsApp"
      className={`fixed bottom-5 right-5 z-40 group items-center gap-2.5 bg-[#40291F] text-[#F8F3E9] border border-[#C5A46D]/60 shadow-[0_8px_24px_rgba(44,27,20,0.28)] hover:bg-[#75452D] hover:-translate-y-0.5 transition-all duration-200 rounded-full p-3.5 sm:px-4 sm:py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F3E9] ${
        hideOnMobile ? 'hidden md:inline-flex' : 'inline-flex'
      }`}
    >
      <WhatsAppIcon className="w-5 h-5 text-[#DFCBA4] shrink-0" />
      <span className="hidden sm:inline text-xs font-semibold tracking-[0.04em] whitespace-nowrap">
        Chat Admin
      </span>
    </a>
  );
}
