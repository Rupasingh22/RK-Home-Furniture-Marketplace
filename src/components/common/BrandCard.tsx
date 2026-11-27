import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import type { BrandInfo } from '../../types';

interface BrandCardProps {
  brand: BrandInfo;
  index?: number;
}

export const BrandCard: React.FC<BrandCardProps> = ({ brand, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
      className="group relative bg-white rounded-xl overflow-hidden border border-[#EFE8DD] p-5 shadow-sm hover:shadow-luxury hover:border-[#C8A97E]/50 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="w-12 h-12 rounded-lg bg-[#FAF8F5] border border-[#EFE8DD] flex items-center justify-center font-serif font-bold text-sm text-[#38281E] group-hover:bg-[#38281E] group-hover:text-[#C8A97E] transition-colors duration-300">
            {brand.logoText.slice(0, 3)}
          </div>
          <div className="flex items-center gap-1 text-[#C8A97E] text-xs font-semibold">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{brand.rating}</span>
          </div>
        </div>

        {/* Brand Info */}
        <h4 className="font-serif text-lg font-medium text-[#2B1D15] group-hover:text-[#C8A97E] transition-colors line-clamp-1">
          {brand.name}
        </h4>
        <p className="text-[11px] uppercase tracking-wider text-[#8C7E72] mt-0.5 mb-2">
          {brand.origin} &bull; Est. {brand.founded}
        </p>
        <p className="text-xs text-[#706357] line-clamp-2 leading-relaxed">
          {brand.tagline}
        </p>
      </div>

      {/* Bottom Link */}
      <div className="pt-4 mt-4 border-t border-[#F4EFE6] flex items-center justify-between text-xs font-semibold text-[#38281E]">
        <span className="text-[#8C7E72] font-normal">{brand.productCount} Curated Pieces</span>
        <Link
          to={`/brand/${brand.id}`}
          className="flex items-center gap-1 text-[#C8A97E] group-hover:translate-x-1 transition-transform"
        >
          <span>Explore</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.div>
  );
};
