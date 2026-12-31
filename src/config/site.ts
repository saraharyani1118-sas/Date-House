/**
 * Konfigurasi utama website DATE HOUSE.
 * Ganti nilai di bawah ini untuk menyesuaikan identitas toko dan nomor WhatsApp admin.
 */
export const SITE_CONFIG = {
  brandName: 'DATE HOUSE',
  tagline: 'Premium Dates, Naturally Sweet.',
  subTagline: 'Pilihan kurma berkualitas untuk menemani setiap momen istimewa.',

  /**
   * Nomor WhatsApp Admin dalam format kode negara Indonesia (62) tanpa tanda + atau spasi.
   * Contoh: '6281234567890'
   */
  whatsappNumber: '6287711036454',

  /**
   * Pesan default untuk tombol konsultasi/floating WhatsApp.
   */
  defaultWhatsappGreeting:
    'Halo Admin DATE HOUSE, saya ingin bertanya mengenai ketersediaan stok dan katalog kurma terbaru. Terima kasih.',

  /**
   * Informasi announcement bar di bagian paling atas.
   * Ubah teks sesuai promo yang sedang berjalan.
   */
  announcement: {
    enabled: true,
    text: 'Tersedia pembelian satuan dan harga grosir per karton pada varian pilihan via WhatsApp.',
    linkLabel: 'Lihat Katalog',
  },

  /**
   * Informasi kontak toko (placeholder — silakan sesuaikan dengan data asli Anda).
   */
  contact: {
    displayPhone: '0877-1103-6454',
    email: '',
    address: '',
    city: 'Indonesia',
    hours: 'Senin – Sabtu, 09.00 – 17.00 WIB',
    instagram: '@datehouse.id',
  },

  /**
   * Catatan transparan tentang data harga & ketersediaan produk.
   */
  pricingDisclaimer:
    'Tersedia harga satuan dan harga grosir per karton pada varian tertentu. Konfirmasi ketersediaan stok terbaru dan ongkos kirim melalui WhatsApp admin.',
} as const;
