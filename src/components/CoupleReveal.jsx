import React from 'react';
import CouplePhoto from './CouplePhoto';
import OpenInvitationButton from './OpenInvitationButton';

/**
 * CoupleReveal Component
 * Final destination after the photo sequence completes:
 * Displays couple portrait (Mounika & Veerendra), Telugu names, wedding title, date, and Open Invitation CTA.
 */
export default function CoupleReveal({
  brideName = "చి||ల||సౌ|| మౌనిక B.Tech",
  groomName = "చి|| వీరేంద్ర కుమార్ B.Tech",
  weddingDate = "30 • ఆగస్టు • 2026 (ఆదివారం)",
  blessingText = "మా ద్వారకా తిరుమల వేంకటేశ్వరస్వామి దివ్య ఆశీస్సులతో...",
  emotionalLine = "రెండు మనసులు, రెండు కుటుంబాల పవిత్రమైన బంధానికి మధురమైన శుభారంభం.",
  onOpenInvitation
}) {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-between py-6 px-4 bg-mandala-pattern overflow-hidden animate-fade-in">
      
      {/* Decorative Top Indian Toran Motif */}
      <div className="w-full max-w-lg flex justify-between items-center opacity-80 pt-2 px-6 pointer-events-none">
        <svg className="w-16 h-8 text-[#D4AF37]" viewBox="0 0 100 40" fill="currentColor">
          <path d="M0,0 Q50,40 100,0 L90,0 Q50,30 10,0 Z" />
          <circle cx="50" cy="30" r="4" fill="#800020" />
        </svg>
        <div className="flex items-center gap-2">
          <span className="text-xl sm:text-2xl text-[#800020]">🪷</span>
          <span className="font-cinzel text-xs sm:text-sm text-[#AA771C] tracking-[0.2em] font-bold">
            ॥ శ్రీరస్తు • శుభమస్తు • అవిఘ్నమస్తు ॥
          </span>
          <span className="text-xl sm:text-2xl text-[#800020]">🪷</span>
        </div>
        <svg className="w-16 h-8 text-[#D4AF37]" viewBox="0 0 100 40" fill="currentColor">
          <path d="M0,0 Q50,40 100,0 L90,0 Q50,30 10,0 Z" />
          <circle cx="50" cy="30" r="4" fill="#800020" />
        </svg>
      </div>

      {/* Main Glassmorphism Card */}
      <main className="w-full max-w-md sm:max-w-lg md:max-w-xl mx-auto flex flex-col items-center text-center z-20 my-auto py-4">
        <div className="w-full glass-gold-card rounded-[40px] p-6 sm:p-10 shadow-2xl border border-[#D4AF37]/40 relative overflow-hidden flex flex-col items-center">
          
          {/* Top Blessing Line & Ram Charan Cute Invitation Banner */}
          <div className="bg-[#FAF6F0] p-3 sm:p-4 rounded-2xl border border-[#D4AF37]/50 shadow-inner my-1 space-y-1 w-full max-w-sm">
            <p className="font-cormorant text-base sm:text-lg text-[#800020] font-bold leading-snug">
              "మా అక్క బావ పెళ్ళి వేడుకలో సందడి చేద్దాం రండి రారండి!"
            </p>
            <p className="text-xs text-[#AA771C] font-semibold text-right italic">
              — మీ.... రామ్ చరణ్ 💐
            </p>
          </div>

          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-1" />

          {/* Real Couple Photo Frame with Slow Cinematic Zoom */}
          <CouplePhoto altText={`${brideName} & ${groomName}`} />

          {/* Bride & Groom Telugu Names */}
          <div className="my-3 space-y-1">
            <h1 className="font-cinzel-dec text-2xl sm:text-3xl text-[#3B2A1A] tracking-wide font-bold drop-shadow-sm">
              {brideName}
            </h1>
            <div className="flex items-center justify-center gap-3 my-1">
              <span className="w-12 h-[1px] bg-[#D4AF37]" />
              <span className="font-script text-3xl sm:text-4xl text-[#800020] font-bold">
                పరిణయ శుభవేళ
              </span>
              <span className="w-12 h-[1px] bg-[#D4AF37]" />
            </div>
            <h1 className="font-cinzel-dec text-2xl sm:text-3xl text-[#3B2A1A] tracking-wide font-bold drop-shadow-sm">
              {groomName}
            </h1>
          </div>

          {/* Parents Information */}
          <div className="w-full bg-[#FAF6F0]/80 p-3 rounded-2xl border border-[#D4AF37]/30 my-2 text-xs sm:text-sm text-[#3B2A1A] space-y-1 text-center">
            <p className="font-semibold text-[#800020]">
              <span className="text-[#AA771C]">వధువు:</span> శ్రీ పాలా వెంకటాచలం - శ్రీమతి జయలక్ష్మి గారి కుమార్తె
            </p>
            <p className="font-semibold text-[#800020]">
              <span className="text-[#AA771C]">వరుడు:</span> శ్రీ దూనబోయిన వెంకటేశ్వరరావు - శ్రీమతి నాగ లీలా వరలక్ష్మి గారి కుమారుడు
            </p>
          </div>

          {/* Wedding Invitation Subtitle */}
          <div className="mt-2 mb-1">
            <span className="font-cinzel text-xs sm:text-sm tracking-[0.2em] text-[#800020] font-bold bg-[#FAF6F0] px-4 py-1.5 rounded-full border border-[#D4AF37]/50 shadow-inner inline-block">
              🌸 వివాహ మహోత్సవ ఆహ్వాన పత్రిక 🌸
            </span>
          </div>

          {/* Wedding Date */}
          <p className="font-cinzel text-sm sm:text-base text-[#AA771C] font-bold tracking-[0.15em] mt-3">
            {weddingDate}
          </p>

          {/* Emotional Tagline */}
          <p className="font-cormorant italic text-sm sm:text-base text-[#6B5038] max-w-xs sm:max-w-sm mt-2 px-2 leading-relaxed font-medium">
            "{emotionalLine}"
          </p>

          {/* Main Open Invitation CTA Button */}
          <OpenInvitationButton onClick={onOpenInvitation} />
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full text-center py-2 z-20">
        <p className="font-cormorant text-xs sm:text-sm text-[#8C6D46] tracking-widest uppercase font-semibold">
          ✦ వివాహ మహోత్సవం • భీమవరం ✦
        </p>
      </footer>
    </div>
  );
}

