import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  ArrowRight,
  Compass
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { CATEGORIES_LIST } from '../../data/categoriesData';
import { SearchBarModal } from './SearchBarModal';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mobileCategoryExpanded, setMobileCategoryExpanded] = useState(false);

  const location = useLocation();
  const { cartCount, openCart } = useCart();
  const { wishlistCount, openWishlist } = useWishlist();

  // Handle sticky scroll background shift
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsCategoryOpen(false);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Category', path: '/category/furniture', isDropdown: true },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top Boutique Announcement Bar */}
      <div className="bg-[#1A130E] text-[#FAF8F5] text-[11px] tracking-widest uppercase py-2 px-4 border-b border-[#38281E]/40 font-medium">
        <div className="max-w-[1720px] mx-auto flex items-center justify-between">
          <div className="hidden sm:flex items-center gap-2 text-[#C8A97E]">
            <Compass className="w-3.5 h-3.5" />
            <span>International Luxury Furniture &amp; Interior Lifestyle Brand</span>
          </div>
          <div className="w-full sm:w-auto text-center flex items-center justify-center gap-2 text-[#EFE8DD]">
            <Sparkles className="w-3 h-3 text-[#C8A97E]" />
            <span>Complimentary White-Glove Installation on Orders Over $500</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[#8C7E72]">
            <Link to="/contact" className="hover:text-[#C8A97E] transition-colors">Concierge Desk</Link>
            <span className="text-white/20">|</span>
            <span className="text-[#C8A97E]">Curating 6,000 Pieces</span>
          </div>
        </div>
      </div>

      {/* Main Luxury Boutique Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-md py-3 border-b border-[#EFE8DD]'
            : 'bg-[#FAF8F5] py-4 sm:py-5 border-b border-[#EFE8DD]/70'
        }`}
      >
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between">
          
          {/* Brand Wordmark & Monogram Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#38281E] border border-[#C8A97E]/40 flex items-center justify-center text-[#C8A97E] font-serif font-bold text-lg tracking-wider shadow-sm group-hover:bg-[#2B1D15] transition-colors">
              RK
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-2xl font-semibold tracking-wide text-[#2B1D15] group-hover:text-[#C8A97E] transition-colors leading-none">
                RK HOME &amp; FURNITURE
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.25em] uppercase text-[#8C7E72] mt-0.5">
                Luxury Marketplace
              </span>
            </div>
          </Link>

          {/* Desktop Navigation (Exactly 5 Links) */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {navLinks.map((link) => {
              if (link.isDropdown) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setIsCategoryOpen(true)}
                    onMouseLeave={() => setIsCategoryOpen(false)}
                  >
                    <button
                      className={`flex items-center gap-1.5 text-xs xl:text-[13px] tracking-widest uppercase font-medium transition-colors py-2 ${
                        location.pathname.startsWith('/category')
                          ? 'text-[#C8A97E] font-semibold'
                          : 'text-[#2B1D15] hover:text-[#C8A97E]'
                      }`}
                    >
                      <span>Category</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#C8A97E] transition-transform duration-200 ${
                          isCategoryOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Category Dropdown (All 6 Categories) */}
                    <AnimatePresence>
                      {isCategoryOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 12, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 w-[740px] bg-white rounded-2xl shadow-2xl border border-[#EFE8DD] p-6 z-50 grid grid-cols-2 gap-4"
                        >
                          <div className="col-span-2 pb-3 mb-1 border-b border-[#F4EFE6] flex items-center justify-between">
                            <span className="text-xs uppercase tracking-widest text-[#8C7E72] font-semibold">
                              Six Curated Marketplace Portals
                            </span>
                            <span className="text-[11px] text-[#C8A97E] font-medium">
                              120 Master Brands &bull; 6,000 Products
                            </span>
                          </div>

                          {CATEGORIES_LIST.map((cat) => (
                            <Link
                              key={cat.id}
                              to={`/category/${cat.id}`}
                              className="group/item flex items-center gap-3.5 p-3 rounded-xl hover:bg-[#FAF8F5] border border-transparent hover:border-[#EFE8DD] transition-all"
                            >
                              <img
                                src={cat.heroImage}
                                alt={cat.name}
                                className="w-14 h-14 rounded-lg object-cover bg-[#F4EFE6] flex-shrink-0"
                              />
                              <div className="min-w-0">
                                <h4 className="font-serif text-sm font-semibold text-[#2B1D15] group-hover/item:text-[#C8A97E] transition-colors flex items-center gap-1.5">
                                  <span>{cat.name}</span>
                                  <ArrowRight className="w-3 h-3 text-[#C8A97E] opacity-0 group-hover/item:opacity-100 transform -translate-x-1 group-hover/item:translate-x-0 transition-all" />
                                </h4>
                                <p className="text-[11px] text-[#8C7E72] line-clamp-1 mt-0.5">
                                  {cat.subcategories.slice(0, 3).join(', ')}...
                                </p>
                              </div>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`relative text-xs xl:text-[13px] tracking-widest uppercase font-medium py-2 transition-colors ${
                    isActive ? 'text-[#C8A97E] font-semibold' : 'text-[#2B1D15] hover:text-[#C8A97E]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="header-active-line"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C8A97E]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Icons (Search, Wishlist, Cart, Mobile Toggle) */}
          <div className="flex items-center gap-2 sm:gap-3.5">
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-full text-xs text-[#706357] hover:text-[#2B1D15] bg-[#FAF6EE] hover:bg-[#EFE8DD] border border-[#E8DEC8] transition-all"
              aria-label="Search collection"
            >
              <Search className="w-4 h-4 text-[#C8A97E]" />
              <span className="hidden sm:inline font-sans tracking-wide">Search 6,000 Pieces...</span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={openWishlist}
              className="relative p-2.5 rounded-full text-[#38281E] hover:text-[#C8A97E] hover:bg-[#FAF6EE] transition-colors"
              aria-label="View Wishlist"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#C8A97E] text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Bag Button */}
            <button
              onClick={openCart}
              className="relative flex items-center gap-2 px-3 py-2 bg-[#38281E] hover:bg-[#C8A97E] text-[#FAF8F5] rounded-full transition-all duration-200 shadow-sm active:scale-95"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#C8A97E]" />
              <span className="text-xs font-semibold tracking-wider uppercase hidden sm:inline">Bag</span>
              <span className="w-5 h-5 rounded-full bg-white/20 text-white text-[11px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#2B1D15] hover:text-[#C8A97E] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden bg-white border-b border-[#EFE8DD] shadow-xl"
            >
              <div className="px-6 py-6 space-y-4">
                <Link
                  to="/"
                  className="block text-sm uppercase tracking-widest font-medium text-[#2B1D15] hover:text-[#C8A97E]"
                >
                  Home
                </Link>
                <Link
                  to="/about"
                  className="block text-sm uppercase tracking-widest font-medium text-[#2B1D15] hover:text-[#C8A97E]"
                >
                  About
                </Link>
                <Link
                  to="/services"
                  className="block text-sm uppercase tracking-widest font-medium text-[#2B1D15] hover:text-[#C8A97E]"
                >
                  Services
                </Link>

                {/* Mobile Category Accordion */}
                <div>
                  <button
                    onClick={() => setMobileCategoryExpanded(!mobileCategoryExpanded)}
                    className="w-full flex items-center justify-between text-sm uppercase tracking-widest font-medium text-[#2B1D15] hover:text-[#C8A97E] py-1"
                  >
                    <span>Category</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${mobileCategoryExpanded ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileCategoryExpanded && (
                    <div className="pl-4 mt-2 space-y-2 border-l-2 border-[#C8A97E]/30">
                      {CATEGORIES_LIST.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/category/${cat.id}`}
                          className="block text-xs font-serif text-[#706357] hover:text-[#C8A97E] py-1"
                        >
                          {cat.name} ({cat.subcategories.length} subcategories)
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  to="/contact"
                  className="block text-sm uppercase tracking-widest font-medium text-[#2B1D15] hover:text-[#C8A97E]"
                >
                  Contact
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Global Modals & Drawers */}
      <SearchBarModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};
