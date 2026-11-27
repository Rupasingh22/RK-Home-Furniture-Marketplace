import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Star, ArrowRight, Check } from 'lucide-react';
import type { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [selectedImg, setSelectedImg] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const currentImg = selectedImg || product.images[0];
  const inWishlist = isInWishlist(product.id);

  const handleAdd = () => {
    addToCart(
      product,
      quantity,
      selectedColor || product.availableColors?.[0]?.name,
      selectedSize || product.availableSizes?.[0]
    );
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-[#EFE8DD] overflow-hidden my-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-[#38281E] shadow-sm transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Gallery Left */}
            <div className="p-6 bg-[#FAF8F5] flex flex-col justify-between">
              <div className="aspect-square rounded-xl overflow-hidden bg-[#F4EFE6] mb-3">
                <img
                  src={currentImg}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImg(img)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      currentImg === img ? 'border-[#C8A97E]' : 'border-transparent opacity-70'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Info Right */}
            <div className="p-6 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs tracking-wider uppercase text-[#8C7E72] mb-1">
                  <span className="text-[#C8A97E] font-semibold">{product.brandName}</span>
                  <span>ID: {product.id}</span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#2B1D15] leading-snug">
                  {product.name}
                </h3>

                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center text-[#C8A97E]">
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <span className="text-sm font-semibold">{product.rating}</span>
                  <span className="text-xs text-[#8C7E72]">({product.reviewCount} verified reviews)</span>
                </div>

                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-serif text-2xl font-bold text-[#2B1D15]">
                    ${product.discountedPrice.toLocaleString()}
                  </span>
                  {product.discountPercent > 0 && (
                    <span className="text-sm text-[#8C7E72] line-through">
                      ${product.regularPrice.toLocaleString()}
                    </span>
                  )}
                  {product.discountPercent > 0 && (
                    <span className="px-2 py-0.5 text-xs font-semibold bg-[#38281E] text-white rounded">
                      Save {product.discountPercent}%
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#706357] mt-3 line-clamp-3 leading-relaxed">
                  {product.description}
                </p>

                {/* Available Colors */}
                {product.availableColors && product.availableColors.length > 0 && (
                  <div className="mt-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#706357] block mb-1.5">
                      Finish / Hue: {selectedColor || product.availableColors[0].name}
                    </span>
                    <div className="flex gap-2">
                      {product.availableColors.map((c, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedColor(c.name)}
                          className={`w-7 h-7 rounded-full border-2 transition-all flex items-center justify-center ${
                            (selectedColor || product.availableColors![0].name) === c.name
                              ? 'border-[#38281E] scale-110'
                              : 'border-transparent'
                          }`}
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        >
                          {(selectedColor || product.availableColors![0].name) === c.name && (
                            <Check className="w-3.5 h-3.5 text-white mix-blend-difference" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Available Sizes */}
                {product.availableSizes && product.availableSizes.length > 0 && (
                  <div className="mt-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#706357] block mb-1">
                      Size:
                    </span>
                    <div className="flex gap-1.5">
                      {product.availableSizes.map((s, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedSize(s)}
                          className={`px-2.5 py-1 text-xs rounded border ${
                            (selectedSize || product.availableSizes![0]) === s
                              ? 'bg-[#38281E] text-white border-[#38281E]'
                              : 'border-[#EFE8DD] text-[#706357]'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div className="mt-3 flex items-center gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#706357]">
                    Qty:
                  </span>
                  <div className="flex items-center border border-[#EFE8DD] rounded-md bg-[#FAF8F5]">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-2 py-0.5 text-xs text-[#706357]"
                    >
                      -
                    </button>
                    <span className="px-2 text-xs font-bold text-[#2B1D15]">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="px-2 py-0.5 text-xs text-[#706357]"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-3 border-t border-[#F4EFE6]">
                <div className="flex gap-2.5">
                  <button
                    onClick={handleAdd}
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#38281E] hover:bg-[#C8A97E] text-white text-xs font-semibold tracking-wider uppercase rounded-xl transition-colors shadow-sm"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </button>
                  <button
                    onClick={() => toggleWishlist(product)}
                    className={`p-3 rounded-xl border flex items-center justify-center transition-colors ${
                      inWishlist
                        ? 'border-[#C8A97E] bg-[#FAF6EE] text-[#C8A97E]'
                        : 'border-[#EFE8DD] text-[#38281E] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <Link
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="w-full flex items-center justify-center gap-1.5 text-xs text-[#8C7E72] hover:text-[#C8A97E] font-medium"
                >
                  <span>View Complete Architectural Specifications</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
