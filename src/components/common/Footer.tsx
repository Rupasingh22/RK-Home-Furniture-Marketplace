import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight, ShieldCheck, Clock, Award } from 'lucide-react';
import { CATEGORIES_LIST } from '../../data/categoriesData';
import { useToast } from '../../context/ToastContext';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { showToast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address for VIP correspondence.', 'error');
      return;
    }
    setIsSubscribed(true);
    showToast('Welcome to the RK Home & Furniture Private Gazette. Your 10% privilege voucher is active (Code: LUXURY10).', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-[#1A130E] text-[#FAF8F5] pt-16 sm:pt-20 pb-12 border-t border-[#38281E] relative z-10">
      {/* Upper Newsletter & VIP Club Banner */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pb-16 border-b border-white/10">
        <div className="bg-[#2B1D15] rounded-3xl p-8 sm:p-12 border border-[#C8A97E]/30 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center lg:text-left">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              The RK Private Gazette
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl font-medium text-[#FAF8F5] mt-2 mb-3">
              Receive Curated Interior Portfolios &amp; Private Previews
            </h3>
            <p className="text-xs sm:text-sm text-[#EFE8DD]/70 leading-relaxed">
              Join over 45,000 discerning homeowners, architects, and interior designers. Receive exclusive seasonal lookbooks, invitation-only boutique releases, and a 10% welcome privilege.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full lg:w-auto max-w-md flex flex-col sm:flex-row gap-2.5">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your private email address..."
              className="px-4 py-3 bg-[#1A130E] border border-[#C8A97E]/40 rounded-xl text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#C8A97E] flex-1"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#C8A97E] hover:bg-[#B38F5A] active:scale-95 text-[#1A130E] text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>{isSubscribed ? 'Subscribed' : 'Subscribe'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Main 5-Column Grid */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 xl:gap-12">
        {/* Column 1: Brand Introduction */}
        <div className="lg:col-span-2 space-y-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] flex items-center justify-center text-[#1A130E] font-serif font-bold text-lg">
              RK
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-[#FAF8F5]">
                RK HOME &amp; FURNITURE
              </span>
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#C8A97E]">
                Luxury Interior Lifestyle
              </p>
            </div>
          </Link>
          <p className="text-xs sm:text-sm text-[#EFE8DD]/70 max-w-md leading-relaxed">
            An established international luxury furniture and interior lifestyle brand bringing together 120 master design houses and over 6,000 museum-caliber pieces. Engineered for refined residences, penthouses, and private estates globally.
          </p>

          <div className="pt-2 flex items-center gap-3 text-[#C8A97E]">
            <a href="#instagram" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#C8A97E] hover:text-[#1A130E] transition-all">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="#facebook" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#C8A97E] hover:text-[#1A130E] transition-all">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
            </a>
            <a href="#linkedin" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#C8A97E] hover:text-[#1A130E] transition-all">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/></svg>
            </a>
            <a href="#twitter" aria-label="X Twitter" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#C8A97E] hover:text-[#1A130E] transition-all">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>

          <div className="pt-4 grid grid-cols-2 gap-3 text-xs text-[#EFE8DD]/60">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C8A97E]" />
              <span>10-Yr Craftsmanship Warranty</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#C8A97E]" />
              <span>120 Master Heritage Brands</span>
            </div>
          </div>
        </div>

        {/* Column 2: 6 Marketplace Categories */}
        <div>
          <h4 className="font-serif text-base font-semibold text-[#FAF8F5] mb-4 pb-2 border-b border-white/10">
            Marketplace Portals
          </h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#EFE8DD]/70">
            {CATEGORIES_LIST.map((cat) => (
              <li key={cat.id}>
                <Link
                  to={`/category/${cat.id}`}
                  className="hover:text-[#C8A97E] transition-colors flex items-center justify-between"
                >
                  <span>{cat.name}</span>
                  <span className="text-[10px] text-[#C8A97E]">1,000 pcs</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Quick Navigation */}
        <div>
          <h4 className="font-serif text-base font-semibold text-[#FAF8F5] mb-4 pb-2 border-b border-white/10">
            Navigation &amp; Services
          </h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#EFE8DD]/70">
            <li><Link to="/" className="hover:text-[#C8A97E] transition-colors">Home Boutique</Link></li>
            <li><Link to="/about" className="hover:text-[#C8A97E] transition-colors">Our Heritage &amp; Story</Link></li>
            <li><Link to="/services" className="hover:text-[#C8A97E] transition-colors">White-Glove Services</Link></li>
            <li><Link to="/contact" className="hover:text-[#C8A97E] transition-colors">Bespoke Interior Concierge</Link></li>
            <li><Link to="/brand/ikea" className="hover:text-[#C8A97E] transition-colors">Brand Showcases</Link></li>
            <li><Link to="/contact" className="hover:text-[#C8A97E] transition-colors">Trade &amp; Architect Portal</Link></li>
          </ul>
        </div>

        {/* Column 4: Concierge & Flagship Contact */}
        <div>
          <h4 className="font-serif text-base font-semibold text-[#FAF8F5] mb-4 pb-2 border-b border-white/10">
            Flagship Concierge
          </h4>
          <ul className="space-y-3 text-xs sm:text-sm text-[#EFE8DD]/70">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C8A97E] flex-shrink-0 mt-0.5" />
              <span>RK Luxury Design Galleria, 88 Park Boulevard, Interior District (Demo)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#C8A97E] flex-shrink-0" />
              <span>+1 (800) 845-9200 (Concierge Desk)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#C8A97E] flex-shrink-0" />
              <span>concierge@rkhomefurniture.com</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#C8A97E] flex-shrink-0" />
              <span>Mon – Sun: 10:00 AM – 8:00 PM EST</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#8C7E72]">
        <p>
          &copy; {new Date().getFullYear()} RK Home &amp; Furniture Marketplace. All international rights reserved.
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <Link to="/about" className="hover:text-[#C8A97E] transition-colors">Privacy Policy</Link>
          <Link to="/about" className="hover:text-[#C8A97E] transition-colors">Terms of Service</Link>
          <Link to="/services" className="hover:text-[#C8A97E] transition-colors">White-Glove Shipping &amp; Returns</Link>
          <Link to="/contact" className="hover:text-[#C8A97E] transition-colors">Bespoke Inquiry</Link>
        </div>
      </div>
    </footer>
  );
};
