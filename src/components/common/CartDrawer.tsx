import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    couponCode,
    isCouponApplied,
    applyCoupon,
    removeCoupon,
    openCheckout
  } = useCart();

  const [inputCoupon, setInputCoupon] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCoupon.trim()) {
      applyCoupon(inputCoupon);
      setInputCoupon('');
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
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
                  <ShoppingBag className="w-5 h-5 text-[#C8A97E]" />
                  <h3 className="font-serif text-lg font-medium text-[#2B1D15]">
                    Shopping Bag ({cart.reduce((a, b) => a + b.quantity, 0)})
                  </h3>
                </div>
                <button
                  onClick={closeCart}
                  className="p-1.5 text-[#8C7E72] hover:text-[#2B1D15] rounded-full hover:bg-[#FAF8F5] transition-colors"
                  aria-label="Close cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cart.length > 0 ? (
                  cart.map((item) => (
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
                            <Link
                              to={`/product/${item.product.id}`}
                              onClick={closeCart}
                              className="font-serif text-sm font-medium text-[#2B1D15] hover:text-[#C8A97E] line-clamp-1 transition-colors"
                            >
                              {item.product.name}
                            </Link>
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-[#8C7E72] hover:text-red-500 transition-colors p-1"
                              title="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] text-[#8C7E72] mt-0.5">
                            {item.selectedColor && `Color: ${item.selectedColor} `}
                            {item.selectedSize && `• Size: ${item.selectedSize}`}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#F4EFE6]">
                          {/* Quantity control */}
                          <div className="flex items-center border border-[#EFE8DD] rounded-md bg-[#FAF8F5]">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="p-1 hover:text-[#C8A97E] text-[#706357]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-semibold text-[#2B1D15]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="p-1 hover:text-[#C8A97E] text-[#706357]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="font-serif text-sm font-semibold text-[#2B1D15]">
                            ${(item.product.discountedPrice * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-16 px-4">
                    <div className="w-16 h-16 rounded-full bg-[#FAF8F5] border border-[#EFE8DD] flex items-center justify-center mx-auto mb-4 text-[#C8A97E]">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <h4 className="font-serif text-lg font-medium text-[#2B1D15]">
                      Your Bag is Currently Empty
                    </h4>
                    <p className="text-xs text-[#8C7E72] mt-1.5 max-w-xs mx-auto leading-relaxed">
                      Explore our six curated marketplace categories to curate your luxury residential space.
                    </p>
                    <button
                      onClick={closeCart}
                      className="mt-6 inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#38281E] hover:bg-[#C8A97E] text-white text-xs font-semibold tracking-wider uppercase rounded-xl transition-all shadow-md"
                    >
                      <span>Explore Master Collections</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Footer Summary */}
              {cart.length > 0 && (
                <div className="p-5 bg-white border-t border-[#EFE8DD] space-y-3.5">
                  {/* Coupon Form */}
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-[#C8A97E] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={inputCoupon}
                        onChange={(e) => setInputCoupon(e.target.value)}
                        placeholder="Promo code (Try LUXURY10)"
                        disabled={isCouponApplied}
                        className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAF8F5] border border-[#EFE8DD] rounded-lg focus:outline-none focus:border-[#C8A97E]"
                      />
                    </div>
                    {isCouponApplied ? (
                      <button
                        type="button"
                        onClick={removeCoupon}
                        className="px-3 py-2 text-xs text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                      >
                        Remove
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="px-3 py-2 text-xs font-semibold uppercase tracking-wider bg-[#38281E] hover:bg-[#C8A97E] text-white rounded-lg transition-colors"
                      >
                        Apply
                      </button>
                    )}
                  </form>

                  {/* Calculations */}
                  <div className="space-y-1.5 text-xs text-[#706357] pt-2">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-semibold text-[#2B1D15]">${subtotal.toLocaleString()}</span>
                    </div>
                    {isCouponApplied && (
                      <div className="flex justify-between text-emerald-700 font-medium">
                        <span>Luxury Privileges ({couponCode})</span>
                        <span>-${discount.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>White-Glove Delivery</span>
                      <span>{shipping === 0 ? <strong className="text-emerald-700">Complimentary</strong> : `$${shipping}`}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Estimated Tax (8%)</span>
                      <span>${tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-[#F4EFE6] text-sm sm:text-base font-serif font-bold text-[#2B1D15]">
                      <span>Grand Total</span>
                      <span>${total.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={openCheckout}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-[#38281E] hover:bg-[#C8A97E] active:scale-[0.99] text-white text-xs sm:text-sm font-semibold tracking-widest uppercase rounded-xl transition-all duration-200 shadow-luxury"
                  >
                    <span>Proceed to Demo Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#8C7E72] pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C8A97E]" />
                    <span>Demo mode with simulated order confirmation receipt</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
