import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';
import { searchProductsLive } from '../../data/productsData';
import type { Product } from '../../types';

interface SearchBarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const POPULAR_SUGGESTIONS = [
  'Italian Leather Sofa',
  'Murano Glass Vase',
  'RapidAir Fryer',
  'Celestial Chandelier',
  'Egyptian Sateen Sheets',
  'Walnut Dining Table',
  'Abstract Canvas Oil'
];

export const SearchBarModal: React.FC<SearchBarModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.trim().length >= 2) {
      const hits = searchProductsLive(query, 6);
      setResults(hits);
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSelectProduct = (product: Product) => {
    onClose();
    navigate(`/product/${product.id}`);
  };

  const handleSelectQuery = (text: string) => {
    setQuery(text);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-md">
          {/* Overlay Click */}
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#EFE8DD] overflow-hidden z-10"
          >
            {/* Input Bar */}
            <div className="flex items-center px-5 py-4 border-b border-[#F4EFE6] gap-3">
              <Search className="w-5 h-5 text-[#C8A97E] flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 6,000 luxury pieces, master brands, or materials..."
                className="w-full bg-transparent text-[#2B1D15] placeholder-[#8C7E72] text-base focus:outline-none font-sans"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="p-1 text-[#8C7E72] hover:text-[#2B1D15]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={onClose}
                className="text-xs uppercase tracking-wider font-semibold px-2.5 py-1 bg-[#FAF8F5] hover:bg-[#F4EFE6] rounded-md text-[#706357]"
              >
                ESC
              </button>
            </div>

            {/* Results or Suggestions */}
            <div className="max-h-[60vh] overflow-y-auto p-5">
              {query.trim().length >= 2 ? (
                <div>
                  <div className="flex justify-between items-center text-xs tracking-wider uppercase text-[#8C7E72] mb-3">
                    <span>Search Results ({results.length})</span>
                    <span className="text-[#C8A97E] font-medium">Instant Live Discovery</span>
                  </div>

                  {results.length > 0 ? (
                    <div className="space-y-2">
                      {results.map((product) => (
                        <div
                          key={product.id}
                          onClick={() => handleSelectProduct(product)}
                          className="flex items-center gap-4 p-2.5 rounded-xl hover:bg-[#FAF8F5] border border-transparent hover:border-[#EFE8DD] transition-all cursor-pointer group"
                        >
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-14 h-14 object-cover rounded-lg bg-[#F4EFE6] flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <span className="text-[10px] uppercase tracking-wider text-[#C8A97E] font-semibold">
                              {product.brandName} &bull; {product.subcategoryName}
                            </span>
                            <h4 className="font-serif text-sm font-medium text-[#2B1D15] truncate group-hover:text-[#C8A97E] transition-colors">
                              {product.name}
                            </h4>
                            <p className="text-xs font-semibold text-[#38281E]">
                              ${product.discountedPrice.toLocaleString()}
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#C8A97E] opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-10">
                      <p className="font-serif text-lg text-[#2B1D15]">No luxury pieces match "{query}"</p>
                      <p className="text-xs text-[#8C7E72] mt-1">Try exploring by brand, material, or broad categories.</p>
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8C7E72] mb-3">
                    <Sparkles className="w-3.5 h-3.5 text-[#C8A97E]" />
                    <span>Curated Luxury Searches</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {POPULAR_SUGGESTIONS.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSelectQuery(item)}
                        className="text-xs bg-[#FAF8F5] hover:bg-[#FAF6EE] text-[#38281E] hover:text-[#C8A97E] border border-[#EFE8DD] px-3.5 py-1.5 rounded-full transition-colors"
                      >
                        {item}
                      </button>
                    ))}
                  </div>

                  <div className="text-xs font-semibold uppercase tracking-wider text-[#8C7E72] mb-3">
                    Browse Six Master Categories
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      { name: 'Furniture', path: '/category/furniture' },
                      { name: 'Kitchen Appliances', path: '/category/kitchen-appliances' },
                      { name: 'Home Decor', path: '/category/home-decor' },
                      { name: 'Lighting', path: '/category/lighting' },
                      { name: 'Bedding', path: '/category/bedding' },
                      { name: 'Wall Art', path: '/category/wall-art' },
                    ].map((cat, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          onClose();
                          navigate(cat.path);
                        }}
                        className="text-left p-2.5 rounded-lg border border-[#EFE8DD] bg-white hover:bg-[#FAF8F5] text-xs font-medium text-[#2B1D15] hover:text-[#C8A97E] transition-colors"
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
