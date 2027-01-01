import { useEffect, useState } from 'react';
import { ArrowLeft, Minus, Plus } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { SITE_CONFIG } from '../config/site';
import { PRODUCTS, REAL_PHOTOS } from '../data/products';
import type { Product } from '../types/catalog';
import {
  buildProductOrderMessage,
  buildWhatsappUrl,
  formatRupiah,
  getDiscountPercent,
} from '../utils/whatsapp';

interface ProductDetailPageProps {
  product: Product;
  onBackToCatalog: () => void;
  onViewDetail: (product: Product) => void;
}

export function ProductDetailPage({
  product,
  onBackToCatalog,
  onViewDetail,
}: ProductDetailPageProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ''
  );
  const initialMinQty = product.variants[0]?.minOrderQty ?? 1;
  const [quantity, setQuantity] = useState(initialMinQty);

  // Reset pilihan saat berpindah ke produk lain
  useEffect(() => {
    const firstVariant = product.variants[0];
    setSelectedImageIdx(0);
    setSelectedVariantId(firstVariant?.id ?? '');
    setQuantity(firstVariant?.minOrderQty ?? 1);
  }, [product.id, product.variants]);

  const activeImageSrc = product.images[selectedImageIdx] ?? product.images[0];
  const isInfographic = activeImageSrc === REAL_PHOTOS.sukariNutrition;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const minQty = activeVariant?.minOrderQty ?? 1;
  const unitLabel = activeVariant?.unitLabel ?? 'pcs';
  const cartonSize = activeVariant?.cartonSize;
  const wholesaleUnitPrice = activeVariant?.wholesalePrice ?? null;

  const isWholesaleActive =
    wholesaleUnitPrice !== null && cartonSize !== undefined && quantity >= cartonSize;

  const effectiveNormal = activeVariant?.normalPrice ?? product.normalPrice;
  const effectiveSale = activeVariant?.salePrice ?? product.salePrice;
  const baseUnitPrice =
    effectiveNormal !== null && effectiveSale !== null && effectiveSale < effectiveNormal
      ? effectiveSale
      : effectiveNormal;
  const activeUnitPrice = isWholesaleActive ? wholesaleUnitPrice : baseUnitPrice;
  const hasDiscountDisplay =
    (isWholesaleActive && effectiveNormal !== null && wholesaleUnitPrice! < effectiveNormal) ||
    (effectiveNormal !== null && effectiveSale !== null && effectiveSale < effectiveNormal);
  const discountPercent = hasDiscountDisplay
    ? getDiscountPercent(effectiveNormal, activeUnitPrice)
    : null;
  const displayPrice = formatRupiah(activeUnitPrice);
  const subtotal = activeUnitPrice !== null ? activeUnitPrice * quantity : null;

  const orderMessage = buildProductOrderMessage({
    productName: product.name,
    variantLabel: activeVariant?.label ?? product.weightSummary,
    quantity,
    unitLabel,
    unitPrice: activeUnitPrice,
    subtotal,
    isWholesale: isWholesaleActive,
  });
  const whatsappUrl = buildWhatsappUrl(orderMessage);

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const decreaseQty = () => setQuantity((q) => Math.max(minQty, q - 1));
  const increaseQty = () => setQuantity((q) => Math.min(999, q + 1));

  return (
    <div className="pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 sm:pt-10">
        {/* Breadcrumb */}
        <button
          type="button"
          onClick={onBackToCatalog}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#40291F]/70 hover:text-[#40291F] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Katalog</span>
        </button>

        {/* Main PDP Two-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-4">
            <div
              className={`relative aspect-[4/5] max-w-[520px] mx-auto w-full overflow-hidden border border-[#40291F]/10 ${
                isInfographic ? 'bg-white' : 'bg-[#F5F2EC]'
              }`}
            >
              <SafeImage
                src={activeImageSrc}
                alt={`${product.name} — gambar ${selectedImageIdx + 1}`}
                fallbackLabel={product.name}
                loading="eager"
                className={
                  isInfographic
                    ? 'w-full h-full object-contain'
                    : 'w-full h-full object-cover object-center'
                }
              />
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3 max-w-[520px] mx-auto">
                {product.images.map((img, idx) => {
                  const isActive = idx === selectedImageIdx;
                  return (
                    <button
                      key={`${product.id}-thumb-${idx}`}
                      type="button"
                      onClick={() => setSelectedImageIdx(idx)}
                      aria-label={`Tampilkan gambar ${idx + 1}`}
                      className={`aspect-[4/5] overflow-hidden bg-[#F5F2EC] border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] ${
                        isActive
                          ? 'border-[#40291F] opacity-100'
                          : 'border-[#40291F]/15 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <SafeImage
                        src={img}
                        alt={`${product.name} thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover object-[50%_60%]"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 bg-white border border-[#40291F]/10 p-6 sm:p-8">
            <div className="flex items-center flex-wrap gap-2 text-xs text-[#75452D]">
              {product.brand && (
                <>
                  <span className="font-semibold text-[#40291F]">{product.brand}</span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>Status: {product.availability}</span>
              {product.labels.slice(1).map((lbl) => (
                <span key={lbl} className="inline-flex items-center gap-2">
                  <span aria-hidden="true">·</span>
                  <span>{lbl}</span>
                </span>
              ))}
            </div>

            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#40291F] leading-tight">
              {product.name}
            </h1>

            {/* Price display */}
            <div className="mt-4 pb-5 border-b border-[#40291F]/10 space-y-2">
              <div className="flex items-baseline flex-wrap gap-3">
                <span className="text-2xl font-semibold text-[#40291F] tabular-nums">
                  {displayPrice}
                </span>
                {activeUnitPrice !== null && (
                  <span className="text-xs text-[#40291F]/60">/ {unitLabel}</span>
                )}
                {hasDiscountDisplay && (
                  <span className="text-sm text-[#40291F]/50 line-through tabular-nums">
                    {formatRupiah(effectiveNormal)}
                  </span>
                )}
                {isWholesaleActive && (
                  <span className="text-xs font-semibold text-[#75452D]">
                    Harga Karton Aktif
                  </span>
                )}
                {!isWholesaleActive && discountPercent !== null && (
                  <span className="text-xs font-semibold text-[#75452D] tabular-nums">
                    Hemat {discountPercent}%
                  </span>
                )}
              </div>

              {wholesaleUnitPrice !== null && cartonSize !== undefined && (
                <p className="text-xs text-[#75452D] tabular-nums">
                  Beli 1 karton ({cartonSize} {unitLabel}) hanya{' '}
                  <span className="font-semibold">{formatRupiah(wholesaleUnitPrice)}</span> /{' '}
                  {unitLabel}.{' '}
                  {!isWholesaleActive && (
                    <button
                      type="button"
                      onClick={() => setQuantity(cartonSize)}
                      className="underline underline-offset-2 font-medium text-[#40291F] hover:text-[#75452D]"
                    >
                      Pilih 1 karton
                    </button>
                  )}
                </p>
              )}

              {minQty > 1 && (
                <p className="text-xs text-[#75452D] font-medium tabular-nums">
                  Wajib ambil minimal {minQty} {unitLabel}.
                </p>
              )}
            </div>

            <p className="mt-4 text-sm text-[#40291F]/80 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Variant selector */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-[#40291F] tracking-[0.04em] mb-2.5">
                Pilih Varian / Berat
              </p>
              <div className="flex flex-col gap-2">
                {product.variants.map((variant) => {
                  const selected = variant.id === activeVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => {
                        setSelectedVariantId(variant.id);
                        setQuantity(variant.minOrderQty ?? 1);
                        if (variant.image) {
                          const foundIdx = product.images.indexOf(variant.image);
                          if (foundIdx >= 0) {
                            setSelectedImageIdx(foundIdx);
                          }
                        }
                      }}
                      className={`w-full px-4 py-3 text-left text-sm border transition-colors rounded-sm flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] ${
                        selected
                          ? 'border-[#40291F] bg-[#F8F3E9] text-[#40291F] font-semibold'
                          : 'border-[#40291F]/15 bg-white text-[#40291F]/80 hover:border-[#C5A46D]'
                      }`}
                    >
                      <span className="flex flex-col">
                        <span>{variant.label}</span>
                        {variant.wholesalePrice && variant.cartonSize && (
                          <span className="text-[11px] font-normal text-[#75452D] tabular-nums">
                            Karton isi {variant.cartonSize}: {formatRupiah(variant.wholesalePrice)}/{variant.unitLabel ?? 'dus'}
                          </span>
                        )}
                      </span>
                      {variant.salePrice !== null || variant.normalPrice !== null ? (
                        <span className="text-xs tabular-nums whitespace-nowrap">
                          {formatRupiah(variant.salePrice ?? variant.normalPrice)}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <label
                  htmlFor="product-qty"
                  className="block text-xs font-semibold text-[#40291F] tracking-[0.04em]"
                >
                  Jumlah Pembelian ({unitLabel})
                </label>
                {subtotal !== null && (
                  <span className="text-xs text-[#40291F]/70 tabular-nums">
                    Estimasi:{' '}
                    <strong className="text-[#40291F]">{formatRupiah(subtotal)}</strong>
                  </span>
                )}
              </div>
              <div className="inline-flex items-center border border-[#40291F]/20 rounded-sm bg-white">
                <button
                  type="button"
                  onClick={decreaseQty}
                  aria-label="Kurangi jumlah"
                  disabled={quantity <= minQty}
                  className="w-11 h-11 inline-flex items-center justify-center text-[#40291F] hover:bg-[#F8F3E9] disabled:opacity-40 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  id="product-qty"
                  type="number"
                  min={minQty}
                  max={999}
                  value={quantity}
                  onChange={(e) => {
                    const parsed = parseInt(e.target.value, 10);
                    if (!Number.isNaN(parsed) && parsed >= minQty && parsed <= 999) {
                      setQuantity(parsed);
                    }
                  }}
                  className="w-14 h-11 text-center text-sm font-semibold text-[#40291F] tabular-nums border-x border-[#40291F]/12 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={increaseQty}
                  aria-label="Tambah jumlah"
                  className="w-11 h-11 inline-flex items-center justify-center text-[#40291F] hover:bg-[#F8F3E9] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Primary WhatsApp CTA */}
            <div className="mt-7">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 bg-[#40291F] text-[#F8F3E9] text-sm font-semibold hover:bg-[#75452D] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#DFCBA4]" />
                <span>Pesan via WhatsApp</span>
              </a>
              <p className="mt-2.5 text-xs text-[#40291F]/60 leading-relaxed">
                Tombol ini akan membuka WhatsApp dengan rincian produk, varian, dan jumlah
                yang sudah terisi otomatis.
              </p>
            </div>
          </div>
        </div>

        {/* Product description & structured details */}
        <section className="mt-14 pt-12 border-t border-[#40291F]/12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#40291F]">
                Deskripsi Produk
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#40291F]/80 leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>

            <div className="pt-4 border-t border-[#40291F]/10">
              <h3 className="font-display text-xl font-semibold text-[#40291F]">
                Informasi Kemasan
              </h3>
              <p className="mt-2 text-sm text-[#40291F]/75 leading-relaxed">
                {product.packagingInfo}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#40291F] mb-4">
              Informasi Produk
            </h2>
            <dl className="divide-y divide-[#40291F]/12 border-y border-[#40291F]/12">
              {product.productDetails.map((row) => (
                <div
                  key={row.label}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-sm"
                >
                  <dt className="sm:col-span-5 font-medium text-[#40291F]/65">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-7 text-[#40291F] leading-relaxed">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-[#40291F]/55">
              {SITE_CONFIG.pricingDisclaimer}
            </p>
          </div>
        </section>

        {/* Related Products */}
        <section className="mt-16 pt-12 border-t border-[#40291F]/12">
          <h2 className="font-display text-3xl font-semibold text-[#40291F] mb-8">
            Pilihan Lainnya
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onViewDetail={onViewDetail}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Compact Sticky Mobile Order Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FBF8F2]/98 backdrop-blur-sm border-t border-[#40291F]/15 px-4 py-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-[#40291F]/65 truncate">
            {quantity} {unitLabel} · {isWholesaleActive ? 'Harga karton' : activeVariant?.label}
          </p>
          <p className="text-sm font-semibold text-[#40291F] tabular-nums truncate">
            {subtotal !== null ? formatRupiah(subtotal) : displayPrice}
          </p>
        </div>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#40291F] text-[#F8F3E9] text-xs font-semibold rounded-sm whitespace-nowrap shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4 text-[#DFCBA4]" />
          <span>Pesan WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
