import { SITE_CONFIG } from '../config/site';

/**
 * Membersihkan nomor telepon agar hanya berisi angka dengan kode negara 62.
 */
function sanitizePhoneNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

/**
 * Membuat URL WhatsApp Click to Chat API (https://wa.me/...) dengan pesan otomatis.
 */
export function buildWhatsappUrl(message: string): string {
  const phone = sanitizePhoneNumber(SITE_CONFIG.whatsappNumber);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/**
 * Format pesan pemesanan produk otomatis sesuai standar yang diminta.
 */
export function buildProductOrderMessage(params: {
  productName: string;
  variantLabel: string;
  quantity: number;
  unitLabel?: string;
  unitPrice?: number | null;
  subtotal?: number | null;
  isWholesale?: boolean;
}): string {
  const unit = params.unitLabel ?? 'pcs';
  const lines = [
    'Halo, saya tertarik untuk memesan produk berikut:',
    '',
    `Produk: ${params.productName}`,
    `Varian: ${params.variantLabel}`,
    `Jumlah: ${params.quantity} ${unit}${params.isWholesale ? ' (Harga Karton/Grosir)' : ''}`,
  ];

  if (params.unitPrice !== null && params.unitPrice !== undefined) {
    lines.push(`Harga Satuan: ${formatRupiah(params.unitPrice)} / ${unit}`);
  }
  if (params.subtotal !== null && params.subtotal !== undefined) {
    lines.push(`Estimasi Total: ${formatRupiah(params.subtotal)}`);
  }

  lines.push(
    '',
    'Mohon informasi ketersediaan stok dan pemesanannya.',
    '',
    'Terima kasih.'
  );

  return lines.join('\n');
}

/**
 * Membuka tautan WhatsApp di tab baru secara aman.
 */
export function buildGeneralWhatsappUrl(customMessage?: string): string {
  return buildWhatsappUrl(customMessage ?? SITE_CONFIG.defaultWhatsappGreeting);
}

/**
 * Format harga Rupiah atau label placeholder bila harga belum diisi.
 */
export function formatRupiah(amount: number | null): string {
  if (amount === null || Number.isNaN(amount)) {
    return 'Harga via WhatsApp';
  }
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Menghitung persentase diskon otomatis bila harga normal & harga promo tersedia.
 */
export function getDiscountPercent(
  normalPrice: number | null,
  salePrice: number | null
): number | null {
  if (
    normalPrice === null ||
    salePrice === null ||
    normalPrice <= 0 ||
    salePrice >= normalPrice
  ) {
    return null;
  }
  return Math.round(((normalPrice - salePrice) / normalPrice) * 100);
}
