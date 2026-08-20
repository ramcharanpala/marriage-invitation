import React, { useState, useEffect } from 'react';
import PhotoSlide from './PhotoSlide';
import ProgressIndicator from './ProgressIndicator';
import { ChevronRight, SkipForward, Play, Pause } from 'lucide-react';

/**
 * PhotoSequence Component
 * Manages the slide sequence slideshow, timer loop, progress bar, tap-to-pause functionality, and completion callback.
 */
export default function PhotoSequence({ sequence = [], onComplete, onSkip }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentSlide = sequence[currentIndex] || sequence[0];

  // Preload all sequence images into browser RAM cache immediately on mount
  useEffect(() => {
    if (sequence && sequence.length > 0) {
      sequence.forEach((slide) => {
        if (slide.image) {
          const img = new Image();
          img.src = slide.image;
        }
      });
    }
  }, [sequence]);

  useEffect(() => {
    if (!sequence || sequence.length === 0 || isPaused) return;

    const duration = currentSlide?.duration || 3800;

    const timer = setTimeout(() => {
      if (currentIndex < sequence.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        // Sequence finished
        if (onComplete) onComplete();
      }
    }, duration);

    return () => clearTimeout(timer);
  }, [currentIndex, sequence, currentSlide, isPaused, onComplete]);

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    if (currentIndex < sequence.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else if (onComplete) {
      onComplete();
    }
  };

  const handleTogglePause = (e) => {
    if (e) e.stopPropagation();
    setIsPaused((prev) => !prev);
  };

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-between py-4 px-4 bg-dark-wedding overflow-hidden">
      
      {/* Top Header Blessing & Skip Action */}
      <header className="w-full max-w-lg flex items-center justify-between z-30 pt-2 px-2">
        <div className="flex items-center gap-1.5">
          <span className="text-sm sm:text-base text-[#D4AF37]">✨</span>
          <span className="font-cinzel text-xs sm:text-sm text-[#FBF5B7] tracking-wider font-semibold opacity-90">
            మా మధురమైన జ్ఞాపకాలు 🌸
          </span>
        </div>

        {/* Skip Intro Button */}
        <button
          onClick={(e) => { e.stopPropagation(); if (onSkip || onComplete) (onSkip || onComplete)(); }}
          type="button"
          className="flex items-center gap-1 px-3.5 py-1 rounded-full bg-[#120A07]/80 border border-[#D4AF37]/50 text-xs font-cinzel text-[#D4AF37] hover:bg-[#800020] hover:text-[#FBF5B7] transition-all cursor-pointer shadow-sm font-semibold"
        >
          <span>డైరెక్ట్ ఆహ్వానం ➔</span>
          <SkipForward className="w-3.5 h-3.5" />
        </button>
      </header>

      {/* Main Photo Slide Showcase Area (Clean single tap to stop, another tap to resume - NO text badges on screen) */}
      <main
        onClick={handleTogglePause}
        className="relative w-full flex-1 flex flex-col items-center justify-center my-auto cursor-pointer selection:bg-transparent"
      >
        {sequence.map((slide, index) => (
          <PhotoSlide key={slide.id || index} slide={slide} isActive={index === currentIndex} />
        ))}
      </main>

      {/* Bottom Progress Indicator & Next Photo Button */}
      <footer className="w-full max-w-lg z-30 pb-4 flex flex-col items-center gap-3">
        <ProgressIndicator
          currentIndex={currentIndex}
          totalSlides={sequence.length}
          activeDuration={currentSlide?.duration || 3800}
          isPaused={isPaused}
          onSelectIndex={(index) => setCurrentIndex(index)}
        />

        {/* Next Photo Button */}
        <button
          onClick={handleNext}
          type="button"
          className="flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r from-[#800020] to-[#A01030] border border-[#D4AF37]/80 text-xs sm:text-sm font-bold text-[#FBF5B7] hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg gold-glow"
        >
          <span>{currentIndex === sequence.length - 1 ? 'కార్డ్ చూడండి 💌' : 'తరువాతి ఫోటో ➔'}</span>
          <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
        </button>
      </footer>
    </div>
  );
}


