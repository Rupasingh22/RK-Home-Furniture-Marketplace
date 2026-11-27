import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Award,
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  CheckCircle2,
  ArrowRight,
  Eye,
  Feather,
  Layers
} from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { AnimatedSection } from '../components/common/AnimatedSection';

export const AboutPage: React.FC = () => {
  return (
    <div className="w-full bg-[#FAF8F5]">
      {/* Breadcrumbs */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-6">
        <Breadcrumbs items={[{ label: 'Our Story & Brand Heritage' }]} />
      </div>

      {/* ========================================================
          SECTION 1: ABOUT RK HOME & HERO INTRODUCTION
          ======================================================== */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
                An International Heritage
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#2B1D15] mt-2 mb-6 leading-tight">
                About RK Home &amp; Furniture Marketplace
              </h1>
              <p className="text-sm sm:text-lg text-[#706357] font-light leading-relaxed mb-6">
                RK Home &amp; Furniture Marketplace is an international luxury home and interior lifestyle destination founded on the conviction that personal environments shape our inner tranquility, intellectual clarity, and shared human memories.
              </p>
              <p className="text-xs sm:text-sm text-[#706357] leading-relaxed mb-8">
                Uniting 120 historic ateliers, master craftsmen, and design houses across Italy, Scandinavia, Japan, India, and North America, our marketplace curates 6,000 heirloom-grade pieces spanning furniture, gourmet kitchen appliances, artisanal decor, sculptural lighting, organic bedding, and museum wall art.
              </p>

              <div className="flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-wider">
                <Link
                  to="/category/furniture"
                  className="px-6 py-3.5 bg-[#38281E] hover:bg-[#C8A97E] text-white rounded-xl transition-all shadow-md flex items-center gap-2"
                >
                  <span>Explore Master Catalogue</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="px-6 py-3.5 bg-[#FAF6EE] hover:bg-[#EFE8DD] text-[#38281E] border border-[#E8DEC8] rounded-xl transition-colors"
                >
                  Schedule Private Consultation
                </Link>
              </div>
            </div>

            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1400&q=85"
                alt="Luxury Architectural Residence"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white text-xs sm:text-sm italic font-serif">
                "Simplicity is the keynote of all true elegance."
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 2: OUR STORY
          ======================================================== */}
      <AnimatedSection className="py-16 sm:py-24 bg-[#FAF6EE] border-y border-[#EFE8DD]">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80"
                alt="Artisan woodcarving joinery"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-5">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
                Genesis &amp; Heritage
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2B1D15]">
                Our Story: Rescuing Authenticity in Modern Living
              </h2>
              <p className="text-xs sm:text-sm text-[#706357] leading-relaxed">
                The genesis of RK Home &amp; Furniture began with a realization: the contemporary e-commerce landscape had become overwhelmed with ephemeral, flat-packed furniture devoid of soul, weight, and longevity.
              </p>
              <p className="text-xs sm:text-sm text-[#706357] leading-relaxed">
                Our founders traversed traditional woodworking communities in Rajasthan, glassblower islands in Venice, and textile mills along the Nile to assemble an unprecedented coalition of master ateliers. Each partner agreed to preserve verified handcraft traditions while adopting modern ergonomic precision.
              </p>
              <p className="text-xs sm:text-sm text-[#706357] leading-relaxed">
                Today, RK stands as a global beacon for collectors, architects, and discerning homeowners seeking furnishings that age into treasured heirlooms.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* ========================================================
          SECTION 3 & 4: OUR MISSION & OUR VISION
          ======================================================== */}
      <AnimatedSection className="py-16 sm:py-24 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#EFE8DD] shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#C8A97E]/30 flex items-center justify-center text-[#C8A97E] mb-6">
                <Compass className="w-6 h-6" />
              </div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#C8A97E] font-semibold">
                Section 3: Guided Purpose
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#2B1D15] mt-1 mb-4">
                Our Mission
              </h3>
              <p className="text-xs sm:text-sm text-[#706357] leading-relaxed">
                To elevate domestic spaces worldwide through uncompromising craftsmanship, verified organic materials, and transparent provenance. We empower discerning clients to curate serene, enduring residences that reflect their highest aspirations.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#F4EFE6] text-xs text-[#2B1D15] font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#C8A97E]" />
              <span>Ethical sourcing &bull; Uncompromising durability &bull; Transparent pricing</span>
            </div>
          </div>

          {/* Vision Card */}
          <div className="bg-[#2B1D15] p-8 sm:p-12 rounded-3xl border border-[#C8A97E]/30 shadow-2xl text-white flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-[#C8A97E] mb-6">
                <Eye className="w-6 h-6" />
              </div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#C8A97E] font-semibold">
                Section 4: Future Horizon
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white mt-1 mb-4">
                Our Vision
              </h3>
              <p className="text-xs sm:text-sm text-[#EFE8DD]/80 leading-relaxed">
                To establish the quintessential international benchmark for architectural interior commerce—where the world’s 120 most celebrated design houses collaborate seamlessly, offering bespoke luxury with digital convenience and white-glove concierge precision.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-white/15 text-xs text-[#EFE8DD]/90 font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C8A97E]" />
              <span>Pioneering circular furniture longevity and biophilic interior harmony</span>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* ========================================================
          SECTION 5: PASSION FOR BEAUTIFUL LIVING
          ======================================================== */}
      <AnimatedSection className="py-16 sm:py-24 bg-[#1A130E] text-[#FAF8F5]">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              The Art of Habitation
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-white mt-2 mb-4">
              A Passion for Beautiful Living
            </h2>
            <p className="text-xs sm:text-sm text-[#EFE8DD]/70 leading-relaxed">
              We view the home not as a mere repository of possessions, but as an architectural sanctuary where daily rituals become moments of quiet celebration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Tactile Sensory Warmth',
                desc: 'Every surface invites touch—from hand-planed American walnut to stone-washed Belgian linen and brushed antique brass that gathers a rich personal patina with time.'
              },
              {
                title: 'Acoustic & Visual Stillness',
                desc: 'Our designs incorporate acoustic dampening materials and warm-spectrum dimmable illumination to bring a profound sense of calm to bustling metropolitan lives.'
              },
              {
                title: 'Architectural Balance',
                desc: 'Every proportion is tuned to classical golden ratios, ensuring that whether in a minimalist high-rise or a historic townhouse, each silhouette commands respect without clutter.'
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#2B1D15] p-8 rounded-2xl border border-white/10 space-y-3">
                <span className="text-[#C8A97E] font-serif text-2xl font-bold">0{idx + 1}</span>
                <h4 className="font-serif text-xl font-medium text-white">{item.title}</h4>
                <p className="text-xs text-[#EFE8DD]/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ========================================================
          SECTION 6: DESIGN AND STYLE PHILOSOPHY
          ======================================================== */}
      <AnimatedSection className="py-16 sm:py-24 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              Aesthetic Principles
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2B1D15]">
              Design &amp; Style Philosophy
            </h2>
            <p className="text-xs sm:text-sm text-[#706357] leading-relaxed">
              Our aesthetic doctrine is rooted in <strong>Quiet Luxury</strong>—the art of allowing natural materials and immaculate proportion to speak louder than superficial ornamentation.
            </p>
            <ul className="space-y-3 text-xs sm:text-sm text-[#2B1D15]">
              <li className="flex items-start gap-2.5">
                <Feather className="w-4 h-4 text-[#C8A97E] flex-shrink-0 mt-0.5" />
                <span><strong>Organic Modernism:</strong> Honoring the innate grain, vein, and texture of raw earth and forest materials.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Layers className="w-4 h-4 text-[#C8A97E] flex-shrink-0 mt-0.5" />
                <span><strong>Layered Textural Neutrality:</strong> Champagne beiges, warm ivories, and walnut browns creating soothing harmony.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Award className="w-4 h-4 text-[#C8A97E] flex-shrink-0 mt-0.5" />
                <span><strong>Form Follows Emotion:</strong> Ensuring aesthetic beauty enhances psychological comfort and physical relaxation.</span>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1540518614846-7ede433c4ef4?auto=format&fit=crop&w=600&q=80"
              alt="Design philosophy dining room"
              className="rounded-2xl object-cover aspect-square shadow-md"
            />
            <img
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80"
              alt="Design philosophy bedroom"
              className="rounded-2xl object-cover aspect-square shadow-md mt-6"
            />
          </div>
        </div>
      </AnimatedSection>

      {/* ========================================================
          SECTION 7: PRODUCT SELECTION STANDARDS
          ======================================================== */}
      <AnimatedSection className="py-16 sm:py-24 bg-[#FAF6EE] border-y border-[#EFE8DD]">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              The 40-Point Benchmark
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2B1D15] mt-1 mb-3">
              Meticulous Product Selection
            </h2>
            <p className="text-xs sm:text-sm text-[#706357] leading-relaxed">
              Out of thousands of manufacturers globally, only brands that meet our rigorous standards are admitted to the RK Marketplace.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Timber Provenance', desc: '100% verified sustainable FSC certified hardwoods; zero toxic chemical adhesives.' },
              { title: 'Sartorial Joinery', desc: 'Traditional mortise, tenon, and dovetail joints tested for a minimum 25-year structural integrity.' },
              { title: 'Textile Certification', desc: 'OEKO-TEX Class 1 certification ensuring pure organic long-staple cotton and non-toxic natural dyes.' },
              { title: 'Electrical Safety', desc: 'Museum-standard zero-flicker drivers and European CE / UL certified components.' }
            ].map((box, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-[#EFE8DD] shadow-sm space-y-2">
                <ShieldCheck className="w-6 h-6 text-[#C8A97E]" />
                <h4 className="font-serif text-lg font-semibold text-[#2B1D15]">{box.title}</h4>
                <p className="text-xs text-[#706357] leading-relaxed">{box.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ========================================================
          SECTION 8: COMFORT AND FUNCTIONALITY
          ======================================================== */}
      <AnimatedSection className="py-16 sm:py-24 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&w=1200&q=80"
              alt="Ergonomic leather sofa comfort"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-5">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              Ergonomic Engineering
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2B1D15]">
              Comfort &amp; Functionality: Invisible Science
            </h2>
            <p className="text-xs sm:text-sm text-[#706357] leading-relaxed">
              We reject the false dichotomy between artistic beauty and physical comfort. Every armchair, bed frame, and kitchen appliance is engineered around the human anatomy.
            </p>
            <p className="text-xs sm:text-sm text-[#706357] leading-relaxed">
              From multi-density memory foams that relieve spinal pressure to induction surfaces with micro-temperature control, our functional innovations remain disguised behind sculptural silhouettes.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* ========================================================
          SECTION 9: WHY CHOOSE RK HOME
          ======================================================== */}
      <AnimatedSection className="py-16 sm:py-24 bg-[#FAF6EE] border-y border-[#EFE8DD]">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              The RK Advantage
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2B1D15] mt-1 mb-3">
              Why Discerning Clients Choose RK Home
            </h2>
            <p className="text-xs sm:text-sm text-[#706357] leading-relaxed">
              A comprehensive bespoke ecosystem designed for seamless luxury acquisition.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-[#EFE8DD] shadow-sm">
              <Award className="w-8 h-8 text-[#C8A97E] mb-4" />
              <h4 className="font-serif text-xl font-medium text-[#2B1D15] mb-2">120 Curated Master Brands</h4>
              <p className="text-xs text-[#706357] leading-relaxed">
                Direct access to world-renowned design houses and verified ateliers in one unified bespoke checkout.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-[#EFE8DD] shadow-sm">
              <HeartHandshake className="w-8 h-8 text-[#C8A97E] mb-4" />
              <h4 className="font-serif text-xl font-medium text-[#2B1D15] mb-2">White-Glove Delivery</h4>
              <p className="text-xs text-[#706357] leading-relaxed">
                Complimentary room-of-choice placement, professional assembly, and debris removal on orders over $500.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-[#EFE8DD] shadow-sm">
              <ShieldCheck className="w-8 h-8 text-[#C8A97E] mb-4" />
              <h4 className="font-serif text-xl font-medium text-[#2B1D15] mb-2">10-Year Craft Guarantee</h4>
              <p className="text-xs text-[#706357] leading-relaxed">
                Comprehensive structural and material warranties backed by our dedicated private concierge team.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* ========================================================
          SECTION 10: FINAL CTA
          ======================================================== */}
      <section className="py-20 sm:py-28 bg-[#1A130E] text-white">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              Commence Your Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-tight">
              Bring Timeless Elegance into Your Residence
            </h2>
            <p className="text-xs sm:text-base text-[#EFE8DD]/80 leading-relaxed font-light">
              Explore 6,000 master-crafted pieces across our six marketplace portals or connect with our private interior design concierge for custom architectural styling.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <Link
                to="/category/furniture"
                className="px-8 py-4 bg-[#C8A97E] hover:bg-[#B38F5A] active:scale-95 text-[#1A130E] text-xs font-bold tracking-widest uppercase rounded-xl transition-all shadow-luxury-gold"
              >
                Explore Master Catalogue
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-semibold tracking-widest uppercase rounded-xl transition-all"
              >
                Schedule Private Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
