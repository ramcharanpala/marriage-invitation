import React from 'react';

/**
 * PhotoSlide Component
 * Displays a single photo slide in the story sequence with elegant royal gold frame treatment,
 * smooth crossfade transition (no black gaps), gradient overlay, and Telugu captions.
 */
export default function PhotoSlide({ slide, isActive }) {
  if (!slide) return null;

  const { image, caption, transition } = slide;

  // Determine transition animation style
  const getTransitionClass = () => {
    switch (transition) {
      case 'blur-reveal':
        return 'animate-blur-reveal';
      case 'slide-up':
        return 'animate-slide-up';
      case 'zoom-out':
        return 'animate-zoom-out';
      case 'fade-zoom-in':
      default:
        return 'animate-fade-zoom-in';
    }
  };

  return (
    <div
      className={`absolute inset-0 flex items-center justify-center p-3 sm:p-6 transition-all duration-700 ease-in-out ${
        isActive
          ? 'opacity-100 z-20 scale-100 pointer-events-auto'
          : 'opacity-0 z-10 scale-105 pointer-events-none'
      }`}
    >
      {/* Outer Glow & Ornate Royal Gold Decorative Frame */}
      <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg h-[68vh] sm:h-[72vh] rounded-[38px] sm:rounded-[48px] p-2 bg-gradient-to-b from-[#D4AF37] via-[#FFF8DC]/60 to-[#AA771C] gold-shadow overflow-hidden">
        
        {/* Inner Container Mask (Royal Golden Maroon Velvet Texture - Zero Black Gap) */}
        <div className="relative w-full h-full rounded-[32px] sm:rounded-[42px] overflow-hidden bg-gradient-to-b from-[#2E1711] via-[#5C1124] to-[#2E1711]">
          
          {/* Photo Image with Selected Transition Class */}
          <img
            src={image}
            alt={caption || "Wedding photograph"}
            className={`w-full h-full object-cover object-center ${isActive ? getTransitionClass() : ''}`}
            loading="eager"
          />

          {/* Golden Shimmer Flash Sweep Effect during Transition */}
          {isActive && (
            <div className="absolute inset-0 w-full h-full animate-shimmer opacity-25 pointer-events-none" />
          )}

          {/* Soft Dark Crimson & Gold Radial Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#2E1711]/90 via-transparent to-[#2E1711]/40 pointer-events-none" />

          {/* Traditional Royal Gold Mandap Corner Filigree */}
          <div className="absolute top-4 left-4 text-[#D4AF37] text-sm opacity-90 pointer-events-none font-serif">
            ⚜
          </div>
          <div className="absolute top-4 right-4 text-[#D4AF37] text-sm opacity-90 pointer-events-none font-serif">
            ⚜
          </div>

          {/* Optional Telugu Caption at Bottom */}
          {caption && (
            <div className="absolute bottom-6 left-0 right-0 px-5 text-center z-20 space-y-1.5">
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto opacity-80" />
              <p className="font-cormorant italic text-lg sm:text-xl text-[#FBF5B7] drop-shadow-md font-semibold tracking-wide px-2">
                "{caption}"
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

