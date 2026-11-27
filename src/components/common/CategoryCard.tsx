import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { CategoryInfo } from '../../types';

interface CategoryCardProps {
  category: CategoryInfo;
  index?: number;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-2xl bg-[#38281E] shadow-luxury transition-all duration-500 hover:shadow-2xl"
    >
      <Link to={`/category/${category.id}`} className="block relative aspect-[4/5] sm:aspect-[3/4] w-full overflow-hidden">
        {/* Background Image */}
        <img
          src={category.heroImage}
          alt={category.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          loading="lazy"
        />

        {/* Gradient Overlay for Editorial Elegance */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A130E] via-[#1A130E]/40 to-transparent opacity-85 group-hover:opacity-75 transition-opacity duration-300" />

        {/* Content Inside Card */}
        <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
          {/* Top Badge */}
          <div className="flex justify-between items-start">
            <span className="text-[11px] font-semibold tracking-widest uppercase text-[#C8A97E] bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-[#C8A97E]/30">
              {category.productCount}+ Pieces
            </span>
            <div className="w-9 h-9 rounded-full bg-[#FAF8F5]/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#C8A97E] group-hover:text-black transition-all duration-300 transform group-hover:rotate-45">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>

          {/* Bottom Details */}
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#FAF8F5] mb-2 leading-tight">
              {category.name}
            </h3>
            <p className="text-xs sm:text-sm text-[#FAF8F5]/80 line-clamp-2 mb-3 leading-relaxed">
              {category.tagline}
            </p>

            {/* Subcategories preview pills */}
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/15">
              {category.subcategories.slice(0, 3).map((sub, i) => (
                <span
                  key={i}
                  className="text-[10px] tracking-wider text-white/90 bg-white/10 px-2 py-0.5 rounded backdrop-blur-sm"
                >
                  {sub}
                </span>
              ))}
              {category.subcategories.length > 3 && (
                <span className="text-[10px] text-[#C8A97E] self-center">
                  +{category.subcategories.length - 3} more
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
