import type { CategoryMeta, Product, ProductCategory } from '../types/catalog';

/**
 * Aset gambar studio lokal (untuk hero dan produk yang belum memiliki foto unggahan).
 */
export const CATALOG_IMAGES = {
  hero: '/src/assets/images/hero_dates_banner_1798559100374.jpg',
  sukariStudio: '/src/assets/images/product_sukari_alqassim_1798559099152.jpg',
  ajwaStudio: '/src/assets/images/product_ajwa_premium_1798559099562.jpg',
  sukariAlmondStudio: '/src/assets/images/product_sukari_almond_1798559101842.jpg',
} as const;

/**
 * Foto asli produk yang diunggah pengguna (rasio seragam 1000×1200 / 5:6).
 */
export const REAL_PHOTOS = {
  ajwaRoyal3kg: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_16.34.50_c7d2fe82.jpeg',
  ajwaMedium250g: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_16.35.23_aed760f2.jpeg',
  ajwaMedium1kg: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_16.35.29_6256ec0e.jpeg',
  ajwaPremium1kg: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_16.35.32_2b972c0c.jpeg',
  ajwaDelight3kg: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_16.40.39_2e48ac7d.jpeg',
  ajwa7Pcs70g: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_16.40.40_f2428578.jpeg',
  sukariEmber850g: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_16.40.42_77b4eea5.jpeg',
  sukariCastle3kg: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_16.40.43_24eb56b4.jpeg',
  ajwaLuxury3kg: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_16.40.58_d4a90419.jpeg',
  ajwaMedium500g: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_16.48.24__1__9b4c682f.jpeg',
  sukariBox1kg: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_16.48.24__2__5f9d7c00.jpeg',
  ajwaPremium500g: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_16.48.24_cc07a9e1.jpeg',
  sukariBaladiy3kg: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_16.48.25_56038df9.jpeg',
  sukariAlmond250g: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_16.51.23_fe23ec1e.jpeg',
  sukariAlmond500g: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_16.51.24_4ca77b35.jpeg',
  sukariAlmond850g: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_15.05.21_8b567775.jpeg',
  sukariAsalah3kg: '/assets/aistudio/image_d5b57f6b.png',
  sukariAsalahPouch: '/assets/aistudio/image_26f13bd0.png',
  ajwaBaraka500g: '/assets/aistudio/ajwa_baraka_500g_nologo.jpg',
  ajwaBaraka1kg: '/assets/aistudio/ajwa_baraka_1kg_nologo.jpg',
  ajwaBaraka5kg: '/assets/aistudio/ajwa_baraka_5kg_nologo.png',
  kismisSimin: '/assets/aistudio/kismis_simin_nologo.png',
  ruthobLibya1kg: '/assets/aistudio/ruthob_libya_nologo.png',
  medjoolPremium: '/assets/aistudio/image_07c7f909.png',
  medjoolClassic: '/assets/aistudio/image_b3b38e94.png',
  sukari3kgAngle1: '/assets/aistudio/sukari_3kg_angle1.jpg',
  sukari3kgAngle2: '/assets/aistudio/sukari_3kg_angle2.jpg',
  sukari3kgFront: '/assets/aistudio/sukari_3kg_front.jpg',
  sukari3kgTop: '/assets/aistudio/sukari_3kg_top.jpg',
  sukariNutrition: '/assets/aistudio/imgi_69_id-11134207-7quky-lj3n88ml7bmec3_623aeffb.jpg',
  ajwaPrem1kgBox: '/assets/aistudio/ajwa_prem_1kg_box.jpg',
  ajwaPrem1kgCloseup: '/assets/aistudio/ajwa_prem_1kg_closeup.jpg',
  ajwaPrem1kgHand: '/assets/aistudio/ajwa_prem_1kg_hand.jpg',
  ajwaPrem1kgTop: '/assets/aistudio/ajwa_prem_1kg_top.jpg',
  ajwaMed1kgFront: '/assets/aistudio/ajwa_med_1kg_front.jpg',
  ajwaMed1kgCloseup: '/assets/aistudio/ajwa_med_1kg_closeup.jpg',
  ajwaMed1kgFlatlay: '/assets/aistudio/ajwa_med_1kg_flatlay.jpg',
  ajwaMed1kgBox: '/assets/aistudio/ajwa_med_1kg_box.jpg',
  ajwaMed1kgTray: '/assets/aistudio/ajwa_med_1kg_tray.jpg',
  ajwaMed1kgAngle: '/assets/aistudio/ajwa_med_1kg_angle.jpg',
  ajwaRoyal3kgAngle: '/assets/aistudio/ajwa_royal_3kg_angle.jpg',
  ajwaRoyal3kgTop: '/assets/aistudio/ajwa_royal_3kg_top.jpg',
  ajwaLuxury3kgTop: '/assets/aistudio/ajwa_luxury_3kg_top.jpg',
  ajwaLuxury3kgAngle: '/assets/aistudio/ajwa_luxury_3kg_angle.jpg',
  ajwaDelight3kgAngle: '/assets/aistudio/ajwa_delight_3kg_angle.jpg',
  ajwaDelight3kgTop: '/assets/aistudio/ajwa_delight_3kg_top.jpg',
  sukariAlmond850gTop: '/assets/aistudio/sukari_almond_850g_top.jpg',
  sukariAlmond850gCloseup: '/assets/aistudio/sukari_almond_850g_closeup.jpg',
  sukariAlmond850gBuckets: '/assets/aistudio/sukari_almond_850g_buckets.jpg',
  sukariAlmond850gOpen: '/assets/aistudio/sukari_almond_850g_open.jpg',
  ajwaLuxuryAlAnshary5kg: '/assets/aistudio/ajwa_luxury_al_anshary_5kg_nologo.png',
  ajwaLuxuryAlAnshary1kg: '/assets/aistudio/ajwa_luxury_al_anshary_1kg_nologo.png',
  ajwaLuxuryAlAnshary500g: '/assets/aistudio/ajwa_luxury_al_anshary_500g_nologo.png',
  medjoolClassic1: '/assets/aistudio/imgi_4_id-11134207-7ras9-m4jvaj5iccqy64_13fa3ff3.jpg',
  medjoolClassic2: '/assets/aistudio/imgi_69_id-11134207-7rasi-m4jvaj5ihz0q34_95b46050.jpg',
  medjoolClassic3: '/assets/aistudio/imgi_8_id-11134207-7rask-m4jvaj5igkgad8_21b06f5c.jpg',
  medjoolClassic4: '/assets/aistudio/imgi_7_id-11134207-7rasf-m4jvaj5if5vu3d_edcfb148.jpg',
  medjoolClassic5: '/assets/aistudio/imgi_6_id-11134207-7rasl-m4jvaj5idrbe81_796ebe1d.jpg',
  medjoolPremium1: '/assets/aistudio/imgi_6_id-11134207-7rasg-m4pi5pr8xke08e_5e29a14e.jpg',
  medjoolPremium2: '/assets/aistudio/imgi_8_id-11134207-7rase-m4pinl0586t4b0_bd6185f9.jpg',
  medjoolPremium3: '/assets/aistudio/imgi_4_id-11134207-7rasf-m4pi5pr8ur94de_2f122085.jpg',
  medjoolPremium4: '/assets/aistudio/imgi_7_id-11134207-7ras8-m4pi5pr8w5tk88_0c4e4433.jpg',
  medjoolPremium5: '/assets/aistudio/imgi_69_id-11134207-7rasg-m4pinl0587b2de_b83ac10f.jpg',
} as const;

export const ALL_CATEGORIES: ProductCategory[] = [
  'Kurma Ajwa',
  'Kurma Sukari',
  'Kurma Ruthob',
  'Kurma Medjool',
  'Kurma Mixed Almond',
  'Kismis',
];

export const CATEGORY_ITEMS: CategoryMeta[] = [
  {
    id: 'Kurma Ajwa',
    title: 'Kurma Ajwa',
    subtitle: 'Medium, Premium, 7 Ajwa, Royal, Luxury, Delight, Makhlut, dan Baraka.',
    image: REAL_PHOTOS.ajwaPremium1kg,
  },
  {
    id: 'Kurma Sukari',
    title: 'Kurma Sukari',
    subtitle: 'Ember 850 g, box 1 kg, dus 3 kg Al Qassim, serta Sukari Asalah Grade A.',
    image: REAL_PHOTOS.sukariBox1kg,
  },
  {
    id: 'Kurma Ruthob',
    title: 'Kurma Ruthob',
    subtitle: 'Ruthob Libya kemasan box 1 kg.',
    image: REAL_PHOTOS.ruthobLibya1kg,
  },
  {
    id: 'Kurma Medjool',
    title: 'Kurma Medjool',
    subtitle: 'Medjool Palestina Premium & Classic kemasan 250 g, 500 g, dan 1 kg.',
    image: REAL_PHOTOS.medjoolPremium,
  },
  {
    id: 'Kurma Mixed Almond',
    title: 'Mixed Almond',
    subtitle: 'Kurma Sukari dengan almond dalam kemasan 250 g, 500 g, dan 850 g.',
    image: REAL_PHOTOS.sukariAlmond250g,
  },
  {
    id: 'Kismis',
    title: 'Kismis',
    subtitle: 'Kismis Simin Golden Raisin: Mutiara Manis & Jumbo Asam Manis 1 kg.',
    image: REAL_PHOTOS.kismisSimin,
  },
];

