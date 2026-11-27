import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#FAF8F5] px-4 py-20 text-center">
      <div className="max-w-md mx-auto space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#38281E] text-[#C8A97E] flex items-center justify-center mx-auto shadow-md">
          <Compass className="w-8 h-8" />
        </div>
        <span className="text-xs uppercase tracking-widest text-[#C8A97E] font-semibold">
          Piece or Gallery Unlocated
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#2B1D15]">
          Architectural Portal 404
        </h1>
        <p className="text-xs sm:text-sm text-[#706357] leading-relaxed font-light">
          The curated portfolio or collection you are seeking may have been re-cataloged or reserved by private acquisition.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#38281E] hover:bg-[#C8A97E] text-white text-xs font-semibold tracking-wider uppercase rounded-xl transition-colors shadow-sm"
          >
            <span>Return to Boutique Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
