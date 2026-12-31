export type ProductCategory =
  | 'Kurma Ajwa'
  | 'Kurma Sukari'
  | 'Kurma Ruthob'
  | 'Kurma Medjool'
  | 'Kurma Mixed Almond'
  | 'Kismis';

export type ProductLabel = 'Best Seller' | 'New Arrival' | 'Promo';

export type AvailabilityStatus = 'Tersedia' | 'Pre-Order' | 'Stok Terbatas' | 'Habis';

export interface ProductVariant {
  id: string;
  label: string;
  /**
   * Path foto khusus varian (bila tersedia). Akan otomatis ditampilkan saat varian dipilih.
   */
  image?: string;
  /**
   * Harga normal dalam Rupiah (contoh: 120000).
   * Biarkan null bila harga belum dikonfirmasi (akan tampil sebagai Placeholder).
   */
  normalPrice: number | null;
  /**
   * Harga promo / jual dalam Rupiah jika sedang diskon.
   * Biarkan null bila tidak ada promo atau harga belum dikonfirmasi.
   */
  salePrice: number | null;
  /**
   * Harga grosir per dus/pcs saat pembelian mencapai 1 karton (cartonSize).
   */
  wholesalePrice?: number | null;
  /**
   * Jumlah dus/unit dalam 1 karton untuk mendapatkan harga grosir.
   */
  cartonSize?: number;
  /**
   * Minimal jumlah pembelian untuk varian ini (contoh: 28 untuk 7 Ajwa).
   */
  minOrderQty?: number;
  /**
   * Satuan tampilan jumlah (default: 'pcs', atau 'dus').
   */
  unitLabel?: string;
}

export interface ProductInfoRow {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  /**
   * Merek produk (contoh: 'Castle Farms', 'Baladiy Farms').
   */
  brand?: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  /**
   * Daftar path gambar produk (gambar pertama digunakan sebagai cover utama).
   */
  images: string[];
  /**
   * Harga normal utama untuk tampilan kartu produk (diisi dalam Rupiah atau null jika placeholder).
   */
  normalPrice: number | null;
  /**
   * Harga jual/promo utama. Bila lebih kecil dari normalPrice, persentase diskon dihitung otomatis.
   */
  salePrice: number | null;
  /**
   * Teks ukuran/kemasan default pada kartu produk.
   */
  weightSummary: string;
  /**
   * Pilihan varian berat atau kemasan di halaman detail produk.
   */
  variants: ProductVariant[];
  labels: ProductLabel[];
  availability: AvailabilityStatus;
  packagingInfo: string;
  productDetails: ProductInfoRow[];
  /**
   * Urutan untuk menampilkan produk terbaru (semakin besar semakin baru).
   */
  arrivalOrder: number;
}

export interface CategoryMeta {
  id: ProductCategory;
  title: string;
  subtitle: string;
  image: string;
}

export type PageRoute = 'home' | 'catalog' | 'detail' | 'about' | 'faq' | 'contact';
