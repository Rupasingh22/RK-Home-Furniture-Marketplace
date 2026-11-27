import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star,
  MapPin,
  Calendar,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { BRANDS_DATA, getBrandById, getBrandsByCategory } from '../data/brandsData';
import { CATEGORIES_DATA } from '../data/categoriesData';
import { getAllProducts, filterAndSortProducts } from '../data/productsData';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ProductCard } from '../components/common/ProductCard';
import { FilterSidebar } from '../components/common/FilterSidebar';
import { QuickViewModal } from '../components/common/QuickViewModal';
import type { FilterState, Product } from '../types';

export const BrandPage: React.FC = () => {
  const { brandId } = useParams<{ brandId: string }>();

  const brand = useMemo(() => {
    return (brandId ? getBrandById(brandId) : undefined) || BRANDS_DATA[0];
  }, [brandId]);

  const category = CATEGORIES_DATA[brand.categoryId];

  // Brand products (50 products)
  const allProducts = useMemo(() => getAllProducts(), []);
  const brandProducts = useMemo(
    () => allProducts.filter((p) => p.brandId.toLowerCase() === brand.id.toLowerCase()),
    [allProducts, brand.id]
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(16);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const initialFilters: FilterState = {
    categoryId: brand.categoryId,
    subcategories: [],
    brands: [brand.name],
    priceRange: [100, 6000],
    materials: [],
    colors: [],
    sizes: [],
    minRating: 0,
    inStockOnly: false,
    searchQuery: '',
    sortBy: 'popularity'
  };

  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const paginatedResult = useMemo(() => {
    return filterAndSortProducts(brandProducts, filters, currentPage, pageSize);
  }, [brandProducts, filters, currentPage, pageSize]);

  // Related brands in same category
  const siblingBrands = useMemo(() => {
    return getBrandsByCategory(brand.categoryId).filter((b) => b.id !== brand.id).slice(0, 4);
  }, [brand]);

  return (
    <div className="w-full bg-[#FAF8F5]">
      {/* Breadcrumbs */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-6">
        <Breadcrumbs
          items={[
            { label: category.name, path: `/category/${category.id}` },
            { label: brand.name }
          ]}
        />
      </div>

      {/* ========================================================
          BRAND BANNER & IDENTITY
          ======================================================== */}
      <section className="my-6 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="relative rounded-3xl overflow-hidden min-h-[400px] flex items-center bg-[#1A130E] text-white shadow-2xl">
          <img
            src={brand.bannerImage}
            alt={brand.name}
            className="absolute inset-0 w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A130E] via-[#1A130E]/85 to-transparent" />

          <div className="relative z-10 p-8 sm:p-14 max-w-2xl">
            {/* Logo Mark & Origin */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-white text-[#1A130E] font-serif font-bold text-xl flex items-center justify-center shadow-lg">
                {brand.logoText.slice(0, 3)}
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#C8A97E] font-semibold flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{brand.origin}</span>
                  <span>&bull;</span>
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Est. {brand.founded}</span>
                </span>
                <div className="flex items-center gap-1.5 text-xs text-[#EFE8DD] mt-0.5">
                  <Star className="w-3.5 h-3.5 text-[#C8A97E] fill-current" />
                  <span className="font-semibold">{brand.rating} Collector Rating</span>
                  <span className="text-white/40">|</span>
                  <span>{brand.productCount} Curated Pieces</span>
                </div>
              </div>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-white mb-3">
              {brand.name}
            </h1>
            <p className="font-serif text-base sm:text-lg text-[#C8A97E] italic mb-4">
              "{brand.tagline}"
            </p>
            <p className="text-xs sm:text-sm text-[#EFE8DD]/80 leading-relaxed font-light">
              {brand.description}
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================
          BRAND PRODUCT CATALOGUE GRID
          ======================================================== */}
      <section className="py-12 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Sidebar */}
          <div className="w-full lg:w-72 flex-shrink-0">
            <FilterSidebar
              availableSubcategories={category.subcategories}
              availableBrands={[brand.name]}
              filters={filters}
              onFilterChange={(newFilters) => {
                setFilters(newFilters);
                setCurrentPage(1);
              }}
              onReset={() => setFilters(initialFilters)}
              totalMatches={paginatedResult.total}
            />
          </div>

          {/* Product Grid Area */}
          <div className="flex-1 min-w-0 w-full">
            {/* Header with Sort */}
            <div className="bg-white p-4 rounded-2xl border border-[#EFE8DD] mb-6 flex flex-wrap items-center justify-between gap-3 shadow-sm">
              <p className="text-xs text-[#706357]">
                Showing <strong className="text-[#2B1D15] font-semibold">{paginatedResult.items.length}</strong> of{' '}
                <strong className="text-[#2B1D15] font-semibold">{paginatedResult.total}</strong> pieces from{' '}
                <strong className="text-[#2B1D15] font-semibold">{brand.name}</strong>
              </p>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#8C7E72] uppercase tracking-wider font-medium">Sort:</span>
                <select
                  value={filters.sortBy}
                  onChange={(e) =>
                    setFilters({ ...filters, sortBy: e.target.value as FilterState['sortBy'] })
                  }
                  className="bg-[#FAF8F5] border border-[#EFE8DD] rounded-lg px-3 py-1.5 text-xs text-[#2B1D15] focus:outline-none focus:border-[#C8A97E]"
                >
                  <option value="popularity">Popularity / Acclaim</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest Arrivals</option>
                </select>
              </div>
            </div>

            {/* Product Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
              {paginatedResult.items.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              ))}
            </div>

            {/* Pagination Controls */}
            {paginatedResult.totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-[#EFE8DD] bg-white text-[#2B1D15] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#FAF8F5]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: paginatedResult.totalPages }, (_, i) => {
                  const pageNum = i + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-9 h-9 rounded-lg text-xs font-semibold transition-colors ${
                        currentPage === pageNum
                          ? 'bg-[#38281E] text-white shadow-sm'
                          : 'bg-white border border-[#EFE8DD] text-[#706357] hover:border-[#C8A97E]'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  onClick={() => setCurrentPage((p) => Math.min(paginatedResult.totalPages, p + 1))}
                  disabled={currentPage === paginatedResult.totalPages}
                  className="p-2 rounded-lg border border-[#EFE8DD] bg-white text-[#2B1D15] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#FAF8F5]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Sibling Brands */}
      <section className="py-16 bg-[#FAF6EE] border-t border-[#EFE8DD]">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <h3 className="font-serif text-2xl font-medium text-[#2B1D15] mb-6">
            Other Master Ateliers in {category.name}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siblingBrands.map((sb) => (
              <Link
                key={sb.id}
                to={`/brand/${sb.id}`}
                className="bg-white p-5 rounded-2xl border border-[#EFE8DD] hover:border-[#C8A97E] transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#EFE8DD] flex items-center justify-center font-serif font-bold text-xs text-[#38281E] mb-3 group-hover:bg-[#38281E] group-hover:text-white transition-colors">
                  {sb.logoText.slice(0, 3)}
                </div>
                <h4 className="font-serif text-base font-semibold text-[#2B1D15] group-hover:text-[#C8A97E] transition-colors">
                  {sb.name}
                </h4>
                <p className="text-xs text-[#8C7E72] mt-1">{sb.origin} &bull; {sb.productCount} pieces</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
