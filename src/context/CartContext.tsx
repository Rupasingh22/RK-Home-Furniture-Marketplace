import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Product, CartItem, OrderDetails } from '../types';
import { useToast } from './ToastContext';

interface CartContextType {
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  couponCode: string;
  isCouponApplied: boolean;
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  lastOrder: OrderDetails | null;
  addToCart: (product: Product, quantity?: number, color?: string, size?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  openCart: () => void;
  closeCart: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  placeOrder: (shippingAddress: OrderDetails['shippingAddress'], paymentMethod: string) => OrderDetails;
  clearLastOrder: () => void;
}

const CART_STORAGE_KEY = 'rk_luxury_marketplace_cart_v1';
const CART_COUPON_KEY = 'rk_luxury_marketplace_coupon_v1';

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showToast } = useToast();
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [couponCode, setCouponCode] = useState<string>(() => {
    try {
      return localStorage.getItem(CART_COUPON_KEY) || '';
    } catch {
      return '';
    }
  });

  const [isCouponApplied, setIsCouponApplied] = useState<boolean>(() => {
    return !!localStorage.getItem(CART_COUPON_KEY);
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<OrderDetails | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed saving cart to localStorage', e);
    }
  }, [cart]);

  const addToCart = (product: Product, quantity = 1, color?: string, size?: string) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, {
          product,
          quantity,
          selectedColor: color || product.availableColors?.[0]?.name,
          selectedSize: size || product.availableSizes?.[0]
        }];
      }
    });

    showToast(`Added "${product.name}" to your shopping bag.`);
  };

  const removeFromCart = (productId: string) => {
    const item = cart.find(i => i.product.id === productId);
    setCart(prev => prev.filter(i => i.product.id !== productId));
    if (item) {
      showToast(`Removed "${item.product.name}" from shopping bag.`, 'info');
    }
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        return { ...item, quantity };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyCoupon = (code: string): boolean => {
    const normalized = code.trim().toUpperCase();
    if (normalized === 'LUXURY10' || normalized === 'WELCOME10') {
      setCouponCode(normalized);
      setIsCouponApplied(true);
      try {
        localStorage.setItem(CART_COUPON_KEY, normalized);
      } catch {}
      showToast('10% Luxury Privileges voucher successfully applied!', 'success');
      return true;
    } else {
      showToast('Invalid promo code. Try "LUXURY10"', 'error');
      return false;
    }
  };

  const removeCoupon = () => {
    setCouponCode('');
    setIsCouponApplied(false);
    try {
      localStorage.removeItem(CART_COUPON_KEY);
    } catch {}
    showToast('Promo voucher removed', 'info');
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const openCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };
  const closeCheckout = () => setIsCheckoutOpen(false);

  // Calculations
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + (item.product.discountedPrice * item.quantity), 0);
  const discount = isCouponApplied ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 45;
  const tax = Math.round((subtotal - discount) * 0.08);
  const total = Math.max(0, subtotal - discount + shipping + tax);

  const placeOrder = (
    shippingAddress: OrderDetails['shippingAddress'],
    paymentMethod: string
  ): OrderDetails => {
    const orderId = `RK-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;
    const today = new Date();
    const deliveryDate = new Date();
    deliveryDate.setDate(today.getDate() + 5);

    const order: OrderDetails = {
      orderId,
      items: [...cart],
      subtotal,
      discount,
      shipping,
      tax,
      total,
      shippingAddress,
      paymentMethod,
      orderDate: today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      estimatedDelivery: deliveryDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    };

    setLastOrder(order);
    clearCart();
    return order;
  };

  const clearLastOrder = () => setLastOrder(null);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        subtotal,
        discount,
        shipping,
        tax,
        total,
        couponCode,
        isCouponApplied,
        isCartOpen,
        isCheckoutOpen,
        lastOrder,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        openCart,
        closeCart,
        openCheckout,
        closeCheckout,
        placeOrder,
        clearLastOrder
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
