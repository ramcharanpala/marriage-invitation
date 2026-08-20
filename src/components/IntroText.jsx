import React, { useState, useEffect } from 'react';
import { weddingInfo } from '../data/photoSequence';

/**
 * IntroText Component
 * STEP 1: Full-screen initial blessing screen displaying Telugu blessing lines & Ram Charan's invitation call out.
 * Single tap toggles pause/resume. Dedicated button to advance to story.
 */
export default function IntroText({
  blessingText = weddingInfo.blessingText,
  brotherGreeting = weddingInfo.brotherGreeting,
  onFinish
}) {
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = setTimeout(() => {
      if (onFinish) onFinish();
    }, 4000);

    return () => clearTimeout(timer);
  }, [isPaused, onFinish]);

  const handleContainerClick = () => {
    setIsPaused((prev) => !prev);
  };

  const handleAdvance = (e) => {
    e.stopPropagation();
    if (onFinish) onFinish();
  };

  return (
    <div
      onClick={handleContainerClick}
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-dark-wedding p-6 text-center cursor-pointer overflow-hidden animate-fade-in selection:bg-transparent"
    >
      {/* Background Subtle Sparkle Aura */}
      <div className="absolute w-72 h-72 rounded-full bg-amber-500/10 blur-3xl animate-pulse-glow" />

      {/* Decorative Traditional Indian Mandap Top Arch */}
      <div className="z-10 mb-4 space-y-2 animate-slide-up">
        <span className="text-3xl sm:text-4xl text-[#800020] inline-block">🪷</span>
        <p className="font-cinzel text-xs sm:text-sm text-[#D4AF37] tracking-[0.2em] font-bold">
          ॥ శ్రీరస్తు • శుభమస్తు • अविఘ్నమస్తు ॥
        </p>
        <div className="w-28 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-2" />
      </div>

      {/* Blessing & Cute Ram Charan Brother Greeting Headline */}
      <div className="z-10 max-w-lg mx-auto space-y-5 px-4">
        {/* Ram Charan's Invitation Banner Card */}
        <div className="bg-[#800020]/50 p-5 rounded-2xl border-2 border-[#D4AF37]/60 shadow-xl backdrop-blur-md animate-pulse-glow">
          <p className="font-cormorant text-xl sm:text-2xl text-[#FBF5B7] font-bold leading-relaxed">
            "మా అక్క బావ పెళ్ళి వేడుకలో సందడి చేద్దాం రండి రారండి!"
          </p>
          <p className="text-xs sm:text-sm text-[#D4AF37] font-semibold mt-2 text-right italic">
            — మీ.... రామ్ చరణ్ 💐✨
          </p>
        </div>

        <h2 className="font-cormorant italic text-base sm:text-xl text-[#E6C875] leading-relaxed drop-shadow-md animate-blur-reveal font-semibold">
          "{blessingText}"
        </h2>
      </div>

      {/* Bottom Control Button to advance */}
      <div className="absolute bottom-8 z-20">
        <button
          onClick={handleAdvance}
          type="button"
          className="font-cinzel text-xs text-[#FBF5B7] tracking-wider uppercase font-bold bg-[#800020] px-5 py-2 rounded-full border border-[#D4AF37] shadow-lg hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          మా మధుర జ్ఞాపకాలు చూడండి ➔
        </button>
      </div>
    </div>
  );
}



