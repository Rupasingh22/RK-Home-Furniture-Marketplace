import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  Building2,
  Video,
  ChevronDown,
  CheckCircle2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useToast } from '../context/ToastContext';

export const ContactPage: React.FC = () => {
  const { showToast } = useToast();

  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Bespoke Furniture Customization',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Valid email is required';
    if (!formData.message.trim()) errs.message = 'Please provide enquiry details';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitted(true);
    showToast('Your message has been received by our Private Concierge Desk.', 'success');
    setFormData({ name: '', email: '', phone: '', subject: 'Bespoke Furniture Customization', message: '' });
  };

  const faqs = [
    {
      q: 'How does your White-Glove delivery and installation process operate?',
      a: 'For all orders over $500, our dedicated logistics division dispatches a two-person specialist team in a climate-controlled vehicle. They bring pieces into your specified room, assemble all joinery, verify structural leveling, and clear all packaging for recycling.'
    },
    {
      q: 'Can I request bespoke fabric swatches or wood finishes before ordering?',
      a: 'Certainly. Our Private Concierge can dispatch an artisanal Swatch Box containing physical samples of our Italian aniline leathers, Belgian bouclé linens, and solid American walnut/oak finishes to your residence within 48 hours.'
    },
    {
      q: 'Do you offer trade privileges for interior architects and design firms?',
      a: 'Yes. Through our Architectural Trade Portal, accredited interior designers, architects, and hospitality procurement directors receive tiered trade pricing, dedicated project managers, and custom 3D CAD/BIM specifications.'
    },
    {
      q: 'What is covered under the 10-Year Craftsmanship Guarantee?',
      a: 'The guarantee covers all internal solid hardwood joinery, structural frame integrity, mechanism tolerances, and architectural welds against manufacturing defects under normal residential conditions.'
    },
    {
      q: 'Can custom dimensions be commissioned for dining tables and sectionals?',
      a: 'Many of our partner ateliers offer millimeter-accurate dimension adjustments. Contact our Furniture Assistance desk with your architectural floor plans for bespoke quotes.'
    },
    {
      q: 'What is the standard delivery timeline for bespoke residential pieces?',
      a: 'In-stock pieces are dispatched within 48 to 72 hours. Custom upholstery commissions or tailored solid wood pieces typically require 3 to 6 weeks for master atelier crafting.'
    }
  ];

  return (
    <div className="w-full bg-[#FAF8F5]">
      {/* Breadcrumbs */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-6">
        <Breadcrumbs items={[{ label: 'Concierge & Flagship Enquiries' }]} />
      </div>

      {/* ========================================================
          SECTION 1: CONTACT HERO
          ======================================================== */}
      <section className="py-16 sm:py-20 text-center max-w-4xl mx-auto px-4">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
          Private Client Services
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#2B1D15] mt-2 mb-4">
          Connect with the RK Concierge
        </h1>
        <p className="text-xs sm:text-base text-[#706357] font-light leading-relaxed">
          Whether you are commissioning a bespoke dining ensemble, requesting fabric swatches, or inquiring about trade partnerships, our master advisors are at your service.
        </p>
      </section>

      {/* ========================================================
          SECTION 2 & 3: CONTACT INFORMATION & INTERACTIVE FORM
          ======================================================== */}
      <section className="pb-20 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Section 2: Contact Information (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#2B1D15] text-white p-8 sm:p-10 rounded-3xl shadow-2xl border border-[#C8A97E]/30 space-y-6">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C8A97E] font-semibold">
                Flagship Galleria
              </span>
              <h3 className="font-serif text-2xl font-medium">
                RK Luxury Design Galleria
              </h3>
              <p className="text-xs text-[#EFE8DD]/70 leading-relaxed font-light">
                Visit our premier residential gallery for tactile material exploration and private acoustic lighting demonstrations.
              </p>

              <div className="space-y-4 pt-4 border-t border-white/10 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C8A97E] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-medium">Flagship Address:</strong>
                    <span className="text-[#EFE8DD]/80">Pune, Maharashtra , India</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#C8A97E] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-medium">Private Concierge Line:</strong>
                    <span className="text-[#EFE8DD]/80">+91 915383 2633</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#C8A97E] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-medium">VIP Correspondence:</strong>
                    <span className="text-[#EFE8DD]/80">rkvertex22@gmail.com</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#C8A97E] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white font-medium">Hours of Reception:</strong>
                    <span className="text-[#EFE8DD]/80">Monday – Sunday: 10:00 AM – 8:00 PM EST</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Support Guarantee badge */}
            <div className="p-6 bg-white rounded-2xl border border-[#EFE8DD] flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#FAF6EE] flex items-center justify-center text-[#C8A97E]">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-semibold text-[#2B1D15]">
                  Prompt Concierge Guarantee
                </h4>
                <p className="text-xs text-[#8C7E72] mt-0.5">
                  All digital enquiries are acknowledged by a dedicated personal advisor within 2 business hours.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Premium Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-3xl border border-[#EFE8DD] shadow-sm">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C8A97E] font-semibold">
              Direct Correspondence
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#2B1D15] mt-1 mb-6">
              Send a Bespoke Enquiry
            </h3>

            {isSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-2xl font-medium text-[#2B1D15]">
                  Message Successfully Transmitted
                </h4>
                <p className="text-xs sm:text-sm text-[#706357] max-w-md mx-auto leading-relaxed">
                  Thank you for contacting RK Home &amp; Furniture. Your personal interior concierge will review your project details and follow up shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 bg-[#38281E] text-white text-xs uppercase tracking-wider font-semibold rounded-xl"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#706357] uppercase tracking-wider mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rupa Singh"
                      className={`w-full px-4 py-2.5 text-xs bg-[#FAF8F5] border rounded-xl focus:outline-none ${
                        errors.name ? 'border-red-500' : 'border-[#EFE8DD] focus:border-[#C8A97E]'
                      }`}
                    />
                    {errors.name && <p className="text-[10px] text-red-500 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#706357] uppercase tracking-wider mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. rkvertex22@gmail.com"
                      className={`w-full px-4 py-2.5 text-xs bg-[#FAF8F5] border rounded-xl focus:outline-none ${
                        errors.email ? 'border-red-500' : 'border-[#EFE8DD] focus:border-[#C8A97E]'
                      }`}
                    />
                    {errors.email && <p className="text-[10px] text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#706357] uppercase tracking-wider mb-1">
                      Telephone / Mobile
                    </label>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 915383 2633"
                      className="w-full px-4 py-2.5 text-xs bg-[#FAF8F5] border border-[#EFE8DD] rounded-xl focus:outline-none focus:border-[#C8A97E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#706357] uppercase tracking-wider mb-1">
                      Enquiry Nature
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 text-xs bg-[#FAF8F5] border border-[#EFE8DD] rounded-xl focus:outline-none focus:border-[#C8A97E]"
                    >
                      <option value="Bespoke Furniture Customization">Bespoke Furniture Customization</option>
                      <option value="Architectural Trade & Design Services">Architectural Trade &amp; Design Services</option>
                      <option value="Fabric Swatch Box Request">Fabric Swatch Box Request</option>
                      <option value="Order Tracking & Logistics">Order Tracking &amp; Logistics</option>
                      <option value="Commercial & Hotel Procurement">Commercial &amp; Hotel Procurement</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#706357] uppercase tracking-wider mb-1">
                    Your Message / Project Specification *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your residence dimensions, preferred timber, fabric colorways, or project timeline..."
                    className={`w-full px-4 py-3 text-xs bg-[#FAF8F5] border rounded-xl focus:outline-none ${
                      errors.message ? 'border-red-500' : 'border-[#EFE8DD] focus:border-[#C8A97E]'
                    }`}
                  />
                  {errors.message && <p className="text-[10px] text-red-500 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#38281E] hover:bg-[#C8A97E] active:scale-[0.99] text-white text-xs font-bold tracking-widest uppercase rounded-xl transition-all shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit to Concierge Desk</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTIONS 4, 5, 6: SPECIALIZED ASSISTANCE PORTALS
          ======================================================== */}
      <section className="py-16 bg-[#FAF6EE] border-y border-[#EFE8DD]">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              Specialized Divisions
            </span>
            <h2 className="font-serif text-3xl font-medium text-[#2B1D15] mt-1">
              Dedicated Support Hubs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Section 4: Customer Support Hub */}
            <div className="bg-white p-8 rounded-3xl border border-[#EFE8DD] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#C8A97E]/30 flex items-center justify-center text-[#C8A97E]">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-xl font-medium text-[#2B1D15]">Customer Support &amp; Care</h4>
              <p className="text-xs text-[#706357] leading-relaxed">
                Track simulated shipments, request proof-of-delivery receipts, or register 10-year craftsmanship warranty certificates.
              </p>
              <div className="pt-2 text-xs font-semibold text-[#38281E]">
                support@rkhomefurniture.com
              </div>
            </div>

            {/* Section 5: Furniture Assistance */}
            <div className="bg-white p-8 rounded-3xl border border-[#EFE8DD] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#C8A97E]/30 flex items-center justify-center text-[#C8A97E]">
                <Building2 className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-xl font-medium text-[#2B1D15]">Furniture Assistance</h4>
              <p className="text-xs text-[#706357] leading-relaxed">
                Connect with our cabinetmakers for customized dining table widths, sectional modular adaptations, or leather upholstery grades.
              </p>
              <div className="pt-2 text-xs font-semibold text-[#38281E]">
                furniture-desk@rkhomefurniture.com
              </div>
            </div>

            {/* Section 6: Product Enquiry & Trade */}
            <div className="bg-white p-8 rounded-3xl border border-[#EFE8DD] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#C8A97E]/30 flex items-center justify-center text-[#C8A97E]">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-xl font-medium text-[#2B1D15]">Product Enquiry &amp; Trade</h4>
              <p className="text-xs text-[#706357] leading-relaxed">
                Access BIM files, finish samples, and volume schedule pricing for licensed interior architects and residential developers.
              </p>
              <div className="pt-2 text-xs font-semibold text-[#38281E]">
                trade@rkhomefurniture.com
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 7: FREQUENTLY ASKED QUESTIONS
          ======================================================== */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
            Clear Clarity
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2B1D15] mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-[#EFE8DD] overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between text-xs sm:text-sm font-semibold text-[#2B1D15] hover:text-[#C8A97E] transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#C8A97E] transition-transform ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-5 text-xs text-[#706357] leading-relaxed border-t border-[#F4EFE6] pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          SECTIONS 8 & 9: BUSINESS ENQUIRY & SHOPPING ASSISTANCE
          ======================================================== */}
      <section className="py-16 bg-[#F4EFE6] border-y border-[#E8DEC8]">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Section 8: Business Enquiry */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#EFE8DD] flex flex-col justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#C8A97E] font-semibold">
                  Commercial Procurement
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#2B1D15] mt-1 mb-3">
                  Architectural &amp; Commercial Partnerships
                </h3>
                <p className="text-xs sm:text-sm text-[#706357] leading-relaxed">
                  We supply luxury residential towers, executive penthouses, boutique hospitality suites, and corporate headquarters with certified contract-grade furnishings.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#F4EFE6]">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#38281E] hover:text-[#C8A97E]"
                >
                  <span>Inquire for Commercial Scope</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Section 9: Virtual Video Consultation */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#EFE8DD] flex flex-col justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#C8A97E] font-semibold">
                  Bespoke Virtual Styling
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#2B1D15] mt-1 mb-3">
                  Live Virtual Video Consultation
                </h3>
                <p className="text-xs sm:text-sm text-[#706357] leading-relaxed">
                  Book a one-on-one virtual walkthrough with an interior stylist broadcast directly from our flagship gallery floor. View fabrics, scale, and lighting in high definition.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#F4EFE6]">
                <button
                  onClick={() => showToast('Virtual Styling Consultation calendar reserved. Our desk will contact you with video links.', 'success')}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C8A97E] hover:text-[#38281E]"
                >
                  <Video className="w-4 h-4" />
                  <span>Reserve 45-Min Private Session</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 10: FINAL CTA & SHOWROOM LOCATOR CARD
          ======================================================== */}
      <section className="py-20 bg-[#1A130E] text-white">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] font-semibold">
              Visit Our Galleria
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-white leading-tight">
              Experience the Craftsmanship Firsthand
            </h2>
            <p className="text-xs sm:text-base text-[#EFE8DD]/80 leading-relaxed font-light">
              We welcome clients and interior designers to private viewings of our furniture collections, crystal lighting installations, and textile libraries.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <Link
                to="/category/furniture"
                className="px-8 py-3.5 bg-[#C8A97E] hover:bg-[#B38F5A] active:scale-95 text-[#1A130E] text-xs font-bold tracking-widest uppercase rounded-xl transition-all shadow-md"
              >
                Browse Master Catalogue
              </Link>
              <a
                href="mailto:concierge@rkhomefurniture.com"
                className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-semibold tracking-widest uppercase rounded-xl transition-all"
              >
                Direct Email: concierge@rkhomefurniture.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
