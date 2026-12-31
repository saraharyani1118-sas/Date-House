import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { SITE_CONFIG } from '../config/site';
import { ALL_CATEGORIES, PRODUCTS } from '../data/products';
import type { Product, ProductCategory } from '../types/catalog';

interface CatalogPageProps {
  selectedCategory: ProductCategory | 'Semua';
  onSelectCategory: (category: ProductCategory | 'Semua') => void;
  onViewDetail: (product: Product) => void;
}

type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'name-asc';

function getEffectivePrice(product: Product): number | null {
  if (
    product.salePrice !== null &&
    product.normalPrice !== null &&
    product.salePrice < product.normalPrice
  ) {
    return product.salePrice;
  }
  return product.normalPrice;
}

export function CatalogPage({
  selectedCategory,
  onSelectCategory,
  onViewDetail,
}: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  const hasAnyNumericPrice = useMemo(
    () => PRODUCTS.some((p) => getEffectivePrice(p) !== null),
    []
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Semua' || product.category === selectedCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        (product.brand?.toLowerCase().includes(query) ?? false) ||
        product.category.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name, 'id');
      }
      if (sortBy === 'price-asc' || sortBy === 'price-desc') {
        const priceA = getEffectivePrice(a);
        const priceB = getEffectivePrice(b);
        if (priceA === null && priceB === null) return b.arrivalOrder - a.arrivalOrder;
        if (priceA === null) return 1;
        if (priceB === null) return -1;
        return sortBy === 'price-asc' ? priceA - priceB : priceB - priceA;
      }
      return b.arrivalOrder - a.arrivalOrder;
    });
  }, [searchQuery, selectedCategory, sortBy]);

  const categories: (ProductCategory | 'Semua')[] = ['Semua', ...ALL_CATEGORIES];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
      {/* Page header */}
      <div className="pb-8 border-b border-[#40291F]/12">
        <p className="text-xs font-medium tracking-[0.14em] text-[#75452D] mb-2">
          Katalog {SITE_CONFIG.brandName}
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#40291F] leading-tight">
            Koleksi Kurma & Kismis
          </h1>
          <p className="text-xs text-[#40291F]/65 max-w-md leading-relaxed">
            {SITE_CONFIG.pricingDisclaimer}
          </p>
        </div>
      </div>

      {/* Controls: Search + Sort */}
      <div className="mt-7 flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-[#40291F]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari varian kurma, merek, atau kismis..."
            aria-label="Cari produk"
            className="w-full h-11 pl-10 pr-10 bg-white border border-[#40291F]/18 text-sm text-[#40291F] placeholder:text-[#40291F]/45 focus:outline-none focus:border-[#C5A46D] focus:ring-1 focus:ring-[#C5A46D] rounded-sm transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#40291F]/50 hover:text-[#40291F]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 self-start md:self-auto">
          <label
            htmlFor="catalog-sort"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#40291F]/70 whitespace-nowrap"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Urutkan</span>
          </label>
          <select
            id="catalog-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="h-11 px-3.5 pr-8 bg-white border border-[#40291F]/18 text-sm text-[#40291F] focus:outline-none focus:border-[#C5A46D] focus:ring-1 focus:ring-[#C5A46D] rounded-sm"
          >
            <option value="newest">Terbaru</option>
            <option value="price-asc">Harga Terendah</option>
            <option value="price-desc">Harga Tertinggi</option>
            <option value="name-asc">Nama A–Z</option>
          </select>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div className="mt-5 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
        <div
          role="tablist"
          aria-label="Filter kategori produk"
          className="inline-flex items-center gap-2 pb-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] ${
                  active
                    ? 'bg-[#40291F] text-[#F8F3E9] border-[#40291F]'
                    : 'bg-white text-[#40291F]/80 border-[#40291F]/15 hover:border-[#C5A46D] hover:text-[#40291F]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Result metadata & optional sort notice */}
      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#40291F]/65">
        <p className="tabular-nums">
          Menampilkan <span className="font-semibold text-[#40291F]">{filteredProducts.length}</span>{' '}
          produk
          {selectedCategory !== 'Semua' ? ` pada kategori ${selectedCategory}` : ''}
        </p>
        {(sortBy === 'price-asc' || sortBy === 'price-desc') && !hasAnyNumericPrice && (
          <p className="text-[#75452D]">
            Pengurutan harga otomatis aktif setelah nominal harga diisi pada data produk.
          </p>
        )}
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetail={onViewDetail}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 py-16 px-6 bg-white border border-[#40291F]/10 text-center">
          <h2 className="font-display text-2xl font-semibold text-[#40291F]">
            Produk tidak ditemukan
          </h2>
          <p className="mt-2 text-sm text-[#40291F]/65 max-w-md mx-auto">
            Coba gunakan kata kunci pencarian lain atau pilih kategori &ldquo;Semua&rdquo;
            untuk melihat koleksi lengkap kami.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              onSelectCategory('Semua');
            }}
            className="mt-6 px-5 py-2.5 bg-[#40291F] text-[#F8F3E9] text-xs font-semibold hover:bg-[#75452D] transition-colors rounded-sm"
          >
            Reset Filter
          </button>
        </div>
      )}
    </div>
  );
}
