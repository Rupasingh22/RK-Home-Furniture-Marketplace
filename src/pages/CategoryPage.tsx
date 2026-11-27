import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { CATEGORIES_DATA, CATEGORIES_LIST } from '../data/categoriesData';
import { getBrandsByCategory } from '../data/brandsData';
import {
  getAllProducts,
  filterAndSortProducts,
  getBestSellers
} from '../data/productsData';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ProductCard } from '../components/common/ProductCard';
import { BrandCard } from '../components/common/BrandCard';
import { FilterSidebar } from '../components/common/FilterSidebar';
import { QuickViewModal } from '../components/common/QuickViewModal';
import type { CategoryId, FilterState, Product } from '../types';

export const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();

  // Fallback to 'furniture' if param invalid
  const validCatId: CategoryId = (
    categoryId && categoryId in CATEGORIES_DATA ? categoryId : 'furniture'
  ) as CategoryId;

  const category = CATEGORIES_DATA[validCatId];
  const brands = useMemo(() => getBrandsByCategory(validCatId), [validCatId]);

  // Filtering & Sorting State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(16);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const initialFilters: FilterState = {
    categoryId: validCatId,
    subcategories: [],
    brands: [],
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

  // Reset filters when category changes
  useEffect(() => {
    setFilters({
      ...initialFilters,
      categoryId: validCatId
    });
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [validCatId]);

  // Fetch paginated products for this category
  const allProducts = useMemo(() => getAllProducts(), []);
  const categoryProducts = useMemo(
    () => allProducts.filter((p) => p.categoryId === validCatId),
    [allProducts, validCatId]
  );

  const paginatedResult = useMemo(() => {
    return filterAndSortProducts(categoryProducts, filters, currentPage, pageSize);
  }, [categoryProducts, filters, currentPage, pageSize]);

  // Showcase carousels for this category
  const bestSellers = useMemo(() => getBestSellers(validCatId, 4), [validCatId]);

  // Subcategory pill toggle
  const handleSelectSubcategory = (sub: string) => {
    if (filters.subcategories.includes(sub)) {
      setFilters((prev) => ({
        ...prev,
        subcategories: prev.subcategories.filter((s) => s !== sub)
      }));
    } else {
      setFilters((prev) => ({
        ...prev,
        subcategories: [...prev.subcategories, sub]
      }));
    }
    setCurrentPage(1);
  };

  return (
    <div className="w-full bg-[#FAF8F5]">
      {/* Breadcrumbs */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-6">
        <Breadcrumbs items={[{ label: category.name }]} />
      </div>

      {/* ========================================================
          CATEGORY-SPECIFIC LUXURY HERO BANNER
          ======================================================== */}
      <section className="relative my-6 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="relative rounded-3xl overflow-hidden min-h-[380px] sm:min-h-[440px] flex items-center bg-[#1A130E] text-[#FAF8F5] shadow-2xl">
          {/* Background image */}
          <div className="absolute inset-0">
            <img
              src={category.heroImage}
              alt={category.name}
              className="w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1A130E] via-[#1A130E]/80 to-transparent" />
          </div>

          <div className="relative z-10 p-8 sm:p-14 max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold flex items-center gap-2 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Curated Master Portal &bull; {category.productCount} Pieces</span>
            </span>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-white mb-4 leading-tight">
              {category.name}
            </h1>

            <p className="text-xs sm:text-sm text-[#EFE8DD]/85 leading-relaxed mb-6 font-light">
              {category.description}
            </p>

            {/* Quick stats pills */}
            <div className="flex flex-wrap gap-3 text-xs">
              <div className="px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium">
                20 Master Ateliers
              </div>
              <div className="px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium">
                {category.subcategories.length} Specialized Subcategories
              </div>
              <div className="px-3.5 py-1.5 rounded-full bg-[#C8A97E] text-[#1A130E] font-bold tracking-wider uppercase">
                10-Year Craftsmanship Guarantee
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SUBCATEGORY NAVIGATION PILLS
          ======================================================== */}
      <section className="py-6 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs uppercase tracking-widest text-[#8C7E72] font-semibold">
            Explore Subcategories ({category.subcategories.length})
          </span>
          {filters.subcategories.length > 0 && (
            <button
              onClick={() => setFilters((prev) => ({ ...prev, subcategories: [] }))}
              className="text-xs text-[#C8A97E] hover:underline"
            >
              Clear subcategory filters ({filters.subcategories.length})
            </button>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {category.subcategories.map((sub) => {
            const isSelected = filters.subcategories.includes(sub);
            return (
              <button
                key={sub}
                onClick={() => handleSelectSubcategory(sub)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-[#38281E] text-white border-[#38281E] shadow-sm'
                    : 'bg-white text-[#706357] border-[#EFE8DD] hover:border-[#C8A97E]'
                }`}
              >
                {sub}
              </button>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          FEATURED BRANDS SHOWCASE
          ======================================================== */}
      <section className="py-10 bg-[#FAF6EE] border-y border-[#EFE8DD]">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#C8A97E] font-semibold">
                Maker Lineage
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#2B1D15] mt-0.5">
                Featured Ateliers &amp; Brands in {category.name}
              </h3>
            </div>
            <span className="text-xs text-[#8C7E72]">20 Verified Makers</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {brands.slice(0, 4).map((brand, i) => (
              <BrandCard key={brand.id} brand={brand} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          MAIN PRODUCT LISTING SECTION WITH FILTER SIDEBAR
          ======================================================== */}
      <section className="py-12 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block w-72 flex-shrink-0 sticky top-28">
            <FilterSidebar
              availableSubcategories={category.subcategories}
              availableBrands={brands.map((b) => b.name)}
              filters={filters}
              onFilterChange={(newFilters) => {
                setFilters(newFilters);
                setCurrentPage(1);
              }}
              onReset={() => setFilters(initialFilters)}
              totalMatches={paginatedResult.total}
            />
          </div>

          {/* Right Product Grid Area */}
          <div className="flex-1 min-w-0 w-full">
            {/* Top Toolbar: Mobile Filter Toggle + Sorting */}
            <div className="bg-white p-4 rounded-2xl border border-[#EFE8DD] mb-6 flex flex-wrap items-center justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-3">
                {/* Mobile Filter Button */}
                <button
                  onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
                  className="lg:hidden flex items-center gap-1.5 px-3.5 py-2 bg-[#FAF8F5] border border-[#EFE8DD] rounded-xl text-xs font-semibold text-[#2B1D15]"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#C8A97E]" />
                  <span>Filters</span>
                </button>

                <p className="text-xs text-[#706357]">
                  Showing <strong className="text-[#2B1D15] font-semibold">{paginatedResult.items.length}</strong> of{' '}
                  <strong className="text-[#2B1D15] font-semibold">{paginatedResult.total}</strong> luxury pieces
                </p>
              </div>

              {/* Sort By Select */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#8C7E72] uppercase tracking-wider font-medium">Sort By:</span>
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

            {/* Mobile Filter Drawer */}
            {isMobileFilterOpen && (
              <div className="lg:hidden mb-6">
                <FilterSidebar
                  availableSubcategories={category.subcategories}
                  availableBrands={brands.map((b) => b.name)}
                  filters={filters}
                  onFilterChange={(newFilters) => {
                    setFilters(newFilters);
                    setCurrentPage(1);
                  }}
                  onReset={() => setFilters(initialFilters)}
                  totalMatches={paginatedResult.total}
                />
              </div>
            )}

            {/* Product Grid */}
            {paginatedResult.items.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                {paginatedResult.items.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={(p) => setQuickViewProduct(p)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-3xl border border-[#EFE8DD] p-8">
                <p className="font-serif text-xl text-[#2B1D15]">No pieces match your selected filters.</p>
                <p className="text-xs text-[#8C7E72] mt-1 mb-4">Try broadening your price range or resetting brand selections.</p>
                <button
                  onClick={() => setFilters(initialFilters)}
                  className="px-6 py-2.5 bg-[#38281E] text-white text-xs uppercase tracking-wider font-semibold rounded-xl"
                >
                  Reset All Filters
                </button>
              </div>
            )}

            {/* Pagination Controls */}
            {paginatedResult.totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-[#EFE8DD] bg-white text-[#2B1D15] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#FAF8F5]"
                  aria-label="Previous Page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: Math.min(6, paginatedResult.totalPages) }, (_, i) => {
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

                {paginatedResult.totalPages > 6 && (
                  <span className="text-xs text-[#8C7E72] px-1">... {paginatedResult.totalPages}</span>
                )}

                <button
                  onClick={() => setCurrentPage((p) => Math.min(paginatedResult.totalPages, p + 1))}
                  disabled={currentPage === paginatedResult.totalPages}
                  className="p-2 rounded-lg border border-[#EFE8DD] bg-white text-[#2B1D15] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#FAF8F5]"
                  aria-label="Next Page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================
          CURATED SHOWCASE CAROUSELS: BEST SELLERS
          ======================================================== */}
      <section className="py-16 bg-[#FAF6EE] border-t border-[#EFE8DD]">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#C8A97E] font-semibold">
                Collector Favorites
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#2B1D15] mt-1">
                Best-Selling {category.name}
              </h3>
            </div>
            <Link
              to={`/category/${validCatId}`}
              className="text-xs font-semibold uppercase tracking-wider text-[#38281E] hover:text-[#C8A97E]"
            >
              See All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Related Categories Explorer */}
      <section className="py-16 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#2B1D15] mb-6">
          Explore Related Marketplace Portals
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES_LIST.filter((c) => c.id !== validCatId).map((otherCat) => (
            <Link
              key={otherCat.id}
              to={`/category/${otherCat.id}`}
              className="p-4 rounded-2xl bg-white border border-[#EFE8DD] hover:border-[#C8A97E] hover:shadow-luxury transition-all group"
            >
              <h4 className="font-serif font-medium text-sm text-[#2B1D15] group-hover:text-[#C8A97E]">
                {otherCat.name}
              </h4>
              <p className="text-[11px] text-[#8C7E72] mt-1">1,000 pieces &bull; 20 brands</p>
            </Link>
          ))}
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
