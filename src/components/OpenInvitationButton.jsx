import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

/**
 * OpenInvitationButton Component
 * Premium animated CTA button to unlock the main wedding invitation experience.
 */
export default function OpenInvitationButton({ onClick, isLoading = false }) {
  return (
    <div className="relative group inline-block mt-4 sm:mt-6">
      {/* Background Outer Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-[#BF953F] via-[#FBF5B7] to-[#AA771C] rounded-full blur-md opacity-75 group-hover:opacity-100 transition duration-500 group-hover:duration-200 animate-pulse-glow" />

      {/* Button Body */}
      <button
        type="button"
        onClick={onClick}
        disabled={isLoading}
        className="relative px-8 py-3.5 sm:px-10 sm:py-4 rounded-full bg-gradient-to-r from-[#800020] via-[#A01030] to-[#800020] text-[#FBF5B7] font-cinzel font-semibold text-base sm:text-lg tracking-wider uppercase shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border border-[#D4AF37]/60 flex items-center gap-3 overflow-hidden cursor-pointer"
        aria-label="Open Wedding Invitation"
      >
        {/* Shimmer Sweep Animation */}
        <div className="absolute inset-0 w-full h-full animate-shimmer pointer-events-none opacity-40" />

        {/* Floating Sparkle Icon */}
        <Sparkles className="w-5 h-5 text-[#FBF5B7] animate-spin-slow opacity-90" />

        {/* Button Text */}
        <span className="relative z-10 font-bold tracking-wide drop-shadow-sm flex items-center gap-2">
          💌 ఆహ్వాన పత్రికను తెరవండి
        </span>

        {/* Small Heart Accent */}
        <Heart className="w-4 h-4 fill-[#FBF5B7] text-[#D4AF37] group-hover:scale-125 transition-transform duration-300" />
      </button>
    </div>
  );
}

