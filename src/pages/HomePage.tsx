import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Quote,
  CheckCircle2
} from 'lucide-react';
import { CATEGORIES_LIST } from '../data/categoriesData';
import {
  getFeaturedProducts,
  getTrendingProducts
} from '../data/productsData';
import { ProductCard } from '../components/common/ProductCard';
import { CategoryCard } from '../components/common/CategoryCard';
import { TypingText } from '../components/common/TypingText';
import { AnimatedSection } from '../components/common/AnimatedSection';
import { QuickViewModal } from '../components/common/QuickViewModal';
import type { Product } from '../types';

export const HomePage: React.FC = () => {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Products for sections
  const furniturePieces = getFeaturedProducts('furniture', 4);
  const decorPieces = getFeaturedProducts('home-decor', 4);
  const kitchenPieces = getFeaturedProducts('kitchen-appliances', 4);
  const lightingPieces = getFeaturedProducts('lighting', 4);
  const beddingPieces = getFeaturedProducts('bedding', 4);
  const artPieces = getFeaturedProducts('wall-art', 4);
  const trendingPieces = getTrendingProducts(undefined, 8);

  return (
    <div className="w-full bg-[#FAF8F5]">
      {/* ========================================================
          SECTION 1: LUXURY INTERIOR HERO WITH TYPING ANIMATION
          ======================================================== */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#1A130E] text-[#FAF8F5]">
        {/* Background Interior Photography */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2400&q=90"
            alt="Luxury Interior Living Room"
            className="w-full h-full object-cover opacity-45 scale-105 animate-pulse"
            style={{ animationDuration: '10s' }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A130E] via-[#1A130E]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A130E] via-transparent to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-20 w-full">
          <div className="max-w-3xl">
            {/* Super Header Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#C8A97E]/40 mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C8A97E]" />
              <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#EFE8DD]">
                120 Master Brands &bull; 6,000 Curated Pieces
              </span>
            </motion.div>

            {/* Character-by-character Typing Headline */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mb-6"
            >
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-7xl font-normal tracking-tight text-white leading-[1.1]">
                Elevated Living.
                <br />
                <TypingText
                  phrases={[
                    'Beautiful Spaces. Better Living.',
                    'Designed for Your Lifestyle.',
                    'Make Every Corner Special.',
                    'Bring Your Dream Home to Life.'
                  ]}
                  className="text-[#C8A97E] italic font-normal"
                />
              </h1>
            </motion.div>

            {/* Editorial Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-sm sm:text-lg text-[#EFE8DD]/85 max-w-xl font-light leading-relaxed mb-8"
            >
              Immerse yourself in world-class furniture architecture, culinary appliances, sculptural lighting, and curated art. Handcrafted to turn residences into tranquil sanctuaries.
            </motion.p>

            {/* Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link
                to="/category/furniture"
                className="px-8 py-4 bg-[#C8A97E] hover:bg-[#B38F5A] active:scale-95 text-[#1A130E] text-xs sm:text-sm font-bold tracking-widest uppercase rounded-xl transition-all shadow-luxury-gold flex items-center gap-2 group"
              >
                <span>Shop Master Collection</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 active:scale-95 text-white border border-white/20 text-xs sm:text-sm font-medium tracking-widest uppercase rounded-xl transition-all backdrop-blur-sm"
              >
                Explore Brand Heritage
              </Link>
            </motion.div>

            {/* Trust Pill Elements */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-12 pt-8 border-t border-white/15 grid grid-cols-3 gap-6 max-w-lg text-white"
            >
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#C8A97E]">6,000+</span>
                <p className="text-[10px] sm:text-xs text-white/70 uppercase tracking-wider mt-0.5">Verified Pieces</p>
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#C8A97E]">120</span>
                <p className="text-[10px] sm:text-xs text-white/70 uppercase tracking-wider mt-0.5">Design Houses</p>
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#C8A97E]">100%</span>
                <p className="text-[10px] sm:text-xs text-white/70 uppercase tracking-wider mt-0.5">Artisanal Quality</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 2: EXPLORE OUR SIX MASTER CATEGORIES
          ======================================================== */}
      <section className="py-20 sm:py-28 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              Curated Portals
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#2B1D15] mt-2">
              Explore Our Six Main Categories
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#706357] max-w-md mt-4 md:mt-0 leading-relaxed">
            Each category represents a comprehensive marketplace of 20 verified brands and 1,000 distinct luxury pieces.
          </p>
        </div>

        {/* 6 Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {CATEGORIES_LIST.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </section>

      {/* ========================================================
          SECTION 3: CURATED FURNITURE COLLECTIONS
          ======================================================== */}
      <AnimatedSection className="py-16 sm:py-24 bg-[#FAF6EE] border-y border-[#EFE8DD]">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
                Living &bull; Dining &bull; Sanctuary
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2B1D15] mt-1.5">
                Curated Furniture Collections
              </h2>
            </div>
            <Link
              to="/category/furniture"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#38281E] hover:text-[#C8A97E] transition-colors mt-3 md:mt-0"
            >
              <span>View All 1,000 Furniture Pieces</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {furniturePieces.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ========================================================
          SECTION 4: DESIGNER HOME DECOR
          ======================================================== */}
      <AnimatedSection className="py-16 sm:py-24 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              Artisanal Accents &bull; Murano Glass &bull; Marble
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2B1D15] mt-1.5">
              Designer Home Decor &amp; Objects
            </h2>
          </div>
          <Link
            to="/category/home-decor"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#38281E] hover:text-[#C8A97E] transition-colors mt-3 md:mt-0"
          >
            <span>Explore Decor Collection</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {decorPieces.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      </AnimatedSection>

      {/* ========================================================
          SECTION 5: MODERN KITCHEN & APPLIANCES
          ======================================================== */}
      <AnimatedSection className="py-16 sm:py-24 bg-[#F4EFE6] border-y border-[#E8DEC8]">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
                Culinary Precision &bull; European Engineering
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2B1D15] mt-1.5">
                Modern Kitchen &amp; Gourmet Appliances
              </h2>
            </div>
            <Link
              to="/category/kitchen-appliances"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#38281E] hover:text-[#C8A97E] transition-colors mt-3 md:mt-0"
            >
              <span>Explore Kitchen Appliances</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {kitchenPieces.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ========================================================
          SECTION 6: LIGHTING COLLECTION
          ======================================================== */}
      <AnimatedSection className="py-16 sm:py-24 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              Luminous Architecture &bull; Chandeliers &bull; Sculptural Lamps
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2B1D15] mt-1.5">
              Architectural &amp; Designer Lighting
            </h2>
          </div>
          <Link
            to="/category/lighting"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#38281E] hover:text-[#C8A97E] transition-colors mt-3 md:mt-0"
          >
            <span>Explore Lighting Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {lightingPieces.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      </AnimatedSection>

      {/* ========================================================
          SECTION 7: PREMIUM BEDDING & COMFORT
          ======================================================== */}
      <AnimatedSection className="py-16 sm:py-24 bg-[#FAF6EE] border-y border-[#EFE8DD]">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
                Giza Egyptian Cotton &bull; Mulberry Silk &bull; Goose Down
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2B1D15] mt-1.5">
                Premium Bedding &amp; Sleep Sanctuary
              </h2>
            </div>
            <Link
              to="/category/bedding"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#38281E] hover:text-[#C8A97E] transition-colors mt-3 md:mt-0"
            >
              <span>Explore Bedding Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {beddingPieces.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ========================================================
          SECTION 8: WALL ART & INTERIOR INSPIRATION
          ======================================================== */}
      <AnimatedSection className="py-16 sm:py-24 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              Curated Canvases &bull; Textured Reliefs &bull; Bronze
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2B1D15] mt-1.5">
              Wall Art &amp; Gallery Architecture
            </h2>
          </div>
          <Link
            to="/category/wall-art"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#38281E] hover:text-[#C8A97E] transition-colors mt-3 md:mt-0"
          >
            <span>Explore Wall Art Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {artPieces.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      </AnimatedSection>

      {/* ========================================================
          SECTION 9: TRENDING PRODUCTS & EXCLUSIVE OFFERS
          ======================================================== */}
      <AnimatedSection className="py-16 sm:py-24 bg-[#1A130E] text-[#FAF8F5]">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              Seasonal Private Curation
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-white mt-2 mb-4">
              Trending Pieces &amp; Exclusive Privileges
            </h2>
            <p className="text-xs sm:text-sm text-[#EFE8DD]/70 leading-relaxed">
              Discover our most sought-after furniture silhouettes, certified best-sellers, and seasonal additions favored by international designers.
            </p>
          </div>

          {/* 8 Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingPieces.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>

          {/* Full-Width Exclusive Privilege Banner */}
          <div className="mt-16 bg-[#2B1D15] rounded-3xl p-8 sm:p-12 border border-[#C8A97E]/30 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="text-[11px] uppercase tracking-widest text-[#C8A97E] font-semibold">
                Limited Reservation Privilege
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white mt-1 mb-2">
                Save 10% on Your Inaugural Order
              </h3>
              <p className="text-xs sm:text-sm text-[#EFE8DD]/80 leading-relaxed">
                Apply voucher code <strong className="text-[#C8A97E] font-mono">LUXURY10</strong> at checkout to redeem complimentary white-glove assembly and 10% off any order exceeding $500.
              </p>
            </div>
            <Link
              to="/category/furniture"
              className="px-8 py-3.5 bg-[#C8A97E] hover:bg-[#B38F5A] active:scale-95 text-[#1A130E] text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md whitespace-nowrap"
            >
              Shop Privileged Collection
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {/* ========================================================
          SECTION 10: BRAND STORY, TESTIMONIALS & FINAL CTA
          ======================================================== */}
      <AnimatedSection className="py-20 sm:py-28 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 items-center mb-20">
          {/* Editorial Brand Image */}
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85"
              alt="Artisanal Architecture Studio"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A130E]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-[11px] tracking-widest uppercase text-[#C8A97E] font-semibold">
                Artisanal Craftsmanship
              </span>
              <p className="font-serif text-xl sm:text-2xl mt-1">
                "We do not merely create furniture; we craft the stage for human memory."
              </p>
            </div>
          </div>

          {/* Story Text */}
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              The RK Philosophy
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#2B1D15] leading-tight">
              Crafted with Purpose. Designed for Generations.
            </h2>
            <p className="text-sm sm:text-base text-[#706357] leading-relaxed">
              Founded on the belief that true luxury resides in restraint, harmony, and authentic materials, RK Home &amp; Furniture Marketplace bridges the world’s most venerable design houses with modern architectural spaces.
            </p>
            <p className="text-sm sm:text-base text-[#706357] leading-relaxed">
              Every solid timber frame, hand-spun Egyptian textile, and blown glass luminaire is vetted across our 40-point craftsmanship index. We honor the heritage of our makers and the sanctuaries of our clients.
            </p>

            <div className="pt-2 flex flex-wrap gap-6 text-xs text-[#2B1D15] font-semibold">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C8A97E]" />
                <span>Ethically Sourced FSC Hardwoods</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C8A97E]" />
                <span>Complimentary White-Glove Setup</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C8A97E]" />
                <span>10-Year Structural Guarantee</span>
              </div>
            </div>

            <div className="pt-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#38281E] hover:text-[#C8A97E] transition-colors"
              >
                <span>Read Full Brand Manifesto</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Client Testimonials */}
        <div className="border-t border-[#EFE8DD] pt-16">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              Client Commendations
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#2B1D15] mt-1">
              Words from Distinguished Collectors
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote: "The Italian aniline leather sectional transformed our living pavilion. The seamless white-glove placement was carried out with consummate professionalism.",
                author: "Harrison Sterling",
                title: "Architectural Patron, Beverly Hills"
              },
              {
                quote: "RK Home’s lighting curation is unmatched. The custom Flos chandelier arrived flawlessly packed with full dimming compatibility and breathtaking brilliance.",
                author: "Sabrina De Luca",
                title: "Principal Interior Architect, Milan"
              },
              {
                quote: "From the Giza cotton bedding to the bespoke walnut dining set, the tactile richness of materials separates RK from every conventional furniture platform.",
                author: "Marcus Chen",
                title: "Residential Collector, Singapore"
              }
            ].map((t, idx) => (
              <div
                key={idx}
                className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFE8DD] shadow-sm flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-8 h-8 text-[#C8A97E]/40 mb-4" />
                  <p className="text-xs sm:text-sm text-[#706357] leading-relaxed italic mb-6">
                    "{t.quote}"
                  </p>
                </div>
                <div className="pt-4 border-t border-[#F4EFE6]">
                  <p className="font-serif font-semibold text-sm text-[#2B1D15]">{t.author}</p>
                  <p className="text-[11px] text-[#8C7E72] mt-0.5">{t.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
