import React from 'react';
import CouplePhoto from './CouplePhoto';
import OpenInvitationButton from './OpenInvitationButton';

/**
 * WeddingOpening Component
 * Full-screen luxury Indian wedding hero opening card.
 */
export default function WeddingOpening({
  onOpen,
  brideName = "Mounika",
  groomName = "Veerendra Kumar",
  weddingDate = "30 • AUGUST • 2026",
  blessingText = "With the blessings of our families",
  emotionalLine = "Two hearts, two families, one beautiful beginning."
}) {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-between py-6 px-4 bg-mandala-pattern overflow-hidden">
      
      {/* Decorative Top Indian Wedding Toran Floral Trim Motif */}
      <div className="w-full max-w-lg flex justify-between items-center opacity-80 pt-2 px-6 pointer-events-none">
        <svg className="w-16 h-8 text-[#D4AF37]" viewBox="0 0 100 40" fill="currentColor">
          <path d="M0,0 Q50,40 100,0 L90,0 Q50,30 10,0 Z" />
          <circle cx="50" cy="30" r="4" fill="#800020" />
        </svg>
        <div className="flex items-center gap-2">
          <span className="text-xl sm:text-2xl text-[#800020]">🪷</span>
          <span className="font-cinzel text-xs sm:text-sm text-[#AA771C] tracking-[0.3em] font-semibold">
            ॥ श्री गणेशाय नमः ॥
          </span>
          <span className="text-xl sm:text-2xl text-[#800020]">🪷</span>
        </div>
        <svg className="w-16 h-8 text-[#D4AF37]" viewBox="0 0 100 40" fill="currentColor">
          <path d="M0,0 Q50,40 100,0 L90,0 Q50,30 10,0 Z" />
          <circle cx="50" cy="30" r="4" fill="#800020" />
        </svg>
      </div>

      {/* Main Hero Card Container */}
      <main className="w-full max-w-md sm:max-w-lg md:max-w-xl mx-auto flex flex-col items-center text-center z-20 my-auto py-4">
        
        {/* Glassmorphism Inner Card Frame */}
        <div className="w-full glass-gold-card rounded-[40px] p-6 sm:p-10 shadow-2xl border border-[#D4AF37]/40 relative overflow-hidden flex flex-col items-center">
          
          {/* Subtle Golden Corner Ornaments */}
          <div className="absolute top-3 left-4 text-[#D4AF37] text-lg select-none">⚜</div>
          <div className="absolute top-3 right-4 text-[#D4AF37] text-lg select-none">⚜</div>
          <div className="absolute bottom-3 left-4 text-[#D4AF37] text-lg select-none">⚜</div>
          <div className="absolute bottom-3 right-4 text-[#D4AF37] text-lg select-none">⚜</div>

          {/* 1. Top Small Blessing Text */}
          <p className="font-cormorant italic text-base sm:text-lg text-[#7A5831] tracking-wider mb-2 font-medium">
            "{blessingText}"
          </p>

          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-1" />

          {/* 2. Center Couple Photo Frame */}
          <CouplePhoto altText={`${brideName} & ${groomName}`} />

          {/* 3. Below Photo - Couple Names */}
          <div className="my-3 space-y-1">
            <h1 className="font-cinzel-dec text-2xl sm:text-3xl md:text-4xl text-[#3B2A1A] tracking-wide font-bold drop-shadow-sm">
              {brideName}
            </h1>
            <div className="flex items-center justify-center gap-3 my-1">
              <span className="w-12 h-[1px] bg-[#D4AF37]" />
              <span className="font-script text-3xl sm:text-4xl text-[#800020] font-bold">
                &
              </span>
              <span className="w-12 h-[1px] bg-[#D4AF37]" />
            </div>
            <h1 className="font-cinzel-dec text-2xl sm:text-3xl md:text-4xl text-[#3B2A1A] tracking-wide font-bold drop-shadow-sm">
              {groomName}
            </h1>
          </div>

          {/* 4. Wedding Invitation Heading */}
          <div className="mt-2 mb-1">
            <span className="font-cinzel text-xs sm:text-sm uppercase tracking-[0.4em] text-[#800020] font-bold bg-[#FAF6F0] px-4 py-1 rounded-full border border-[#D4AF37]/50 shadow-inner inline-block">
              Wedding Invitation
            </span>
          </div>

          {/* 5. Wedding Date */}
          <p className="font-cinzel text-sm sm:text-base text-[#AA771C] font-semibold tracking-[0.25em] mt-3">
            {weddingDate}
          </p>

          {/* 6. Emotional Tagline */}
          <p className="font-cormorant italic text-sm sm:text-base text-[#6B5038] max-w-xs sm:max-w-sm mt-3 px-2 leading-relaxed">
            "{emotionalLine}"
          </p>

          {/* 7. Main CTA Button */}
          <OpenInvitationButton onClick={onOpen} />
        </div>
      </main>

      {/* Footer Bottom Accent Note */}
      <footer className="w-full text-center py-2 z-20">
        <p className="font-cormorant text-xs sm:text-sm text-[#8C6D46] tracking-widest uppercase">
          ✦ Save The Date ✦
        </p>
      </footer>
    </div>
  );
}