/**
 * DATA PRODUK LOKAL DATE HOUSE
 * Seluruh harga satuan, harga grosir karton, dan syarat minimal pengambilan
 * mengikuti rencana harga jual yang diberikan pemilik toko.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'dh-ajwa-organik-premium',
    slug: 'kurma-ajwa-organik-premium-castle-farms',
    name: 'Kurma Ajwa Organik Premium Castle Farms',
    brand: 'Castle Farms',
    category: 'Kurma Ajwa',
    shortDescription:
      'Kurma Ajwa Al Madinah grade Premium: 70 g (7 butir, min. 28 pcs), 500 g, dan 1 kg.',
    description: `Nikmati kelezatan Kurma Ajwa Premium Castle Farms, kurma pilihan yang berasal dari Madinah, Arab Saudi. Kurma Ajwa dikenal sebagai Kurma Nabi, memiliki cita rasa manis yang lembut (legit), tekstur empuk, serta warna hitam pekat dengan garis khas pada kulit buahnya.

Kurma Ajwa sangat cocok dikonsumsi setiap hari sebagai camilan sehat, menu berbuka puasa, sahur, oleh-oleh haji & umrah, maupun sebagai sumber energi alami untuk seluruh keluarga.

Keunggulan Kurma Ajwa Castle Farms:
- Kurma Ajwa Premium asli dari Madinah.
- Dipilih dari buah berkualitas dengan ukuran besar dan rasa manis alami.
- Tekstur lembut, legit, dan tidak terlalu kering.
- Menggunakan budidaya dengan pupuk organik.
- Tanpa pestisida.
- Menggunakan air irigasi yang terjamin kebersihannya.
- Diproses secara higienis.
- Memiliki sertifikat Organik Saudi Arabia.
- Memiliki sertifikat Organik Indonesia.
- Memiliki izin edar resmi Kementerian Pertanian RI.
- Dilengkapi barcode resmi untuk keamanan produk.

Hadis Tentang Kurma Ajwa:
Kurma Ajwa dikenal sebagai Kurma Nabi karena disebutkan dalam hadis Rasulullah SAW:
"Barangsiapa mengonsumsi tujuh butir kurma Ajwa pada pagi hari, maka pada hari itu ia tidak akan terkena racun maupun sihir." (HR. Bukhari dan Muslim)

Cara Penyimpanan:
Simpan di tempat yang sejuk dan kering, terhindar dari sinar matahari langsung. Setelah kemasan dibuka, tutup rapat agar kualitas, kelembutan, dan cita rasa kurma tetap terjaga.`,
    images: [
      REAL_PHOTOS.ajwaPremium1kg,
      REAL_PHOTOS.ajwaPremium500g,
      REAL_PHOTOS.ajwa7Pcs70g,
      REAL_PHOTOS.ajwaPrem1kgBox,
      REAL_PHOTOS.ajwaPrem1kgCloseup,
      REAL_PHOTOS.ajwaPrem1kgHand,
      REAL_PHOTOS.ajwaPrem1kgTop,
    ],
    normalPrice: 125000,
    salePrice: null,
    weightSummary: '70 g (7 butir) · 500 g · 1 kg',
    variants: [
      {
        id: 'ajwa-prem-500g',
        label: '500 gram (Box Premium)',
        image: REAL_PHOTOS.ajwaPremium500g,
        normalPrice: 125000,
        salePrice: null,
        wholesalePrice: 120000,
        cartonSize: 12,
        unitLabel: 'dus',
      },
      {
        id: 'ajwa-prem-1kg',
        label: '1 kg (Box Premium)',
        image: REAL_PHOTOS.ajwaPremium1kg,
        normalPrice: 230000,
        salePrice: null,
        wholesalePrice: 225000,
        cartonSize: 6,
        unitLabel: 'dus',
      },
      {
        id: 'ajwa-prem-7butir-70g',
        label: '70 gram (7 butir · Min. 28 pcs)',
        image: REAL_PHOTOS.ajwa7Pcs70g,
        normalPrice: 22000,
        salePrice: null,
        minOrderQty: 28,
        unitLabel: 'pcs',
      },
    ],
    labels: ['Best Seller'],
    availability: 'Tersedia',
    packagingInfo:
      'Box segel bermotif geometris warna gelap dengan tray dalam warna perak. Tersedia 500 g (1 karton isi 12 dus), 1 kg (1 karton isi 6 dus), dan 7 Ajwa 70 g (wajib ambil minimal 28 pcs).',
    productDetails: [
      { label: 'Kategori', value: 'Kurma Ajwa' },
      { label: 'Brand', value: 'Castle Farms' },
      { label: 'Jenis', value: 'Kurma Ajwa Premium Organik' },
      { label: 'Asal', value: 'Madinah, Arab Saudi' },
      { label: 'Tekstur', value: 'Lembut, legit, hitam pekat dengan garis khas' },
      { label: 'Ukuran', value: 'Besar' },
      { label: 'Expired', value: 'Maret 2028' },
      { label: 'Harga 500 gram', value: 'Rp125.000 / dus · Grosir Rp120.000 / dus (1 karton isi 12 dus)' },
      { label: 'Harga 1 kg', value: 'Rp230.000 / dus · Grosir Rp225.000 / dus (1 karton isi 6 dus)' },
      { label: 'Harga 7 Ajwa (70 gram)', value: 'Rp22.000 / pcs (wajib ambil minimal 28 pcs = Rp616.000)' },
      { label: 'Halal Indonesia', value: 'ID32110027550970925' },
      { label: 'PSAT', value: 'PL 327507034460524' },
      { label: 'Organik Saudi', value: 'SNI 6729:2016 No.578-INOFICE/LSO-003-IDN/01/21' },
      { label: 'Organik Indonesia', value: '578-INOFICE/LSO-003-IDN/01/21' },
      { label: 'Saudi Dates Mark', value: 'GGN 4063061077141' },
      { label: 'Nomor pada Kemasan', value: 'KEMTAN RI PL 32.75-C.XX.76-02-00434-10/21' },
      { label: 'Saran Penyimpanan', value: 'Simpan di tempat sejuk dan kering, terhindar dari sinar matahari langsung; tutup rapat setelah dibuka' },
    ],
    arrivalOrder: 17,
  },
  {
    id: 'dh-ajwa-organik-medium',
    slug: 'kurma-ajwa-organik-medium-castle-farms',
    name: 'Kurma Ajwa Organik Medium Castle Farms',
    brand: 'Castle Farms',
    category: 'Kurma Ajwa',
    shortDescription:
      'Pilihan kurma Ajwa grade Medium ukuran 250 g, 500 g, dan 1 kg dengan harga karton.',
    description: `Nikmati kelezatan Kurma Ajwa Natural Organik Castle Farms, kurma pilihan yang berasal dari Madinah, Arab Saudi. Kurma Ajwa dikenal sebagai Kurma Nabi, memiliki cita rasa manis yang lembut (legit), tekstur empuk, serta warna hitam pekat dengan garis khas pada kulit buahnya.

Kurma Ajwa sangat cocok dikonsumsi setiap hari sebagai camilan sehat, menu berbuka puasa, sahur, oleh-oleh haji & umrah, maupun sebagai sumber energi alami untuk seluruh keluarga.

Keunggulan Kurma Ajwa Castle Farms:
- Kurma Ajwa Premium asli dari Madinah.
- Dipilih dari buah berkualitas dengan ukuran besar dan rasa manis alami.
- Tekstur lembut, legit, dan tidak terlalu kering.
- Menggunakan budidaya dengan pupuk organik.
- Tanpa pestisida.
- Menggunakan air irigasi yang terjamin kebersihannya.
- Diproses secara higienis.
- Memiliki sertifikat Organik Saudi Arabia.
- Memiliki sertifikat Organik Indonesia.
- Memiliki izin edar resmi Kementerian Pertanian RI.
- Dilengkapi barcode resmi untuk keamanan produk.

Hadis Tentang Kurma Ajwa:
Kurma Ajwa dikenal sebagai Kurma Nabi karena disebutkan dalam hadis Rasulullah SAW:
"Barangsiapa mengonsumsi tujuh butir kurma Ajwa pada pagi hari, maka pada hari itu ia tidak akan terkena racun maupun sihir." (HR. Bukhari dan Muslim)

Cara Penyimpanan:
Simpan di tempat yang sejuk dan kering, terhindar dari sinar matahari langsung. Setelah kemasan dibuka, tutup rapat agar kualitas, kelembutan, dan cita rasa kurma tetap terjaga.`,
    images: [
      REAL_PHOTOS.ajwaMedium1kg,
      REAL_PHOTOS.ajwaMedium500g,
      REAL_PHOTOS.ajwaMedium250g,
      REAL_PHOTOS.ajwaMed1kgFront,
      REAL_PHOTOS.ajwaMed1kgCloseup,
      REAL_PHOTOS.ajwaMed1kgFlatlay,
      REAL_PHOTOS.ajwaMed1kgBox,
      REAL_PHOTOS.ajwaMed1kgTray,
      REAL_PHOTOS.ajwaMed1kgAngle,
    ],
    normalPrice: 65000,
    salePrice: null,
    weightSummary: '250 g · 500 g · 1 kg (tersedia harga karton)',
    variants: [
      {
        id: 'ajwa-med-250g',
        label: '250 gram (Box Medium)',
        image: REAL_PHOTOS.ajwaMedium250g,
        normalPrice: 65000,
        salePrice: null,
        wholesalePrice: 63000,
        cartonSize: 24,
        unitLabel: 'dus',
      },
      {
        id: 'ajwa-med-500g',
        label: '500 gram (Box Medium)',
        image: REAL_PHOTOS.ajwaMedium500g,
        normalPrice: 120000,
        salePrice: null,
        wholesalePrice: 115000,
        cartonSize: 12,
        unitLabel: 'dus',
      },
      {
        id: 'ajwa-med-1kg',
        label: '1 kg (Box Medium)',
        image: REAL_PHOTOS.ajwaMedium1kg,
        normalPrice: 180000,
        salePrice: null,
        wholesalePrice: 175000,
        cartonSize: 6,
        unitLabel: 'dus',
      },
    ],
    labels: ['Best Seller'],
    availability: 'Tersedia',
    packagingInfo:
      'Box bernuansa krem dengan tray dalam berwarna emas (250 g: 1 karton isi 24 dus; 500 g: 1 karton isi 12 dus; 1 kg: 1 karton isi 6 dus).',
    productDetails: [
      { label: 'Kategori', value: 'Kurma Ajwa' },
      { label: 'Brand', value: 'Castle Farms' },
      { label: 'Jenis', value: 'Kurma Ajwa Natural Organik' },
      { label: 'Asal', value: 'Madinah, Arab Saudi' },
      { label: 'Tekstur', value: 'Lembut, legit, hitam pekat dengan garis khas' },
      { label: 'Ukuran', value: 'Medium' },
      { label: 'Expired', value: 'Maret 2028' },
      { label: 'Harga 250 gram', value: 'Rp65.000 / dus · Grosir Rp63.000 / dus (1 karton isi 24 dus)' },
      { label: 'Harga 500 gram', value: 'Rp120.000 / dus · Grosir Rp115.000 / dus (1 karton isi 12 dus)' },
      { label: 'Harga 1 kg', value: 'Rp180.000 / dus · Grosir Rp175.000 / dus (1 karton isi 6 dus)' },
      { label: 'Halal Indonesia', value: 'ID32110027550970925' },
      { label: 'PSAT', value: 'PL 327507034460524' },
      { label: 'Organik Saudi', value: 'SNI 6729:2016 No.578-INOFICE/LSO-003-IDN/01/21' },
      { label: 'Organik Indonesia', value: '578-INOFICE/LSO-003-IDN/01/21' },
      { label: 'Saudi Dates Mark', value: 'GGN 4063061077141' },
      { label: 'Nomor pada Kemasan', value: 'KEMTAN PSAT-PL 327507031510324' },
      { label: 'Saran Penyimpanan', value: 'Simpan di tempat sejuk dan kering, terhindar dari sinar matahari langsung; tutup rapat setelah dibuka' },
    ],
    arrivalOrder: 16,
  },
  {
    id: 'dh-sukari-alqassim-premium',
    slug: 'kurma-sukari-al-qassim-premium-castle-farms',
    name: 'Kurma Sukari Al Qassim Premium Castle Farms',
    brand: 'Castle Farms',
    category: 'Kurma Sukari',
    shortDescription:
      'Kurma Sukari lembut keemasan: ember 850 g, box 1 kg, dan dus 3 kg (tersedia harga karton).',
    description: `Nikmati kelezatan Kurma Sukari Al Qassim Premium Castle Farms, kurma pilihan berkualitas premium yang berasal dari Al Qassim, Arab Saudi. Dikenal sebagai Golden Dates karena warna keemasannya yang khas, Kurma Sukari memiliki cita rasa manis alami seperti karamel dengan tekstur lembut, juicy, dan lumer di mulut sehingga menjadi salah satu jenis kurma favorit untuk dikonsumsi setiap hari.

Kurma Sukari sangat cocok dinikmati sebagai camilan sehat, menu berbuka puasa dan sahur, oleh-oleh haji & umrah, maupun sebagai sumber energi alami untuk seluruh keluarga.

Keunggulan Kurma Sukari Al Qassim Castle Farms:
- Kurma Sukari Premium asli dari Al Qassim, Arab Saudi.
- Dipilih dari buah berkualitas premium dengan ukuran besar dan rasa manis alami.
- Menggunakan pupuk organik dan tanpa pestisida.
- Memiliki tekstur lembut, juicy, dan tidak terlalu berserat.
- Menggunakan air irigasi yang terjamin kebersihannya.
- Diproses secara higienis untuk menjaga kualitas produk.
- Memiliki izin edar resmi Kementerian Pertanian RI.
- Dilengkapi barcode resmi untuk keamanan produk.
- Dikemas dalam box premium sehingga kualitas produk tetap terjaga.

Kurma Sukari merupakan sumber nutrisi alami yang baik untuk dikonsumsi sehari-hari. Manfaat yang dirasakan dapat berbeda pada setiap individu dan produk ini bukan ditujukan untuk mengobati maupun menyembuhkan penyakit tertentu.

Cara Penyimpanan:
Simpan di tempat yang sejuk dan kering serta terhindar dari sinar matahari langsung. Setelah kemasan dibuka, tutup rapat atau simpan dalam wadah kedap udara agar kualitas, kelembutan, dan cita rasa kurma tetap terjaga.`,
    images: [
      REAL_PHOTOS.sukariBox1kg,
      REAL_PHOTOS.sukariEmber850g,
      REAL_PHOTOS.sukariCastle3kg,
      REAL_PHOTOS.sukari3kgAngle1,
      REAL_PHOTOS.sukari3kgAngle2,
      REAL_PHOTOS.sukari3kgFront,
      REAL_PHOTOS.sukari3kgTop,
      REAL_PHOTOS.sukariNutrition,
    ],
    normalPrice: 75000,
    salePrice: null,
    weightSummary: '850 g (Ember) · 1 kg · 3 kg',
    variants: [
      {
        id: 'sukari-850g',
        label: '850 gram (Ember)',
        image: REAL_PHOTOS.sukariEmber850g,
        normalPrice: 75000,
        salePrice: null,
        unitLabel: 'ember',
      },
      {
        id: 'sukari-1kg',
        label: '1 kg (Box)',
        image: REAL_PHOTOS.sukariBox1kg,
        normalPrice: 85000,
        salePrice: null,
        wholesalePrice: 83000,
        cartonSize: 6,
        unitLabel: 'dus',
      },
      {
        id: 'sukari-3kg',
        label: '3 kg (Dus)',
        image: REAL_PHOTOS.sukariCastle3kg,
        normalPrice: 180000,
        salePrice: null,
        wholesalePrice: 175000,
        cartonSize: 4,
        unitLabel: 'dus',
      },
    ],
    labels: ['Best Seller'],
    availability: 'Tersedia',
    packagingInfo:
      'Tersedia ember tertutup (850 g), kotak karton rapi (1 kg: 1 karton isi 6 dus), dan dus besar (3 kg: 1 karton isi 4 dus).',
    productDetails: [
      { label: 'Kategori', value: 'Kurma Sukari' },
      { label: 'Brand', value: 'Castle Farms' },
      { label: 'Jenis', value: 'Kurma Sukari Al Qassim Premium Organik' },
      { label: 'Asal', value: 'Al Qassim, Arab Saudi' },
      { label: 'Tekstur', value: 'Lembut, juicy, dan manis alami' },
      { label: 'Ukuran', value: 'Besar' },
      { label: 'Expired', value: 'Maret 2028' },
      { label: 'Harga Ember 850 gram', value: 'Rp75.000 / ember' },
      { label: 'Harga Box 1 kg', value: 'Rp85.000 / dus · Grosir Rp83.000 / dus (1 karton isi 6 dus)' },
      { label: 'Harga Dus 3 kg', value: 'Rp180.000 / dus · Grosir Rp175.000 / dus (1 karton isi 4 dus)' },
      { label: 'Nomor Sertifikat Halal', value: 'ID32110027550970925' },
      { label: 'Nomor Izin Edar PSAT', value: 'PL 327507031310224' },
      { label: 'Nomor pada Kemasan 3 kg', value: 'KEMTAN RI PL 32.75-C.XX.76-02-00433-10/21' },
      { label: 'Nilai Gizi (per 100 g)', value: 'Kalori 384 (lemak 95) · Lemak Total 0,25 g · Lemak Jenuh 0 g · Lemak Trans 0 g · Kolesterol 0,25 mg · Natrium 22 mg · Kalsium 5% · Karbohidrat Total 93 g (Serat 7 g, Gula 71 g) · Protein 2 g' },
      { label: 'Saran Penyimpanan', value: 'Simpan di tempat sejuk dan kering, terhindar dari sinar matahari langsung; tutup rapat atau gunakan wadah kedap udara setelah dibuka' },
    ],
    arrivalOrder: 15,
  },
  {
    id: 'dh-sukari-almond-premium',
    slug: 'kurma-sukari-almond-premium-castle-farms',
    name: 'Kurma Sukari Almond Premium Castle Farms',
    brand: 'Castle Farms',
    category: 'Kurma Mixed Almond',
    shortDescription:
      'Perpaduan lembut kurma Sukari dengan kacang almond dalam kemasan 250 g, 500 g, dan ember 850 g.',
    description:
      'Kurma Sukari Almond Premium memadukan manis legit kurma Sukari dengan gurih renyahnya kacang almond. Cocok sebagai sajian camilan pilihan maupun hantaran bernuansa Timur Tengah.',
    images: [
      REAL_PHOTOS.sukariAlmond250g,
      REAL_PHOTOS.sukariAlmond500g,
      REAL_PHOTOS.sukariAlmond850g,
      REAL_PHOTOS.sukariAlmond850gOpen,
      REAL_PHOTOS.sukariAlmond850gBuckets,
      REAL_PHOTOS.sukariAlmond850gTop,
      REAL_PHOTOS.sukariAlmond850gCloseup,
    ],
    normalPrice: 75000,
    salePrice: null,
    weightSummary: '250 g · 500 g · 850 g (Ember)',
    variants: [
      {
        id: 'sukari-almond-250g',
        label: '250 gram (Box)',
        image: REAL_PHOTOS.sukariAlmond250g,
        normalPrice: 75000,
        salePrice: null,
        unitLabel: 'box',
      },
      {
        id: 'sukari-almond-500g',
        label: '500 gram (Box)',
        image: REAL_PHOTOS.sukariAlmond500g,
        normalPrice: 120000,
        salePrice: null,
        unitLabel: 'box',
      },
      {
        id: 'sukari-almond-850g',
        label: '850 gram (Ember)',
        image: REAL_PHOTOS.sukariAlmond850g,
        normalPrice: 175000,
        salePrice: null,
        unitLabel: 'ember',
      },
    ],
    labels: ['New Arrival'],
    availability: 'Tersedia',
    packagingInfo:
      'Box segel dengan tray dalam berwarna perak (250 g & 500 g) serta kemasan ember tertutup (850 g).',
    productDetails: [
      { label: 'Kategori', value: 'Kurma Mixed Almond' },
      { label: 'Harga 250 gram', value: 'Rp75.000 / box' },
      { label: 'Harga 500 gram', value: 'Rp120.000 / box' },
      { label: 'Harga 850 gram (Ember)', value: 'Rp175.000 / ember' },
      { label: 'Alergen', value: 'Mengandung kacang pohon (almond)' },
      { label: 'Logo Sertifikasi Kemasan', value: 'Badan POM & Halal Indonesia (sesuai foto kemasan)' },
    ],
    arrivalOrder: 14,
  },
  {
    id: 'dh-ajwa-royal-3kg',
    slug: 'kurma-ajwa-organik-royal-3kg-castle-farms',
    name: 'Kurma Ajwa Organik Royal 3 kg Castle Farms',
    brand: 'Castle Farms',
    category: 'Kurma Ajwa',
    shortDescription:
      'Varian dus besar Kurma Ajwa Al Madinah grade Royal kemasan 3 kg (1 karton isi 4 dus).',
    description:
      'Kurma Ajwa Organik Royal dalam dus 3 kg cocok untuk persediaan keluarga besar, keperluan berbagi, maupun pemesanan kembali untuk acara dan bingkisan. Dapatkan harga grosir Rp560.000/dus untuk pembelian 1 karton (isi 4 dus).',
    images: [
      REAL_PHOTOS.ajwaRoyal3kg,
      REAL_PHOTOS.ajwaRoyal3kgTop,
      REAL_PHOTOS.ajwaRoyal3kgAngle,
    ],
    normalPrice: 570000,
    salePrice: null,
    weightSummary: '3 kg (1 karton isi 4 dus)',
    variants: [
      {
        id: 'ajwa-royal-3kg',
        label: '3 kg (Dus Royal)',
        image: REAL_PHOTOS.ajwaRoyal3kg,
        normalPrice: 570000,
        salePrice: null,
        wholesalePrice: 560000,
        cartonSize: 4,
        unitLabel: 'dus',
      },
    ],
    labels: ['New Arrival'],
    availability: 'Tersedia',
    packagingInfo: 'Dus karton tebal motif geometris hitam-emas berat bersih 3 kg (1 karton isi 4 dus).',
    productDetails: [
      { label: 'Kategori', value: 'Kurma Ajwa' },
      { label: 'Grade', value: 'Organik Royal (sesuai label kemasan)' },
      { label: 'Harga Satuan', value: 'Rp570.000 / dus' },
      { label: 'Harga Karton', value: 'Rp560.000 / dus (1 karton isi 4 dus)' },
      { label: 'Nomor pada Kemasan', value: '578-INOFICE/LSPr-090-IDN/01/24 · PL 327507034460524' },
      { label: 'Logo Sertifikasi Kemasan', value: 'Organik Indonesia, Saudi Made, Halal Indonesia, GlobalG.A.P.' },
    ],
    arrivalOrder: 13,
  },
  {
    id: 'dh-ajwa-luxury-3kg',
    slug: 'kurma-ajwa-organik-luxury-3kg-castle-farms',
    name: 'Kurma Ajwa Organik Luxury 3 kg Castle Farms',
    brand: 'Castle Farms',
    category: 'Kurma Ajwa',
    shortDescription:
      'Kurma Ajwa Al Madinah grade Luxury kemasan dus 3 kg bernuansa emas (1 karton isi 4 dus).',
    description:
      'Varian dus 3 kg Kurma Ajwa Organik Luxury menawarkan presentasi kotak putih-emas yang rapi untuk kebutuhan stok rumah tangga atau kebutuhan berbagi dalam jumlah lebih banyak.',
    images: [
      REAL_PHOTOS.ajwaLuxury3kg,
      REAL_PHOTOS.ajwaLuxury3kgTop,
      REAL_PHOTOS.ajwaLuxury3kgAngle,
    ],
    normalPrice: 495000,
    salePrice: null,
    weightSummary: '3 kg (1 karton isi 4 dus)',
    variants: [
      {
        id: 'ajwa-luxury-3kg',
        label: '3 kg (Dus Luxury)',
        image: REAL_PHOTOS.ajwaLuxury3kg,
        normalPrice: 495000,
        salePrice: null,
        wholesalePrice: 485000,
        cartonSize: 4,
        unitLabel: 'dus',
      },
    ],
    labels: ['New Arrival'],
    availability: 'Tersedia',
    packagingInfo: 'Dus karton tebal motif geometris putih-emas berat bersih 3 kg (1 karton isi 4 dus).',
    productDetails: [
      { label: 'Kategori', value: 'Kurma Ajwa' },
      { label: 'Grade', value: 'Organik Luxury (sesuai label kemasan)' },
      { label: 'Harga Satuan', value: 'Rp495.000 / dus' },
      { label: 'Harga Karton', value: 'Rp485.000 / dus (1 karton isi 4 dus)' },
      { label: 'Nomor pada Kemasan', value: '578-INOFICE/LSPr-090-IDN/01/24 · PL 327507034460524' },
      { label: 'Logo Sertifikasi Kemasan', value: 'Organik Indonesia, Saudi Made, Halal Indonesia, GlobalG.A.P.' },
    ],
    arrivalOrder: 12,
  },
  {
    id: 'dh-ajwa-delight-3kg',
    slug: 'kurma-ajwa-organik-delight-3kg-castle-farms',
    name: 'Kurma Ajwa Organik Delight 3 kg Castle Farms',
    brand: 'Castle Farms',
    category: 'Kurma Ajwa',
    shortDescription:
      'Kurma Ajwa Al Madinah grade Delight dus karton 3 kg motif marun-emas (1 karton isi 4 dus).',
    description:
      'Kurma Ajwa Organik Delight kemasan 3 kg dirancang untuk kebutuhan konsumsi keluarga atau pembagian dalam porsi besar dengan kemasan dus yang kokoh.',
    images: [
      REAL_PHOTOS.ajwaDelight3kg,
      REAL_PHOTOS.ajwaDelight3kgTop,
      REAL_PHOTOS.ajwaDelight3kgAngle,
    ],
    normalPrice: 405000,
    salePrice: null,
    weightSummary: '3 kg (1 karton isi 4 dus)',
    variants: [
      {
        id: 'ajwa-delight-3kg',
        label: '3 kg (Dus Delight)',
        image: REAL_PHOTOS.ajwaDelight3kg,
        normalPrice: 405000,
        salePrice: null,
        wholesalePrice: 395000,
        cartonSize: 4,
        unitLabel: 'dus',
      },
    ],
    labels: ['New Arrival'],
    availability: 'Tersedia',
    packagingInfo: 'Dus karton tebal motif geometris marun-emas berat bersih 3 kg (1 karton isi 4 dus).',
    productDetails: [
      { label: 'Kategori', value: 'Kurma Ajwa' },
      { label: 'Grade', value: 'Organik Delight (sesuai label kemasan)' },
      { label: 'Harga Satuan', value: 'Rp405.000 / dus' },
      { label: 'Harga Karton', value: 'Rp395.000 / dus (1 karton isi 4 dus)' },
      { label: 'Nomor pada Kemasan', value: '578-INOFICE/LSPr-090-IDN/01/24 · PL 327507034460524' },
      { label: 'Logo Sertifikasi Kemasan', value: 'Organik Indonesia, Saudi Made, Halal Indonesia, GlobalG.A.P.' },
    ],
    arrivalOrder: 11,
  },
  {
    id: 'dh-ajwa-makhlut-3kg',
    slug: 'kurma-ajwa-makhlut-3kg-castle-farms',
    name: 'Kurma Ajwa Makhlut 3 kg Castle Farms',
    brand: 'Castle Farms',
    category: 'Kurma Ajwa',
    shortDescription:
      'Pilihan ekonomis Kurma Ajwa Makhlut kemasan dus 3 kg (1 karton isi 4 dus).',
    description:
      'Kurma Ajwa Makhlut kemasan 3 kg menawarkan pilihan ekonomis untuk konsumsi harian keluarga atau keperluan berbagi. Hubungi admin untuk meminta foto kemasan asli terbaru dan konfirmasi stok.',
    images: [CATALOG_IMAGES.ajwaStudio],
    normalPrice: 320000,
    salePrice: null,
    weightSummary: '3 kg (1 karton isi 4 dus)',
    variants: [
      {
        id: 'ajwa-makhlut-3kg',
        label: '3 kg (Dus Makhlut)',
        normalPrice: 320000,
        salePrice: null,
        wholesalePrice: 310000,
        cartonSize: 4,
        unitLabel: 'dus',
      },
    ],
    labels: ['Promo'],
    availability: 'Tersedia',
    packagingInfo: 'Kemasan dus 3 kg (1 karton isi 4 dus). Foto kemasan asli dapat diminta melalui WhatsApp admin.',
    productDetails: [
      { label: 'Kategori', value: 'Kurma Ajwa' },
      { label: 'Varian', value: 'Ajwa Makhlut' },
      { label: 'Harga Satuan', value: 'Rp320.000 / dus' },
      { label: 'Harga Karton', value: 'Rp310.000 / dus (1 karton isi 4 dus)' },
      { label: 'Status Foto', value: 'Foto ilustrasi — foto kemasan asli tersedia saat konfirmasi admin' },
      { label: 'Saran Penyimpanan', value: 'Simpan di tempat sejuk dan kering' },
    ],
    arrivalOrder: 10,
  },
  {
    id: 'dh-sukari-baladiy-3kg',
    slug: 'kurma-sukari-al-qassim-baladiy-farms-3kg',
    name: 'Kurma Sukari Al Qassim Premium Baladiy Farms 3 kg',
    brand: 'Baladiy Farms',
    category: 'Kurma Sukari',
    shortDescription:
      'Dus 3 kg Kurma Sukari Al Qassim dari Baladiy Farms (1 karton isi 4 dus).',
    description:
      'Pilihan Kurma Sukari Al Qassim Premium kemasan dus 3 kg dari Baladiy Farms. Cocok untuk persediaan keluarga, acara bersama, maupun pembelian stok bulanan dengan harga grosir per karton.',
    images: [REAL_PHOTOS.sukariBaladiy3kg],
    normalPrice: 175000,
    salePrice: null,
    weightSummary: '3 kg (1 karton isi 4 dus)',
    variants: [
      {
        id: 'sukari-baladiy-3kg',
        label: '3 kg (Dus Baladiy Farms)',
        image: REAL_PHOTOS.sukariBaladiy3kg,
        normalPrice: 175000,
        salePrice: null,
        wholesalePrice: 170000,
        cartonSize: 4,
        unitLabel: 'dus',
      },
    ],
    labels: ['Promo'],
    availability: 'Tersedia',
    packagingInfo: 'Dus karton biru-putih-emas berat bersih 3 kg (1 karton isi 4 dus).',
    productDetails: [
      { label: 'Kategori', value: 'Kurma Sukari' },
      { label: 'Merek pada Kemasan', value: 'Baladiy Farms' },
      { label: 'Harga Satuan', value: 'Rp175.000 / dus' },
      { label: 'Harga Karton', value: 'Rp170.000 / dus (1 karton isi 4 dus)' },
      { label: 'Nomor pada Kemasan', value: 'KEMTAN RI PL 32.75-C.XX.76-02-00080-03/22' },
      { label: 'Logo Sertifikasi Kemasan', value: 'Halal Indonesia' },
    ],
    arrivalOrder: 8,
  },
  {
    id: 'dh-sukari-asalah-3kg',
    slug: 'kurma-sukari-asalah-grade-a',
    name: 'Kurma Sukari Asalah Grade A',
    brand: 'Asalah',
    category: 'Kurma Sukari',
    shortDescription:
      'Pilihan Kurma Sukari Asalah Grade A: 500 g (Rp55.000), 1 kg (Rp85.000), dan dus 3 kg (Rp165.000).',
    description: `Kurma Sukari Premium Al Qassim 100% Original Lembut Manis Legit Normal Cocok untuk Berbuka Puasa & Oleh-Oleh Haji Umroh

Keunggulan Produk:
- Original & kualitas premium
- Fresh dengan rasa manis yang Normal
- Tekstur lembut dan daging buah tebal
- Kemasan rapi, cocok untuk hampers & hadiah
- Pilihan favorit untuk oleh-oleh haji & umroh

Kandungan Nutrisi Kurma Sukari:
- Asam amino
- Zat tembaga (copper)
- Florida
- Zat besi
- Vitamin A
- Magnesium
- Potasium

Manfaat Kurma Sukari untuk Kesehatan Tubuh:
- Mengatasi Anemia
- Nutrisi Bagus untuk Diet
- Mencegah Karies Gigi
- Menjaga Kesehatan Mata
- Menurunkan Kolesterol
- Menjaga Kesehatan Kulit & Keseimbangan Cairan Tubuh
- Kaya akan antioksidan
- Dapat membantu mencegah peradangan
- Menyehatkan untuk ibu hamil

Cara penyimpanan:
- Siapkan wadah bersih yang tertutup
- Simpan dalam chiller
- Perhatikan tanggal kadaluarsa`,
    images: [REAL_PHOTOS.sukariAsalah3kg, REAL_PHOTOS.sukariAsalahPouch],
    normalPrice: 55000,
    salePrice: null,
    weightSummary: '500 g · 1 kg · 3 kg',
    variants: [
      {
        id: 'sukari-asalah-500g',
        label: '500 gram (Pouch)',
        image: REAL_PHOTOS.sukariAsalahPouch,
        normalPrice: 55000,
        salePrice: null,
        unitLabel: 'pouch',
      },
      {
        id: 'sukari-asalah-1kg',
        label: '1 kg (Pouch)',
        image: REAL_PHOTOS.sukariAsalahPouch,
        normalPrice: 85000,
        salePrice: null,
        unitLabel: 'pouch',
      },
      {
        id: 'sukari-asalah-3kg',
        label: '3 kg (Dus Grade A)',
        image: REAL_PHOTOS.sukariAsalah3kg,
        normalPrice: 165000,
        salePrice: null,
        wholesalePrice: 160000,
        cartonSize: 4,
        unitLabel: 'dus',
      },
    ],
    labels: ['New Arrival'],
    availability: 'Tersedia',
    packagingInfo:
      'Tersedia standing pouch (500 g & 1 kg) dan dus karton hijau-putih QPACK Deluxe Sukari Dates (3 kg).',
    productDetails: [
      { label: 'Kategori', value: 'Kurma Sukari' },
      { label: 'Merek / Varian', value: 'Asalah Grade A' },
      { label: 'Harga 500 gram', value: 'Rp55.000 / pouch' },
      { label: 'Harga 1 kg', value: 'Rp85.000 / pouch' },
      { label: 'Harga Dus 3 kg', value: 'Rp165.000 / dus · Grosir Rp160.000 / dus (beli minimal 4 dus)' },
      { label: 'Jenis', value: 'Kurma Sukari Al Qoseem Premium' },
      { label: 'Asal', value: 'Arab Saudi' },
      { label: 'Masa Simpan', value: '01 Januari 2028' },
      { label: 'Saran Penyimpanan', value: 'Simpan di tempat sejuk dan kering atau dalam chiller dengan wadah bersih tertutup; hindari paparan sinar matahari langsung' },
      { label: 'Logo Sertifikasi Kemasan', value: 'Halal Indonesia, Badan POM, ISO 22000, GlobalG.A.P.' },
    ],
    arrivalOrder: 18,
  },
  {
    id: 'dh-ajwa-baraka-al-anshary',
    slug: 'kurma-ajwa-baraka-al-anshary',
    name: 'Kurma Ajwa Baraka Al Anshary',
    brand: 'Baraka Al Anshary',
    category: 'Kurma Ajwa',
    shortDescription:
      'Pilihan Kurma Ajwa Baraka Al Anshary: pouch 500 g (Rp100.000), 1 kg (Rp190.000), dan dus 5 kg (Rp890.000).',
    description: `Kurma Ajwa Baraka Al Anshary Premium Asli Madinah

Kurma Ajwa, dikenal sebagai Kurma Nabi, adalah kurma favorit Nabi Muhammad SAW yang berasal dari Madinah. Meski kecil, kurma ini kaya manfaat kesehatan.

Dalam hadist Rasulullah SAW, menganjurkan seseorang untuk mengkonsumsi tujuh butir buah kurma Ajwa setiap pagi. "Barangsiapa mengkonsumsi tujuh butir kurma Ajwah pada pagi hari, maka hari itu ia tidak akan terkena racun maupun sihir." (HR Al-Bukhari dan Muslim).

Berikut 10 keistimewaan atau manfaat Kurma Ajwa yang perlu Anda ketahui:
- Melancarkan saluran pencernaan
- Meningkatkan daya tahan tubuh
- Menstabilkan tekanan darah
- Menjaga kesehatan jantung
- Mencegah diabetes
- Meningkatkan fertilitas
- Membantu ibu hamil dan menyusui
- Menjaga kesehatan tulang
- Mencegah anemia
- Sumber energi

Keunggulan Ajwa Baraka Al Anshary:
- Original asli Madinah
- Ajwa panenan terbaru
- Kemasan premium
- Sudah melalui Quality Control
- Kualitas terbaik InsyaaAllah
- Ajwa organik
- Ukuran jumbo
- Garansi 100% jika kutuan, rusak atau lembek

Kandungan Kurma Ajwa:
- Vitamin esensial
- Magnesium & Kalium
- 15 jenis garam mineral
- 14 asam lemak
- 23 asam amino, dan serat tinggi`,
    images: [
      REAL_PHOTOS.ajwaBaraka5kg,
      REAL_PHOTOS.ajwaBaraka1kg,
      REAL_PHOTOS.ajwaBaraka500g,
    ],
    normalPrice: 100000,
    salePrice: null,
    weightSummary: '500 g · 1 kg · 5 kg (Dus)',
    variants: [
      {
        id: 'ajwa-baraka-500g',
        label: '500 gram (Pouch)',
        image: REAL_PHOTOS.ajwaBaraka500g,
        normalPrice: 100000,
        salePrice: null,
        unitLabel: 'pouch',
      },
      {
        id: 'ajwa-baraka-1kg',
        label: '1 kg (Pouch)',
        image: REAL_PHOTOS.ajwaBaraka1kg,
        normalPrice: 190000,
        salePrice: null,
        unitLabel: 'pouch',
      },
      {
        id: 'ajwa-baraka-5kg',
        label: '5 kg (Dus)',
        image: REAL_PHOTOS.ajwaBaraka5kg,
        normalPrice: 890000,
        salePrice: null,
        unitLabel: 'dus',
      },
    ],
    labels: ['New Arrival'],
    availability: 'Tersedia',
    packagingInfo:
      'Tersedia standing pouch bernuansa krem-hitam-emas (500 g & 1 kg) dan dus karton kuning-hitam Baraka Almadinah For Dates / Al Anshary (5 kg).',
    productDetails: [
      { label: 'Kategori', value: 'Kurma Ajwa' },
      { label: 'Merek / Varian', value: 'Baraka Al Anshary' },
      { label: 'Harga 500 gram', value: 'Rp100.000 / pouch' },
      { label: 'Harga 1 kg', value: 'Rp190.000 / pouch' },
      { label: 'Harga Dus 5 kg', value: 'Rp890.000 / dus' },
      { label: 'Kemasan', value: 'Pouch (500 g & 1 kg) / Dus (5 kg)' },
      { label: 'NOMOR KEMTAN RI', value: 'PL 31.72-C.XX.76-02-00020-02/22' },
      { label: 'Dikemas oleh', value: 'PT Baraka Indo Alanshary, Bekasi 17123, Indonesia' },
      { label: 'Logo Sertifikasi Kemasan', value: 'Halal Indonesia, Badan POM, ISO 22000, GlobalG.A.P.' },
    ],
    arrivalOrder: 19,
  },
  {
    id: 'dh-kismis-simin',
    slug: 'kismis-simin-golden-raisin',
    name: 'Kismis Simin (Golden Raisin)',
    category: 'Kismis',
    shortDescription:
      'Pilihan kismis kuning keemasan kemasan 1 kg: Mutiara Manis (Rp95.000) dan Jumbo Asam Manis (Rp92.000).',
    description: `Kismis merupakan buah anggur yang dikeringkan, menghasilkan rasa manis alami dan tekstur yang khas. Kismis cocok dijadikan camilan praktis maupun sebagai pelengkap berbagai hidangan sehari-hari.

Kismis dapat dinikmati langsung atau dikombinasikan dengan berbagai bahan makanan lainnya. Rasanya yang beragam dan teksturnya yang sedikit kenyal membuatnya cocok untuk berbagai kreasi makanan.

Saran Penyajian:
- Nikmati langsung sebagai camilan.
- Campurkan dengan oatmeal, muesli, atau granola.
- Tambahkan ke yogurt atau smoothie bowl.
- Gunakan sebagai campuran cookies, roti, dan kue.
- Campurkan dengan kacang-kacangan sebagai trail mix.

Penyimpanan: Simpan di tempat yang sejuk dan kering. Tutup rapat setelah kemasan dibuka untuk menjaga kualitas dan tekstur kismis.`,
    images: [REAL_PHOTOS.kismisSimin],
    normalPrice: 92000,
    salePrice: null,
    weightSummary: '1 kg (Mutiara Manis · Jumbo Asam Manis)',
    variants: [
      {
        id: 'kismis-mutiara-manis-1kg',
        label: 'Mutiara Manis — 1 kg (Pouch)',
        image: REAL_PHOTOS.kismisSimin,
        normalPrice: 95000,
        salePrice: null,
        unitLabel: 'pouch',
      },
      {
        id: 'kismis-jumbo-asam-manis-1kg',
        label: 'Jumbo Asam Manis — 1 kg (Pouch)',
        image: REAL_PHOTOS.kismisSimin,
        normalPrice: 92000,
        salePrice: null,
        unitLabel: 'pouch',
      },
    ],
    labels: ['New Arrival'],
    availability: 'Tersedia',
    packagingInfo:
      'Standing pouch bernuansa putih-ungu muda (kemasan 1 kg).',
    productDetails: [
      { label: 'Kategori', value: 'Kismis' },
      { label: 'Varian Mutiara Manis 1 kg', value: 'Rp95.000 / pouch' },
      { label: 'Varian Jumbo Asam Manis 1 kg', value: 'Rp92.000 / pouch' },
      { label: 'Logo Sertifikasi Kemasan', value: 'Halal Indonesia, Badan POM, ISO 22000, GlobalG.A.P.' },
      { label: 'Saran Penyimpanan', value: 'Tutup rapat kembali setelah dibuka dan simpan di tempat sejuk & kering' },
    ],
    arrivalOrder: 20,
  },
  {
    id: 'dh-ruthob-libya-1kg',
    slug: 'ruthob-libya-1kg',
    name: 'Ruthob Libya',
    category: 'Kurma Ruthob',
    shortDescription:
      'Ruthob Libya kemasan box 1 kg (Rp73.000).',
    description: `Nikmati kelezatan alami Kurma Ruthob Libya dalam kemasan 1 kg, pilihan terbaik bagi Anda yang menginginkan kurma segar dengan rasa manis alami dan tekstur lembut.

Keunggulan Produk:
- Kurma Ruthob Segar – Memiliki tekstur lembut dan juicy, langsung dari kebun terbaik.
- Rasa Manis Alami – Tanpa tambahan gula, memberikan sensasi manis yang lezat dan sehat.
- Kaya Nutrisi – Sumber energi alami, tinggi serat, serta mengandung vitamin dan mineral penting.
- Kemasan Higienis & Praktis – Dikemas dalam wadah yang aman untuk menjaga kesegaran dan kualitas kurma.
- Cocok untuk Berbagai Kebutuhan – Nikmati langsung, campurkan dalam smoothie, atau sajikan sebagai camilan sehat untuk keluarga.`,
    images: [REAL_PHOTOS.ruthobLibya1kg],
    normalPrice: 73000,
    salePrice: null,
    weightSummary: '1 kg (Box)',
    variants: [
      {
        id: 'ruthob-libya-1kg',
        label: '1 kg (Box)',
        image: REAL_PHOTOS.ruthobLibya1kg,
        normalPrice: 73000,
        salePrice: null,
        unitLabel: 'dus',
      },
    ],
    labels: ['New Arrival'],
    availability: 'Tersedia',
    packagingInfo:
      'Kemasan box karton bergambar daun palem bertuliskan "Selected Dates / Luxury Dates" berat 1 kg.',
    productDetails: [
      { label: 'Kategori', value: 'Kurma Ruthob' },
      { label: 'Kemasan', value: 'Box 1 kg' },
      { label: 'Harga Satuan', value: 'Rp73.000 / dus' },
      { label: 'Logo Sertifikasi Kemasan', value: 'Halal Indonesia, Badan POM, ISO 22000, GlobalG.A.P.' },
      { label: 'Saran Penyimpanan', value: 'Simpan di tempat sejuk atau lemari pendingin agar kesegaran terjaga' },
    ],
    arrivalOrder: 21,
  },
  {
    id: 'dh-medjool-classic-al-quds',
    slug: 'palestina-medjool-dates-classic-al-quds',
    name: 'Palestina Medjool Dates Classic Al Quds',
    brand: 'Al Quds',
    category: 'Kurma Medjool',
    shortDescription:
      'Kurma Medjool Palestina Classic merek Al Quds: 250 g (Rp85.000), 500 g (Rp145.000), dan 1 kg (Rp265.000).',
    description: `Al Aqsa - Kurma Medjool Al Aqsa Medjool Palestine Medjoul Jumbo Medjol Premium Palestina

Kurma Medjool kerap dikenal sebagai Rajanya Kurma. Ukurannya yang jauh lebih besar dari varian kurma lainnya menjadikan Medjool salah satu varian tereksklusif dan mewah. Medjool berwarna coklat kegelapan dengan kulit yang sedikit berkeriput dengan tekstur daging yang lembut dan begitu legit yang meleleh di mulut. Cocok untuk berbagai acara ataupun sebagai buah tangan yang eksklusif.

Kurma Medjool Al Aqsa ditanam di tanah Palestina, dikerjakan serta dibudidayakan oleh petani asli Palestina. Sehingga turut berkontribusi untuk perekonomian masyarakat Palestina. Krisis air yang terjadi di sana menyebabkan para petani harus membeli air untuk budidaya kebun kurma sehingga biaya produksi menjadi lebih tinggi untuk menghasilkan kurma yang berkualitas. Kurma Medjool Al Aqsa berukuran 5–6 cm serta berdaging tebal dan lembut.`,
    images: [
      REAL_PHOTOS.medjoolClassic,
      REAL_PHOTOS.medjoolClassic3,
      REAL_PHOTOS.medjoolClassic2,
      REAL_PHOTOS.medjoolClassic1,
      REAL_PHOTOS.medjoolClassic4,
      REAL_PHOTOS.medjoolClassic5,
    ],
    normalPrice: 85000,
    salePrice: null,
    weightSummary: '250 g · 500 g · 1 kg (Box Classic)',
    variants: [
      {
        id: 'medjool-classic-250g',
        label: '250 gram (Box Classic)',
        image: REAL_PHOTOS.medjoolClassic,
        normalPrice: 85000,
        salePrice: null,
        unitLabel: 'box',
      },
      {
        id: 'medjool-classic-500g',
        label: '500 gram (Box Classic)',
        image: REAL_PHOTOS.medjoolClassic,
        normalPrice: 145000,
        salePrice: null,
        unitLabel: 'box',
      },
      {
        id: 'medjool-classic-1kg',
        label: '1 kg (Box Classic)',
        image: REAL_PHOTOS.medjoolClassic,
        normalPrice: 265000,
        salePrice: null,
        unitLabel: 'box',
      },
    ],
    labels: ['New Arrival'],
    availability: 'Tersedia',
    packagingInfo:
      'Kemasan box Al-Aqsa Dates Medjool Palestine Classic (250 g, 500 g, dan 1 kg).',
    productDetails: [
      { label: 'Kategori', value: 'Kurma Medjool' },
      { label: 'Brand', value: 'Al Quds' },
      { label: 'Jenis', value: 'Kurma Medjool Classic' },
      { label: 'Asal', value: 'Palestina' },
      { label: 'Ukuran', value: 'Jumbo (5–6 cm)' },
      { label: 'Kemasan', value: 'Box' },
      { label: 'Expired', value: '2027' },
      { label: 'Harga 250 gram', value: 'Rp85.000 / box' },
      { label: 'Harga 500 gram', value: 'Rp145.000 / box' },
      { label: 'Harga 1 kg', value: 'Rp265.000 / box' },
      { label: 'Izin Edar', value: 'PSAT-PL 3275070320611224' },
      { label: 'Logo Sertifikasi Kemasan', value: 'Halal Indonesia' },
    ],
    arrivalOrder: 22,
  },
  {
    id: 'dh-medjool-premium-al-quds',
    slug: 'palestina-medjool-dates-premium-al-quds',
    name: 'Palestina Medjool Dates Premium Al Quds',
    brand: 'Al Quds',
    category: 'Kurma Medjool',
    shortDescription:
      'Kurma Medjool Palestina Premium merek Al Quds: 250 g (Rp95.000), 500 g (Rp160.000), dan 1 kg (Rp300.000).',
    description: `Al Quds - Kurma Medjool Premium Al Aqsa Medjool Palestine Medjoul Jumbo Medjol Premium Palestina

Kurma Medjoul kerap dikenal sebagai Rajanya Kurma. Ukurannya yang jauh lebih besar dari varian kurma lainnya menjadikan Medjool salah satu varian tereksklusif dan mewah. Medjool berwarna coklat kegelapan dengan kulit yang sedikit berkeriput dengan tekstur daging yang lembut dan begitu legit yang meleleh di mulut. Cocok untuk berbagai acara ataupun sebagai buah tangan yang eksklusif.

Kurma Medjool Al Aqsa ditanam di tanah Palestina, dikerjakan serta dibudidayakan oleh petani asli Palestina. Sehingga turut berkontribusi untuk perekonomian masyarakat Palestina. Krisis air yang terjadi di sana menyebabkan para petani harus membeli air untuk budidaya kebun kurma sehingga biaya produksi menjadi lebih tinggi untuk menghasilkan kurma yang berkualitas. Kurma Medjool Al Aqsa Premium berukuran 5–6 cm serta berdaging tebal dan lembut.`,
    images: [
      REAL_PHOTOS.medjoolPremium,
      REAL_PHOTOS.medjoolPremium5,
      REAL_PHOTOS.medjoolPremium2,
      REAL_PHOTOS.medjoolPremium3,
      REAL_PHOTOS.medjoolPremium4,
      REAL_PHOTOS.medjoolPremium1,
    ],
    normalPrice: 95000,
    salePrice: null,
    weightSummary: '250 g · 500 g · 1 kg (Box Premium)',
    variants: [
      {
        id: 'medjool-premium-250g',
        label: '250 gram (Box Premium)',
        image: REAL_PHOTOS.medjoolPremium,
        normalPrice: 95000,
        salePrice: null,
        unitLabel: 'box',
      },
      {
        id: 'medjool-premium-500g',
        label: '500 gram (Box Premium)',
        image: REAL_PHOTOS.medjoolPremium,
        normalPrice: 160000,
        salePrice: null,
        unitLabel: 'box',
      },
      {
        id: 'medjool-premium-1kg',
        label: '1 kg (Box Premium)',
        image: REAL_PHOTOS.medjoolPremium,
        normalPrice: 300000,
        salePrice: null,
        unitLabel: 'box',
      },
    ],
    labels: ['New Arrival'],
    availability: 'Tersedia',
    packagingInfo:
      'Kemasan box hitam-emas Al-Aqsa Dates Medjool Palestine Premium (250 g, 500 g, dan 1 kg).',
    productDetails: [
      { label: 'Kategori', value: 'Kurma Medjool' },
      { label: 'Brand', value: 'Al Quds' },
      { label: 'Jenis', value: 'Kurma Medjool Premium' },
      { label: 'Asal', value: 'Palestina' },
      { label: 'Ukuran', value: 'Jumbo (5–6 cm)' },
      { label: 'Kemasan', value: 'Box' },
      { label: 'Expired', value: '2027' },
      { label: 'Harga 250 gram', value: 'Rp95.000 / box' },
      { label: 'Harga 500 gram', value: 'Rp160.000 / box' },
      { label: 'Harga 1 kg', value: 'Rp300.000 / box' },
      { label: 'Izin Edar', value: 'PSAT-PL 3275070320611224' },
      { label: 'Logo Sertifikasi Kemasan', value: 'Halal Indonesia' },
    ],
    arrivalOrder: 23,
  },
  {
    id: 'dh-ajwa-luxury-al-anshary',
    slug: 'kurma-ajwa-luxury-al-anshary',
    name: 'Kurma Ajwa Luxury Al Anshary',
    brand: 'Al Anshary',
    category: 'Kurma Ajwa',
    shortDescription:
      'Pilihan Kurma Ajwa Luxury Al Anshary: pouch 500 g (Rp90.000), 1 kg (Rp170.000), dan dus 5 kg (Rp740.000).',
    description: `Kurma Ajwa Luxury Al Anshary Asli Madinah

Kurma Ajwa, dikenal sebagai Kurma Nabi, adalah kurma favorit Nabi Muhammad SAW yang berasal dari Madinah. Meski kecil, kurma ini kaya manfaat kesehatan.

Dalam hadist Rasulullah SAW, menganjurkan seseorang untuk mengkonsumsi tujuh butir buah kurma Ajwa setiap pagi. "Barangsiapa mengkonsumsi tujuh butir kurma Ajwah pada pagi hari, maka hari itu ia tidak akan terkena racun maupun sihir." (HR Al-Bukhari dan Muslim).

Berikut 10 keistimewaan atau manfaat Kurma Ajwa yang perlu Anda ketahui:
- Melancarkan saluran pencernaan
- Meningkatkan daya tahan tubuh
- Menstabilkan tekanan darah
- Menjaga kesehatan jantung
- Mencegah diabetes
- Meningkatkan fertilitas
- Membantu ibu hamil dan menyusui
- Menjaga kesehatan tulang
- Mencegah anemia
- Sumber energi

Keunggulan Ajwa Luxury Al Anshary:
- Original asli Madinah
- Ajwa panenan terbaru
- Kemasan premium
- Sudah melalui Quality Control
- Kualitas terbaik InsyaaAllah
- Ajwa organik
- Ukuran jumbo
- Garansi 100% jika kutuan, rusak atau lembek

Kandungan Kurma Ajwa:
- Vitamin esensial
- Magnesium & Kalium
- 15 jenis garam mineral
- 14 asam lemak
- 23 asam amino, dan serat tinggi`,
    images: [
      REAL_PHOTOS.ajwaLuxuryAlAnshary5kg,
      REAL_PHOTOS.ajwaLuxuryAlAnshary1kg,
      REAL_PHOTOS.ajwaLuxuryAlAnshary500g,
    ],
    normalPrice: 90000,
    salePrice: null,
    weightSummary: '500 g · 1 kg · 5 kg (Dus)',
    variants: [
      {
        id: 'ajwa-luxury-al-anshary-500g',
        label: '500 gram (Pouch)',
        image: REAL_PHOTOS.ajwaLuxuryAlAnshary500g,
        normalPrice: 90000,
        salePrice: null,
        unitLabel: 'pouch',
      },
      {
        id: 'ajwa-luxury-al-anshary-1kg',
        label: '1 kg (Pouch)',
        image: REAL_PHOTOS.ajwaLuxuryAlAnshary1kg,
        normalPrice: 170000,
        salePrice: null,
        unitLabel: 'pouch',
      },
      {
        id: 'ajwa-luxury-al-anshary-5kg',
        label: '5 kg (Dus)',
        image: REAL_PHOTOS.ajwaLuxuryAlAnshary5kg,
        normalPrice: 740000,
        salePrice: null,
        unitLabel: 'dus',
      },
    ],
    labels: ['New Arrival'],
    availability: 'Tersedia',
    packagingInfo:
      'Tersedia standing pouch bernuansa putih-hijau (500 g & 1 kg) dan dus karton kuning-hitam Ajwa Luxury Al Anshary (5 kg).',
    productDetails: [
      { label: 'Kategori', value: 'Kurma Ajwa' },
      { label: 'Brand', value: 'Al Anshary' },
      { label: 'Varian', value: 'Ajwa Luxury' },
      { label: 'Harga 500 gram', value: 'Rp90.000 / pouch' },
      { label: 'Harga 1 kg', value: 'Rp170.000 / pouch' },
      { label: 'Harga Dus 5 kg', value: 'Rp740.000 / dus' },
      { label: 'Kemasan', value: 'Pouch (500 g & 1 kg) / Dus (5 kg)' },
      { label: 'Logo Sertifikasi Kemasan', value: 'Halal Indonesia, Badan POM, ISO 22000, GlobalG.A.P.' },
      { label: 'Saran Penyimpanan', value: 'Simpan di tempat sejuk dan kering; tutup rapat setelah dibuka' },
    ],
    arrivalOrder: 24,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-order',
    question: 'Bagaimana cara memesan produk di DATE HOUSE?',
    answer:
      'Pilih produk yang diinginkan di halaman Katalog, buka halaman Detail Produk, tentukan varian berat dan jumlah pembelian, lalu klik tombol "Pesan via WhatsApp". Pesan Anda akan terisi otomatis beserta estimasi harga dan langsung terhubung ke admin kami untuk konfirmasi stok serta pengiriman.',
  },
  {
    id: 'faq-wholesale',
    question: 'Apakah tersedia harga grosir per karton?',
    answer:
      'Ya! Sebagian besar produk kemasan dus 3 kg (1 karton isi 4 dus), 1 kg (1 karton isi 6 dus), 500 g (1 karton isi 12 dus), dan 250 g (1 karton isi 24 dus) memiliki harga khusus grosir. Pada halaman Detail Produk, harga otomatis berubah menjadi harga grosir saat jumlah pembelian mencapai 1 karton.',
  },
  {
    id: 'faq-7ajwa',
    question: 'Bagaimana ketentuan pembelian Kurma 7 Ajwa 70 g?',
    answer:
      'Kurma 7 Ajwa Organik Premium (70 g) dijual seharga Rp22.000 / pcs dengan ketentuan pengambilan wajib minimal 28 pcs (total Rp616.000 untuk 28 pcs), praktis untuk berbagi maupun kebutuhan acara.',
  },
  {
    id: 'faq-shipping',
    question: 'Bagaimana proses pengiriman dan pengemasan?',
    answer:
      'Setiap produk dikemas tertutup sesuai kemasan asli (box, ember, atau dus) dengan pelindung tambahan agar rapi dan terjaga selama perjalanan. Pilihan kurir serta ongkos kirim akan dikonfirmasi oleh admin sesuai alamat tujuan Anda.',
  },
  {
    id: 'faq-storage',
    question: 'Bagaimana cara menyimpan kurma agar tetap segar?',
    answer:
      'Simpan kurma dalam wadah tertutup rapat di tempat sejuk, kering, dan terhindar dari paparan sinar matahari langsung. Untuk penyimpanan lebih lama—terutama bagi varian bertekstur lembut seperti Sukari—Anda dapat menyimpannya di dalam lemari pendingin.',
  },
  {
    id: 'faq-payment',
    question: 'Apakah tersedia pembayaran langsung di website?',
    answer:
      'Website ini berfungsi khusus sebagai katalog produk untuk memudahkan Anda menelusuri varian kurma. Seluruh proses konfirmasi ketersediaan, total biaya, pembayaran, dan pengiriman dilakukan secara aman bersama admin melalui WhatsApp resmi toko.',
  },
];
