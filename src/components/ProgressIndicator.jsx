import React from 'react';

/**
 * ProgressIndicator Component
 * Displays a subtle, luxury progress bar & dot indicator for the photo intro sequence.
 */
export default function ProgressIndicator({
  currentIndex,
  totalSlides,
  activeDuration = 3800,
  isPaused = false,
  onSelectIndex
}) {
  return (
    <div className="w-full max-w-xs sm:max-w-md mx-auto flex flex-col items-center gap-2 z-30 pointer-events-auto">
      {/* Progress Dots */}
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        {Array.from({ length: totalSlides }).map((_, index) => {
          const isActive = index === currentIndex;
          const isPassed = index < currentIndex;

          return (
            <button
              key={index}
              onClick={() => onSelectIndex && onSelectIndex(index)}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              className={`relative transition-all duration-500 rounded-full focus:outline-none cursor-pointer ${
                isActive
                  ? 'w-8 sm:w-10 h-2 bg-[#D4AF37] gold-glow'
                  : isPassed
                  ? 'w-2 sm:w-2.5 h-2 bg-[#AA771C]/70'
                  : 'w-2 sm:w-2.5 h-2 bg-[#D4AF37]/30 hover:bg-[#D4AF37]/60'
              }`}
            >
              {/* Active Slide Timer Bar Fill */}
              {isActive && (
                <span
                  className="absolute inset-0 bg-[#FBF5B7] rounded-full animate-progress-fill origin-left"
                  style={{
                    animationDuration: `${activeDuration}ms`,
                    animationPlayState: isPaused ? 'paused' : 'running'
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
      
      {/* Counter label */}
      <p className="font-cinzel text-[10px] uppercase tracking-[0.25em] text-[#AA771C] opacity-90 font-medium">
        {currentIndex + 1} / {totalSlides}
      </p>
    </div>
  );
}
