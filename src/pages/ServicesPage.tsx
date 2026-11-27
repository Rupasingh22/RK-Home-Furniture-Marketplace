import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sofa,
  UtensilsCrossed,
  Sparkles,
  Lamp,
  Moon,
  Frame,
  Layers,
  Clock,
  Compass,
  Headphones,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { AnimatedSection } from '../components/common/AnimatedSection';

export const ServicesPage: React.FC = () => {
  const services = [
    {
      id: '01',
      title: 'Premium Furniture Shopping',
      subtitle: 'Bespoke Finishes & Modular Configurations',
      icon: Sofa,
      desc: 'Experience tailored luxury with custom wood finishes, hundreds of Italian aniline leather and Belgian bouclé swatches, and modular living systems tailored to your exact floor plan.',
      features: ['Complimentary Swatch Box delivery', '3D Room Space Planning assistance', 'Bespoke hardwood dimension adjustments'],
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
      link: '/category/furniture'
    },
    {
      id: '02',
      title: 'Kitchen Appliances Collection',
      subtitle: 'Culinary Precision & Smart Integration',
      icon: UtensilsCrossed,
      desc: 'Equip gourmet culinary kitchens with whisper-quiet German induction systems, dual-convection steam ovens, and commercial-grade espresso machinery from 20 legendary culinary makers.',
      features: ['Kitchen electrical load consultations', 'Whisper-quiet acoustic ratings (<45dB)', 'Extended 5-year core component coverage'],
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
      link: '/category/kitchen-appliances'
    },
    {
      id: '03',
      title: 'Home Decor Shopping',
      subtitle: 'Artisanal Objects & Tabletop Styling',
      icon: Sparkles,
      desc: 'Curate your tabletop, bookshelf, and console surfaces with hand-blown Murano crystal vessels, solid Carrara marble bookends, and hand-patinated bronze sculptures.',
      features: ['Styling package curations', 'Handcrafted ceramic stoneware', 'White-glove unboxing and placement'],
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
      link: '/category/home-decor'
    },
    {
      id: '04',
      title: 'Designer Lighting Collection',
      subtitle: 'Architectural Illumination & Smart Dimming',
      icon: Lamp,
      desc: 'Sculpt atmosphere with museum-grade CRI 98+ chandeliers, brass pendants, and minimalist floor luminaires compatible with universal Triac and 0-10V dimming ecosystems.',
      features: ['Lumens & lux calculation support', 'Custom drop-rod height fabrication', 'Warm dimming 2200K - 3000K'],
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
      link: '/category/lighting'
    },
    {
      id: '05',
      title: 'Premium Bedding & Sleep Sanctuary',
      subtitle: 'Heirloom Egyptian Cotton & Silk',
      icon: Moon,
      desc: 'Surrender to restorative rest with 1000-thread-count Giza Egyptian cotton sheets, Mulberry silk pillowcases, and ethically certified European white goose down duvets.',
      features: ['Hypoallergenic down fills', 'Custom Super King and Queen tailoring', 'OEKO-TEX Standard 100 certification'],
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
      link: '/category/bedding'
    },
    {
      id: '06',
      title: 'Wall Art & Curated Artwork',
      subtitle: 'Museum Archival Canvases & Custom Framing',
      icon: Frame,
      desc: 'Adorn vertical surfaces with limited-edition textured oils, architectural giclée prints, and hand-hammered bronze reliefs mounted in custom solid walnut float frames.',
      features: ['Archival pigment inks rated 100+ years', 'Flush museum French cleat mounting', 'Curator art placement consultations'],
      image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
      link: '/category/wall-art'
    },
    {
      id: '07',
      title: 'Curated Brand Collections',
      subtitle: '120 International Master Ateliers',
      icon: Layers,
      desc: 'Seamless direct access to 120 of the world’s most prestigious heritage and boutique brands with verified origin certificates and authentic maker warranties.',
      features: ['Direct factory relationships', 'Limited production reservation', 'Unified cross-brand concierge cart'],
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
      link: '/category/furniture'
    },
    {
      id: '08',
      title: 'New Arrivals & Exclusive Offers',
      subtitle: 'Private Gazette VIP Lookbooks',
      icon: Clock,
      desc: 'Gain advance access to seasonal catalog drops, runway interior previews, and member-exclusive 10% privilege vouchers for residential commissions.',
      features: ['Early bird boutique reservations', 'Exclusive bundle allowances', 'Seasonal interior design lookbooks'],
      image: 'https://images.unsplash.com/photo-1540518614846-7ede433c4ef4?auto=format&fit=crop&w=800&q=80',
      link: '/category/furniture'
    },
    {
      id: '09',
      title: 'Easy Product Discovery',
      subtitle: 'Intelligent Search & Dimensional Specs',
      icon: Compass,
      desc: 'Navigate 6,000 pieces with instant live search suggestions, multi-tier filtering by material, color, and price range, and comprehensive architectural dimension schematics.',
      features: ['Instant live search indexing', 'Detailed dimensional diagrams', 'Material and care instructions'],
      image: 'https://images.unsplash.com/photo-1580481077195-c3a9927b74b7?auto=format&fit=crop&w=800&q=80',
      link: '/category/furniture'
    },
    {
      id: '10',
      title: 'White-Glove Concierge & Support',
      subtitle: 'End-to-End Residential Management',
      icon: Headphones,
      desc: 'Dedicated private client managers oversee scheduling, room-of-choice placement, assembly by vetted master technicians, and packaging recycling.',
      features: ['Direct phone & video concierge', 'Zero-stress white glove delivery', '10-year craftsmanship support'],
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      link: '/contact'
    }
  ];

  return (
    <div className="w-full bg-[#FAF8F5]">
      {/* Breadcrumbs */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-6">
        <Breadcrumbs items={[{ label: 'Bespoke Services & Portals' }]} />
      </div>

      {/* Hero */}
      <section className="py-16 sm:py-20 text-center max-w-4xl mx-auto px-4">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
          Comprehensive White-Glove Solutions
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#2B1D15] mt-2 mb-4">
          Our Ten Signature Marketplace Services
        </h1>
        <p className="text-xs sm:text-base text-[#706357] font-light leading-relaxed">
          From personalized material consultations and architectural lighting plans to white-glove installation, explore how RK Home &amp; Furniture transforms your interior vision into reality.
        </p>
      </section>

      {/* 10 Signature Services Section */}
      <section className="pb-24 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <AnimatedSection
                key={service.id}
                delay={index * 0.05}
                className="group bg-white rounded-3xl overflow-hidden border border-[#EFE8DD] shadow-sm hover:shadow-luxury transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image banner */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F4EFE6]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 w-9 h-9 rounded-xl bg-white/90 backdrop-blur-md flex items-center justify-center text-[#38281E] shadow-md">
                      <Icon className="w-5 h-5 text-[#C8A97E]" />
                    </div>
                    <span className="absolute bottom-4 right-4 text-xs font-serif font-semibold text-white/90 bg-black/40 px-3 py-1 rounded-full backdrop-blur-md border border-white/20">
                      Service {service.id}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 space-y-4">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#C8A97E] font-semibold">
                        {service.subtitle}
                      </span>
                      <h3 className="font-serif text-2xl font-medium text-[#2B1D15] mt-1">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-[#706357] leading-relaxed">
                      {service.desc}
                    </p>

                    {/* Features list */}
                    <div className="pt-2 space-y-2 border-t border-[#F4EFE6]">
                      {service.features.map((feat, fidx) => (
                        <div key={fidx} className="flex items-center gap-2 text-xs text-[#2B1D15]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A97E] flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="p-6 sm:p-8 pt-0">
                  <Link
                    to={service.link}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#38281E] group-hover:text-[#C8A97E] transition-colors"
                  >
                    <span>Experience This Service</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </section>

      {/* Final Consultation Banner */}
      <section className="py-20 bg-[#1A130E] text-white">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 text-center">
          <div className="max-w-2xl mx-auto space-y-5">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              Private Concierge Available
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-white">
              Request a Bespoke Interior Specification
            </h2>
            <p className="text-xs sm:text-sm text-[#EFE8DD]/80 leading-relaxed font-light">
              Connect with our master advisors for trade pricing, fabric sample deliveries, or project timeline scheduling.
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#C8A97E] hover:bg-[#B38F5A] active:scale-95 text-[#1A130E] text-xs font-bold tracking-widest uppercase rounded-xl transition-all shadow-md"
              >
                <span>Contact Private Concierge Desk</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
