import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';

export const WishlistDrawer: React.FC = () => {
  const { wishlist, isWishlistOpen, closeWishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToBag = (item: typeof wishlist[0]) => {
    addToCart(item.product, 1);
    removeFromWishlist(item.product.id);
  };

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeWishlist}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 240 }}
              className="w-screen max-w-md bg-[#FAF8F5] border-l border-[#EFE8DD] shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-5 border-b border-[#EFE8DD] bg-white flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Heart className="w-5 h-5 text-[#C8A97E] fill-current" />
                  <h3 className="font-serif text-lg font-medium text-[#2B1D15]">
                    Saved Wishlist ({wishlist.length})
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  {wishlist.length > 0 && (
                    <button
                      onClick={clearWishlist}
                      className="text-xs text-[#8C7E72] hover:text-red-500 transition-colors mr-2"
                    >
                      Clear All
                    </button>
                  )}
                  <button
                    onClick={closeWishlist}
                    className="p-1.5 text-[#8C7E72] hover:text-[#2B1D15] rounded-full hover:bg-[#FAF8F5] transition-colors"
                    aria-label="Close wishlist"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {wishlist.length > 0 ? (
                  wishlist.map((item) => (
                    <div
                      key={item.product.id}
                      className="bg-white p-3.5 rounded-xl border border-[#EFE8DD] flex gap-3.5 shadow-sm"
                    >
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-lg bg-[#F4EFE6] flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <span className="text-[10px] tracking-wider uppercase text-[#C8A97E] font-semibold">
                              {item.product.brandName}
                            </span>
                            <button
                              onClick={() => removeFromWishlist(item.product.id)}
                              className="text-[#8C7E72] hover:text-red-500 transition-colors p-1"
                              title="Remove"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <Link
                            to={`/product/${item.product.id}`}
                            onClick={closeWishlist}
                            className="font-serif text-sm font-medium text-[#2B1D15] hover:text-[#C8A97E] line-clamp-1 transition-colors"
                          >
                            {item.product.name}
                          </Link>
                          <p className="text-xs font-semibold text-[#38281E] mt-1">
                            ${item.product.discountedPrice.toLocaleString()}
                          </p>
                        </div>

                        {/* Move to bag button */}
                        <div className="pt-2 border-t border-[#F4EFE6] flex justify-end">
                          <button
                            onClick={() => handleMoveToBag(item)}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#38281E] hover:bg-[#C8A97E] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors shadow-sm"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Move to Bag</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-16 px-4">
                    <div className="w-16 h-16 rounded-full bg-[#FAF8F5] border border-[#EFE8DD] flex items-center justify-center mx-auto mb-4 text-[#C8A97E]">
                      <Heart className="w-8 h-8" />
                    </div>
                    <h4 className="font-serif text-lg font-medium text-[#2B1D15]">
                      No Saved Pieces Yet
                    </h4>
                    <p className="text-xs text-[#8C7E72] mt-1.5 max-w-xs mx-auto leading-relaxed">
                      Tap the heart icon on any piece to save your favorite luxury inspirations for later.
                    </p>
                    <button
                      onClick={closeWishlist}
                      className="mt-6 inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#38281E] hover:bg-[#C8A97E] text-white text-xs font-semibold tracking-wider uppercase rounded-xl transition-all shadow-md"
                    >
                      <span>Discover Collections</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
