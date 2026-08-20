import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import FloatingPetals from './components/FloatingPetals';
import MusicPlayer from './components/MusicPlayer';
import WeddingIntro from './components/WeddingIntro';
import MainInvitationCard from './components/MainInvitationCard';
import { weddingInfo } from './data/photoSequence';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isOpeningTransition, setIsOpeningTransition] = useState(false);
  const [autoPlayAudio, setAutoPlayAudio] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpeningTransition(true);
    setAutoPlayAudio(true);

    // Trigger celebratory golden & rose flower petal confetti blast
    try {
      confetti({
        particleCount: 75,
        spread: 85,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#800020', '#FBF5B7', '#FFD700', '#E63946'],
        disableForReducedMotion: true,
      });
    } catch (e) {
      console.log("Confetti trigger error:", e);
    }

    // Smooth state transition after 850ms animation
    setTimeout(() => {
      setIsOpened(true);
      setIsOpeningTransition(false);
    }, 850);
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#3B2A1A] font-sans selection:bg-[#D4AF37] selection:text-[#800020] relative">
      
      {/* Background Floating Petals & Gold Particles */}
      <FloatingPetals count={28} />

      {/* Background Ambient Audio Toggle Button (Non-autoplay) */}
      <MusicPlayer isAutoPlayAttempt={autoPlayAudio} />

      {/* FIRST SCREEN: Cinematic Wedding Opening Experience */}
      {!isOpened && (
        <div
          className={`transition-all duration-1000 ease-in-out transform ${
            isOpeningTransition ? 'scale-105 opacity-0 blur-sm' : 'scale-100 opacity-100'
          }`}
        >
          <WeddingIntro onOpenInvitation={handleOpenInvitation} />
        </div>
      )}

      {/* SECOND SCREEN: Main Wedding Invitation Card (Revealed after clicking Open Invitation) */}
      {isOpened && (
        <div className="animate-fade-in transition-opacity duration-1000">
          {/* Back to Intro Cover button floating bottom-left for preview testing */}
          <button
            onClick={() => setIsOpened(false)}
            className="fixed bottom-4 left-4 z-50 px-4 py-1.5 rounded-full bg-[#FAF6F0]/90 border border-[#D4AF37] text-xs font-semibold text-[#800020] shadow-md hover:bg-[#800020] hover:text-[#FBF5B7] transition-all cursor-pointer"
          >
            ← ప్రారంభ పరిచయం చూడండి
          </button>

          <MainInvitationCard
            brideName={weddingInfo.brideName}
            groomName={weddingInfo.groomName}
            weddingDate={weddingInfo.weddingDate}
            venue={weddingInfo.venue}
          />
        </div>
      )}
    </div>
  );
}
