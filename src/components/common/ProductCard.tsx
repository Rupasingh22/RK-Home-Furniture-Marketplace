import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';
import type { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

interface ProductCardProps {
  product: Product;
  className?: string;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  className = '',
  onQuickView
}) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [isHovered, setIsHovered] = useState(false);
  const inWishlist = isInWishlist(product.id);

  // Fallback image handling
  const [imgSrc, setImgSrc] = useState(product.images[0]);
  const secondaryImg = product.images[1] || product.images[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative flex flex-col bg-white rounded-xl overflow-hidden border border-[#EFE8DD] shadow-sm hover:shadow-luxury transition-all duration-300 ${className}`}
    >
      {/* Top Media Area */}
      <div className="relative aspect-[4/3.8] w-full overflow-hidden bg-[#F4EFE6]">
        {/* Main Image */}
        <img
          src={isHovered && secondaryImg ? secondaryImg : imgSrc}
          alt={product.name}
          onError={() => setImgSrc('https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80')}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.discountPercent > 0 && (
            <span className="px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase bg-[#38281E] text-[#FAF8F5] rounded-md shadow-sm">
              Save {product.discountPercent}%
            </span>
          )}
          {product.isNewArrival && (
            <span className="px-2.5 py-1 text-[11px] font-medium tracking-wider uppercase bg-[#C8A97E] text-white rounded-md shadow-sm">
              New Season
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-md ${
            inWishlist
              ? 'bg-[#2B1D15] text-[#C8A97E]'
              : 'bg-white/90 text-[#38281E] hover:bg-white hover:text-[#C8A97E]'
          }`}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Button (desktop hover) */}
        {onQuickView && (
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(product);
            }}
            className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF8F5]/95 hover:bg-white text-[#2B1D15] text-xs font-medium rounded-full shadow-md backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <Eye className="w-3.5 h-3.5 text-[#C8A97E]" />
            <span>Quick View</span>
          </button>
        )}
      </div>

      {/* Content Area */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          {/* Brand & Subcategory */}
          <div className="flex items-center justify-between text-[11px] tracking-wider uppercase text-[#8C7E72] mb-1">
            <Link
              to={`/brand/${product.brandId}`}
              className="hover:text-[#C8A97E] font-medium transition-colors truncate max-w-[65%]"
            >
              {product.brandName}
            </Link>
            <span className="text-[10px] text-[#C8A97E] font-semibold">{product.subcategoryName}</span>
          </div>

          {/* Product Title */}
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="font-serif text-[15px] sm:text-base font-medium text-[#2B1D15] line-clamp-1 hover:text-[#C8A97E] transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>

          {/* Rating Stars */}
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="flex items-center text-[#C8A97E]">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="text-xs font-semibold text-[#2B1D15]">{product.rating}</span>
            <span className="text-[11px] text-[#8C7E72]">({product.reviewCount})</span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="pt-2 border-t border-[#F4EFE6] flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-2">
              <span className="text-base sm:text-lg font-serif font-semibold text-[#2B1D15]">
                ${product.discountedPrice.toLocaleString()}
              </span>
              {product.discountPercent > 0 && (
                <span className="text-xs text-[#8C7E72] line-through">
                  ${product.regularPrice.toLocaleString()}
                </span>
              )}
            </div>
            <span className="text-[10px] text-emerald-700 font-medium">
              {product.inStock ? 'Ready to Ship' : 'Special Order'}
            </span>
          </div>

          {/* Quick Add to Bag */}
          <button
            onClick={() => addToCart(product, 1)}
            disabled={!product.inStock}
            aria-label="Add to cart"
            className="flex items-center gap-1.5 px-3 py-2 bg-[#38281E] hover:bg-[#C8A97E] active:scale-95 text-[#FAF8F5] text-xs font-medium tracking-wider uppercase rounded-lg transition-all duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
