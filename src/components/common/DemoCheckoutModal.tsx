import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ShieldAlert, CreditCard, Landmark, Truck, Printer, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import type { OrderDetails } from '../../types';

export const DemoCheckoutModal: React.FC = () => {
  const { isCheckoutOpen, closeCheckout, cart, subtotal, discount, shipping, tax, total, placeOrder, clearLastOrder } = useCart();

  const [step, setStep] = useState<'form' | 'success'>('form');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderDetails | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: 'Lady Genevieve Astor',
    email: 'astor.residence@luxury-estates.com',
    phone: '+1 (555) 789-2341',
    addressLine1: '740 Park Avenue, Penthouse B',
    city: 'New York',
    state: 'NY',
    postalCode: '10021',
    country: 'United States'
  });

  const [paymentMethod, setPaymentMethod] = useState('Credit Card (Demo Gateway)');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Valid Email is required';
    if (!formData.addressLine1.trim()) errs.addressLine1 = 'Address is required';
    if (!formData.city.trim()) errs.city = 'City is required';
    if (!formData.postalCode.trim()) errs.postalCode = 'Postal Code is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const order = placeOrder(formData, paymentMethod);
    setConfirmedOrder(order);
    setStep('success');
  };

  const handleClose = () => {
    closeCheckout();
    setStep('form');
    setConfirmedOrder(null);
    clearLastOrder();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#EFE8DD] overflow-hidden my-8"
          >
            {/* Modal Header */}
            <div className="px-6 py-4 bg-[#FAF8F5] border-b border-[#EFE8DD] flex items-center justify-between">
              <div>
                <h3 className="font-serif text-xl font-medium text-[#2B1D15]">
                  {step === 'form' ? 'Luxury Concierge Checkout' : 'Order Receipt & Confirmation'}
                </h3>
                <p className="text-[11px] text-[#8C7E72] uppercase tracking-wider">
                  RK Home &amp; Furniture Marketplace &bull; Demo Simulation
                </p>
              </div>
              <button
                onClick={handleClose}
                className="p-1.5 text-[#8C7E72] hover:text-[#2B1D15] rounded-full hover:bg-white transition-colors"
                aria-label="Close checkout"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Demo Notice Banner */}
            <div className="bg-[#FAF6EE] border-b border-[#E8DEC8] px-6 py-2.5 flex items-center gap-2 text-xs text-[#8C7E72]">
              <ShieldAlert className="w-4 h-4 text-[#C8A97E] flex-shrink-0" />
              <span>
                <strong>Frontend Demo:</strong> No actual financial transactions or card processing occur. Test orders generate an authentic digital receipt.
              </span>
            </div>

            {/* Modal Body */}
            {step === 'form' ? (
              <form onSubmit={handleCompleteOrder} className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
                {/* Shipping Details */}
                <div>
                  <h4 className="font-serif text-base font-semibold text-[#2B1D15] mb-3">
                    1. White-Glove Delivery Destination
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#706357] uppercase tracking-wider mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className={`w-full px-3 py-2 text-xs bg-[#FAF8F5] border rounded-lg focus:outline-none ${
                          errors.fullName ? 'border-red-500' : 'border-[#EFE8DD] focus:border-[#C8A97E]'
                        }`}
                      />
                      {errors.fullName && <p className="text-[10px] text-red-500 mt-0.5">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#706357] uppercase tracking-wider mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-3 py-2 text-xs bg-[#FAF8F5] border rounded-lg focus:outline-none ${
                          errors.email ? 'border-red-500' : 'border-[#EFE8DD] focus:border-[#C8A97E]'
                        }`}
                      />
                      {errors.email && <p className="text-[10px] text-red-500 mt-0.5">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#706357] uppercase tracking-wider mb-1">
                        Contact Phone
                      </label>
                      <input
                        type="text"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#EFE8DD] rounded-lg focus:outline-none focus:border-[#C8A97E]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#706357] uppercase tracking-wider mb-1">
                        Street Address *
                      </label>
                      <input
                        type="text"
                        value={formData.addressLine1}
                        onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                        className={`w-full px-3 py-2 text-xs bg-[#FAF8F5] border rounded-lg focus:outline-none ${
                          errors.addressLine1 ? 'border-red-500' : 'border-[#EFE8DD] focus:border-[#C8A97E]'
                        }`}
                      />
                      {errors.addressLine1 && <p className="text-[10px] text-red-500 mt-0.5">{errors.addressLine1}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#706357] uppercase tracking-wider mb-1">
                        City *
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className={`w-full px-3 py-2 text-xs bg-[#FAF8F5] border rounded-lg focus:outline-none ${
                          errors.city ? 'border-red-500' : 'border-[#EFE8DD] focus:border-[#C8A97E]'
                        }`}
                      />
                      {errors.city && <p className="text-[10px] text-red-500 mt-0.5">{errors.city}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-semibold text-[#706357] uppercase tracking-wider mb-1">
                          Postal Code *
                        </label>
                        <input
                          type="text"
                          value={formData.postalCode}
                          onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                          className={`w-full px-3 py-2 text-xs bg-[#FAF8F5] border rounded-lg focus:outline-none ${
                            errors.postalCode ? 'border-red-500' : 'border-[#EFE8DD] focus:border-[#C8A97E]'
                          }`}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#706357] uppercase tracking-wider mb-1">
                          Country
                        </label>
                        <input
                          type="text"
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#EFE8DD] rounded-lg focus:outline-none focus:border-[#C8A97E]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Selection */}
                <div>
                  <h4 className="font-serif text-base font-semibold text-[#2B1D15] mb-3">
                    2. Payment Method Simulation
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { id: 'card', name: 'Credit Card (Demo)', icon: CreditCard },
                      { id: 'bank', name: 'NetBanking / Wire', icon: Landmark },
                      { id: 'cod', name: 'White-Glove COD', icon: Truck },
                    ].map((p) => {
                      const Icon = p.icon;
                      const isSelected = paymentMethod.includes(p.name);
                      return (
                        <div
                          key={p.id}
                          onClick={() => setPaymentMethod(p.name)}
                          className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 text-center cursor-pointer transition-all ${
                            isSelected
                              ? 'border-[#C8A97E] bg-[#FAF6EE] shadow-sm'
                              : 'border-[#EFE8DD] bg-[#FAF8F5] hover:border-[#C8A97E]/50'
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${isSelected ? 'text-[#C8A97E]' : 'text-[#8C7E72]'}`} />
                          <span className="text-xs font-medium text-[#2B1D15]">{p.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Order Summary Recap */}
                <div className="bg-[#FAF8F5] p-4 rounded-xl border border-[#EFE8DD] space-y-2">
                  <div className="flex justify-between text-xs text-[#706357]">
                    <span>Items ({cart.reduce((a, b) => a + b.quantity, 0)})</span>
                    <span>${subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-xs text-emerald-700">
                      <span>Privilege Voucher Discount</span>
                      <span>-${discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs text-[#706357]">
                    <span>White-Glove Shipping</span>
                    <span>{shipping === 0 ? 'Complimentary' : `$${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-xs text-[#706357]">
                    <span>Estimated Tax</span>
                    <span>${tax.toLocaleString()}</span>
                  </div>
                  <div className="pt-2 border-t border-[#E8DEC8] flex justify-between font-serif font-bold text-base text-[#2B1D15]">
                    <span>Total Amount</span>
                    <span>${total.toLocaleString()}</span>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#38281E] hover:bg-[#C8A97E] active:scale-[0.99] text-white text-xs sm:text-sm font-semibold tracking-widest uppercase rounded-xl transition-all shadow-luxury"
                >
                  <span>Place Simulated Order (${total.toLocaleString()})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              /* Success Receipt View */
              <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600 mb-3">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-2xl font-semibold text-[#2B1D15]">
                    Order Reserved Successfully
                  </h4>
                  <p className="text-xs text-[#8C7E72] mt-1">
                    Order Reference: <strong className="text-[#38281E] font-mono">{confirmedOrder?.orderId}</strong>
                  </p>
                </div>

                {/* Printable receipt card */}
                <div className="p-5 bg-[#FAF8F5] border border-[#EFE8DD] rounded-xl space-y-4 text-xs text-[#2B1D15]">
                  <div className="flex justify-between items-start border-b border-[#E8DEC8] pb-3">
                    <div>
                      <p className="font-serif font-bold text-sm">RK Home &amp; Furniture Marketplace</p>
                      <p className="text-[11px] text-[#8C7E72]">Bespoke Order Confirmation</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-xs">{confirmedOrder?.orderDate}</p>
                      <p className="text-[11px] text-emerald-700 font-semibold">Status: Demo Confirmed</p>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-semibold uppercase tracking-wider text-[11px] text-[#8C7E72] mb-1">
                      White-Glove Delivery To:
                    </h5>
                    <p className="font-medium">{confirmedOrder?.shippingAddress.fullName}</p>
                    <p>{confirmedOrder?.shippingAddress.addressLine1}</p>
                    <p>
                      {confirmedOrder?.shippingAddress.city}, {confirmedOrder?.shippingAddress.state} {confirmedOrder?.shippingAddress.postalCode}
                    </p>
                    <p className="text-[#8C7E72]">{confirmedOrder?.shippingAddress.email} &bull; {confirmedOrder?.shippingAddress.phone}</p>
                    <p className="mt-2 text-[11px] text-[#C8A97E] font-semibold">
                      Estimated White-Glove Arrival: {confirmedOrder?.estimatedDelivery}
                    </p>
                  </div>

                  <div>
                    <h5 className="font-semibold uppercase tracking-wider text-[11px] text-[#8C7E72] mb-2">
                      Purchased Items ({confirmedOrder?.items.length})
                    </h5>
                    <div className="space-y-2 border-t border-[#F4EFE6] pt-2">
                      {confirmedOrder?.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-xs">
                          <div className="truncate max-w-[70%]">
                            <span className="font-medium">{item.product.name}</span>
                            <span className="text-[#8C7E72] ml-2">x{item.quantity}</span>
                          </div>
                          <span className="font-semibold">
                            ${(item.product.discountedPrice * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[#E8DEC8] pt-3 space-y-1 text-right">
                    <p className="text-[#8C7E72]">Subtotal: ${confirmedOrder?.subtotal.toLocaleString()}</p>
                    {confirmedOrder?.discount ? (
                      <p className="text-emerald-700">Discount: -${confirmedOrder.discount.toLocaleString()}</p>
                    ) : null}
                    <p className="text-[#8C7E72]">Delivery: Complimentary</p>
                    <p className="text-[#8C7E72]">Tax: ${confirmedOrder?.tax.toLocaleString()}</p>
                    <p className="font-serif font-bold text-base text-[#2B1D15] pt-1">
                      Grand Total: ${confirmedOrder?.total.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handlePrint}
                    className="flex-1 flex items-center justify-center gap-1.5 py-3 border border-[#38281E] text-[#38281E] hover:bg-[#FAF8F5] text-xs font-semibold tracking-wider uppercase rounded-xl transition-colors"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Receipt</span>
                  </button>
                  <button
                    onClick={handleClose}
                    className="flex-1 py-3 bg-[#38281E] hover:bg-[#C8A97E] text-white text-xs font-semibold tracking-wider uppercase rounded-xl transition-colors"
                  >
                    Return to Marketplace
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
