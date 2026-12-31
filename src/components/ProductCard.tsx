import { ArrowRight } from 'lucide-react';
import type { Product } from '../types/catalog';
import { formatRupiah, getDiscountPercent } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  onViewDetail: (product: Product) => void;
}

export function ProductCard({ product, onViewDetail }: ProductCardProps) {
  const hasPromo =
    product.normalPrice !== null &&
    product.salePrice !== null &&
    product.salePrice < product.normalPrice;
  const discountPercent = getDiscountPercent(product.normalPrice, product.salePrice);
  const displayPrice = hasPromo
    ? formatRupiah(product.salePrice)
    : formatRupiah(product.normalPrice);
  const primaryLabel = product.labels[0];

  return (
    <article
      onClick={() => onViewDetail(product)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onViewDetail(product);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Lihat detail ${product.name}`}
      className="group flex flex-col h-full bg-white border border-[#40291F]/8 hover:border-[#C5A46D]/60 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(64,41,31,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] text-left cursor-pointer"
    >
      {/* Consistent 4:5 full-bleed frame eliminating sidebars across 5:6 and 3:4 product photos */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F5F2EC] border-b border-[#40291F]/8">
        <SafeImage
          src={product.images[0]}
          alt={product.name}
          fallbackLabel={product.name}
          className="w-full h-full object-cover object-[50%_60%] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>

      {/* Uniform editorial metadata block */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-xs text-[#75452D] tracking-[0.02em]">
          {product.brand && (
            <>
              <span className="font-semibold text-[#40291F] truncate">{product.brand}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span className="truncate">{product.category}</span>
          {primaryLabel && (
            <>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">{primaryLabel}</span>
            </>
          )}
        </div>

        <h3 className="mt-2 font-display text-[22px] font-semibold text-[#40291F] leading-snug group-hover:text-[#75452D] transition-colors">
          {product.name}
        </h3>

        <p className="mt-1 text-xs text-[#40291F]/65 leading-relaxed">
          {product.weightSummary}
        </p>

        {/* Price baseline pushed to bottom for clean row alignment */}
        <div className="mt-auto pt-5">
          {(() => {
            const firstVariant = product.variants[0];
            const numericPrices = product.variants
              .map((v) => v.salePrice ?? v.normalPrice)
              .filter((p): p is number => p !== null);
            const minPrice = numericPrices.length > 0 ? Math.min(...numericPrices) : null;
            const maxPrice = numericPrices.length > 0 ? Math.max(...numericPrices) : null;
            const hasRange = minPrice !== null && maxPrice !== null && minPrice < maxPrice;
            const wholesaleVariant = product.variants.find(
              (v) => v.wholesalePrice && v.cartonSize
            );
            const minOrderVariant = product.variants.find((v) => v.minOrderQty);

            return (
              <div className="border-t border-[#40291F]/8 pt-3.5 space-y-1">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-[15px] font-semibold text-[#40291F] tabular-nums">
                    {hasRange
                      ? `${formatRupiah(minPrice)} – ${formatRupiah(maxPrice)}`
                      : displayPrice}
                  </span>
                  {!hasRange && hasPromo && (
                    <span className="text-xs text-[#40291F]/50 line-through tabular-nums">
                      {formatRupiah(product.normalPrice)}
                    </span>
                  )}
                  {!hasRange && discountPercent !== null && (
                    <span className="text-xs font-semibold text-[#75452D] tabular-nums">
                      -{discountPercent}%
                    </span>
                  )}
                </div>
                {wholesaleVariant && wholesaleVariant.wholesalePrice && wholesaleVariant.cartonSize && (
                  <p className="text-[11px] text-[#75452D] tabular-nums truncate">
                    Karton ({wholesaleVariant.cartonSize} {wholesaleVariant.unitLabel ?? 'dus'}):{' '}
                    {formatRupiah(wholesaleVariant.wholesalePrice)}/{wholesaleVariant.unitLabel ?? 'dus'}
                  </p>
                )}
                {!wholesaleVariant && minOrderVariant && minOrderVariant.minOrderQty && (
                  <p className="text-[11px] text-[#75452D] tabular-nums truncate">
                    Wajib ambil min. {minOrderVariant.minOrderQty} {minOrderVariant.unitLabel ?? 'pcs'}
                  </p>
                )}
                {!wholesaleVariant && !minOrderVariant && firstVariant?.unitLabel && product.normalPrice !== null && (
                  <p className="text-[11px] text-[#40291F]/55">
                    Per {firstVariant.unitLabel}
                  </p>
                )}
              </div>
            );
          })()}

          <div className="mt-3 flex items-center justify-between text-xs font-semibold text-[#40291F] group-hover:text-[#75452D] transition-colors">
            <span className="underline underline-offset-4 decoration-[#C5A46D]/70 group-hover:decoration-[#75452D]">
              Lihat Detail
            </span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
