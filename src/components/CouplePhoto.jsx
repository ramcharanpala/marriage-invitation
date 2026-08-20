import React from 'react';
import defaultCoupleImg from '../assets/photos/couple.jpg';

/**
 * CouplePhoto Component
 * Displays the Bride & Groom portrait inside an ornate Indian gold and floral arch frame.
 * Easily customizable with a custom image URL prop.
 */
export default function CouplePhoto({
  imageSrc = defaultCoupleImg,
  altText = "Bride & Groom",
  className = ""
}) {
  return (
    <div className={`relative inline-block my-4 ${className}`}>
      {/* Outer Decorative Glow & Aura */}
      <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-[#BF953F] via-[#FBF5B7] to-[#AA771C] opacity-40 blur-lg animate-pulse-glow" />

      {/* Frame Container */}
      <div className="relative p-2 sm:p-3 rounded-[45px] sm:rounded-[55px] bg-gradient-to-b from-[#D4AF37] via-[#FFF8DC] to-[#B8860B] gold-shadow">
        
        {/* Inner Gold Border Trim */}
        <div className="relative p-1 rounded-[40px] sm:rounded-[50px] bg-[#FAF6F0] border-2 border-[#D4AF37]/50">
          
          {/* Main Photo Mask */}
          <div className="relative overflow-hidden w-44 h-56 sm:w-56 sm:h-72 md:w-64 md:h-80 rounded-[36px] sm:rounded-[46px] shadow-inner bg-[#FDFBF7]">
            <img
              src={imageSrc}
              alt={altText}
              className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out"
              loading="eager"
            />

            {/* Soft Warm Overlay Shimmer */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#3B2A1A]/40 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Traditional Arch Motif Top Ornament */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FAF6F0] px-3 py-1 rounded-full border border-[#D4AF37] shadow-sm flex items-center gap-1">
            <span className="text-amber-600 text-xs sm:text-sm font-serif">✨ 🪷 ✨</span>
          </div>

          {/* Bottom Paisley / Floral Accent Badge */}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#800020] text-[#FBF5B7] px-4 py-0.5 rounded-full text-xs font-cinzel tracking-widest border border-[#D4AF37] shadow-md">
            FOREVER & ALWAYS
          </div>
        </div>
      </div>
    </div>
  );
}
