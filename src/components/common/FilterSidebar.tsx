import React from 'react';
import { Filter, RotateCcw, Check, Star } from 'lucide-react';
import type { FilterState } from '../../types';

interface FilterSidebarProps {
  availableSubcategories: string[];
  availableBrands: string[];
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onReset: () => void;
  className?: string;
  totalMatches?: number;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  availableSubcategories,
  availableBrands,
  filters,
  onFilterChange,
  onReset,
  className = '',
  totalMatches
}) => {
  const handleSubcategoryToggle = (sub: string) => {
    const current = filters.subcategories;
    const next = current.includes(sub)
      ? current.filter(s => s !== sub)
      : [...current, sub];
    onFilterChange({ ...filters, subcategories: next });
  };

  const handleBrandToggle = (b: string) => {
    const current = filters.brands;
    const next = current.includes(b)
      ? current.filter(brand => brand !== b)
      : [...current, b];
    onFilterChange({ ...filters, brands: next });
  };

  const handlePriceChange = (max: number) => {
    onFilterChange({
      ...filters,
      priceRange: [filters.priceRange[0], max]
    });
  };

  return (
    <aside className={`bg-white rounded-2xl border border-[#EFE8DD] p-5 shadow-sm ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#F4EFE6] mb-5">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#C8A97E]" />
          <h3 className="font-serif text-base font-semibold text-[#2B1D15]">Refine Collection</h3>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1 text-xs text-[#8C7E72] hover:text-[#C8A97E] transition-colors"
          title="Reset all filters"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {totalMatches !== undefined && (
        <div className="text-xs text-[#8C7E72] mb-5 pb-3 border-b border-[#F4EFE6]">
          Showing <span className="font-semibold text-[#2B1D15]">{totalMatches}</span> luxury results
        </div>
      )}

      {/* Price Range Filter */}
      <div className="mb-6">
        <div className="flex justify-between items-center text-xs font-semibold text-[#2B1D15] mb-2">
          <span className="uppercase tracking-wider">Price Range</span>
          <span className="text-[#C8A97E] font-medium">Up to ${filters.priceRange[1].toLocaleString()}</span>
        </div>
        <input
          type="range"
          min={100}
          max={6000}
          step={50}
          value={filters.priceRange[1]}
          onChange={(e) => handlePriceChange(Number(e.target.value))}
          className="w-full accent-[#C8A97E] h-1.5 bg-[#F4EFE6] rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-[#8C7E72] mt-1">
          <span>$100</span>
          <span>$6,000+</span>
        </div>
      </div>

      {/* In-Stock Only Switch */}
      <div className="mb-6 pb-4 border-b border-[#F4EFE6]">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-xs font-semibold text-[#2B1D15] uppercase tracking-wider">
            In Stock Only
          </span>
          <div
            onClick={() => onFilterChange({ ...filters, inStockOnly: !filters.inStockOnly })}
            className={`w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
              filters.inStockOnly ? 'bg-[#38281E]' : 'bg-[#E5DDD0]'
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                filters.inStockOnly ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </div>
        </label>
      </div>

      {/* Subcategories Filter */}
      {availableSubcategories.length > 0 && (
        <div className="mb-6 pb-4 border-b border-[#F4EFE6]">
          <h4 className="text-xs font-semibold text-[#2B1D15] uppercase tracking-wider mb-3">
            Subcategory
          </h4>
          <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
            {availableSubcategories.map((sub) => {
              const checked = filters.subcategories.includes(sub);
              return (
                <button
                  key={sub}
                  onClick={() => handleSubcategoryToggle(sub)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                    checked
                      ? 'bg-[#FAF8F5] text-[#2B1D15] font-semibold border border-[#C8A97E]/40'
                      : 'text-[#706357] hover:bg-[#FAF8F5]'
                  }`}
                >
                  <span className="truncate">{sub}</span>
                  {checked && <Check className="w-3.5 h-3.5 text-[#C8A97E]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Brands Filter */}
      {availableBrands.length > 0 && (
        <div className="mb-6 pb-4 border-b border-[#F4EFE6]">
          <h4 className="text-xs font-semibold text-[#2B1D15] uppercase tracking-wider mb-3">
            Design Houses &amp; Brands
          </h4>
          <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
            {availableBrands.map((brand) => {
              const checked = filters.brands.includes(brand);
              return (
                <button
                  key={brand}
                  onClick={() => handleBrandToggle(brand)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                    checked
                      ? 'bg-[#FAF8F5] text-[#2B1D15] font-semibold border border-[#C8A97E]/40'
                      : 'text-[#706357] hover:bg-[#FAF8F5]'
                  }`}
                >
                  <span className="truncate">{brand}</span>
                  {checked && <Check className="w-3.5 h-3.5 text-[#C8A97E]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Customer Rating Filter */}
      <div>
        <h4 className="text-xs font-semibold text-[#2B1D15] uppercase tracking-wider mb-3">
          Minimum Rating
        </h4>
        <div className="flex gap-1.5">
          {[4.5, 4.0, 3.5, 0].map((r) => (
            <button
              key={r}
              onClick={() => onFilterChange({ ...filters, minRating: r })}
              className={`flex-1 py-1.5 text-xs rounded-lg flex items-center justify-center gap-1 border transition-colors ${
                filters.minRating === r
                  ? 'bg-[#38281E] text-white border-[#38281E]'
                  : 'bg-[#FAF8F5] text-[#706357] border-[#EFE8DD] hover:border-[#C8A97E]'
              }`}
            >
              {r > 0 ? (
                <>
                  <Star className="w-3 h-3 fill-current text-[#C8A97E]" />
                  <span>{r}+</span>
                </>
              ) : (
                <span>All</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};
