import { useState, type FormEvent } from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { SITE_CONFIG } from '../config/site';
import { buildGeneralWhatsappUrl, buildWhatsappUrl } from '../utils/whatsapp';

export function ContactPage() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Pemesanan Produk');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const composed = [
      `Halo Admin ${SITE_CONFIG.brandName},`,
      '',
      `Nama: ${name.trim() || '-'}`,
      `Keperluan: ${topic}`,
      `Pesan: ${message.trim() || 'Saya ingin menanyakan informasi produk dan ketersediaan stok.'}`,
      '',
      'Terima kasih.',
    ].join('\n');

    window.open(buildWhatsappUrl(composed), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      <div className="pb-8 border-b border-[#40291F]/12 max-w-2xl">
        <p className="text-xs font-medium tracking-[0.16em] text-[#75452D] mb-2">
          Hubungi Kami
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#40291F]">
          Kontak {SITE_CONFIG.brandName}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#40291F]/75 leading-relaxed">
          Untuk konfirmasi harga terbaru, ketersediaan stok, atau pemesanan grosir per
          karton, silakan hubungi kami melalui WhatsApp atau formulir pesan di samping.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Direct contact info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-6 divide-y divide-[#40291F]/10">
            <div className="flex items-start gap-4 pt-1">
              <Phone className="w-5 h-5 text-[#C5A46D] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <h2 className="text-xs font-semibold tracking-[0.08em] text-[#75452D]">
                  WhatsApp Admin
                </h2>
                <p className="mt-1 text-base font-medium text-[#40291F]">
                  {SITE_CONFIG.contact.displayPhone}
                </p>
                <a
                  href={buildGeneralWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-xs font-medium text-[#75452D] underline underline-offset-4 decoration-[#C5A46D] hover:text-[#40291F]"
                >
                  Mulai chat sekarang
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-6">
              <Clock className="w-5 h-5 text-[#C5A46D] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <h2 className="text-xs font-semibold tracking-[0.08em] text-[#75452D]">
                  Jam Operasional
                </h2>
                <p className="mt-1 text-sm text-[#40291F]/85 leading-relaxed">
                  {SITE_CONFIG.contact.hours}
                </p>
              </div>
            </div>

            {SITE_CONFIG.contact.email && (
              <div className="flex items-start gap-4 pt-6">
                <Mail className="w-5 h-5 text-[#C5A46D] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="text-xs font-semibold tracking-[0.08em] text-[#75452D]">
                    Email
                  </h2>
                  <p className="mt-1 text-sm text-[#40291F]/85">
                    {SITE_CONFIG.contact.email}
                  </p>
                </div>
              </div>
            )}

            {SITE_CONFIG.contact.address && (
              <div className="flex items-start gap-4 pt-6">
                <MapPin className="w-5 h-5 text-[#C5A46D] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="text-xs font-semibold tracking-[0.08em] text-[#75452D]">
                    Alamat
                  </h2>
                  <p className="mt-1 text-sm text-[#40291F]/85 leading-relaxed">
                    {SITE_CONFIG.contact.address}
                  </p>
                </div>
              </div>
            )}
          </div>

          <p className="text-xs text-[#40291F]/55 leading-relaxed">
            Seluruh detail kontak di atas dapat diperbarui langsung melalui satu file
            konfigurasi (<code className="text-[#40291F]/75">src/config/site.ts</code>).
          </p>
        </div>

        {/* Right: Quick WhatsApp message composer */}
        <div className="lg:col-span-7 bg-white border border-[#40291F]/10 p-6 sm:p-8">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#40291F]">
            Kirim Pesan Cepat via WhatsApp
          </h2>
          <p className="mt-1.5 text-sm text-[#40291F]/70">
            Isi rincian singkat di bawah ini, lalu klik tombol untuk membuka percakapan
            WhatsApp dengan pesan yang sudah tersusun rapi.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold text-[#40291F] mb-1.5"
              >
                Nama Anda
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Budi Santoso"
                className="w-full h-11 px-3.5 bg-[#FBF8F2] border border-[#40291F]/18 text-sm text-[#40291F] placeholder:text-[#40291F]/40 focus:outline-none focus:border-[#C5A46D] focus:ring-1 focus:ring-[#C5A46D] rounded-sm"
              />
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="block text-xs font-semibold text-[#40291F] mb-1.5"
              >
                Keperluan
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full h-11 px-3.5 bg-[#FBF8F2] border border-[#40291F]/18 text-sm text-[#40291F] focus:outline-none focus:border-[#C5A46D] focus:ring-1 focus:ring-[#C5A46D] rounded-sm"
              >
                <option value="Pemesanan Produk">Pemesanan Produk</option>
                <option value="Pembelian Grosir / Karton">Pembelian Grosir / Karton</option>
                <option value="Cek Harga & Stok Terbaru">Cek Harga & Stok Terbaru</option>
                <option value="Pertanyaan Lainnya">Pertanyaan Lainnya</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-[#40291F] mb-1.5"
              >
                Pesan
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan varian, perkiraan jumlah, atau pertanyaan Anda..."
                className="w-full p-3.5 bg-[#FBF8F2] border border-[#40291F]/18 text-sm text-[#40291F] placeholder:text-[#40291F]/40 focus:outline-none focus:border-[#C5A46D] focus:ring-1 focus:ring-[#C5A46D] rounded-sm resize-y"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#40291F] text-[#F8F3E9] text-sm font-semibold hover:bg-[#75452D] transition-colors rounded-sm"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#DFCBA4]" />
              <span>Lanjutkan ke WhatsApp</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
