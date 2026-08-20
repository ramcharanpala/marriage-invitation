import React, { useState } from 'react';
import IntroText from './IntroText';
import PhotoSequence from './PhotoSequence';
import CoupleReveal from './CoupleReveal';
import { photoSequence, weddingInfo } from '../data/photoSequence';

/**
 * WeddingIntro Component
 * Master orchestrator for the Cinematic Opening Experience:
 * 1. Intro Text ("With the blessings of our families")
 * 2. Photo Story Sequence (5 photos with transition variations)
 * 3. Final Couple Reveal with names, date, tagline, and Open Invitation CTA
 */
export default function WeddingIntro({ onOpenInvitation }) {
  // Opening flow steps: 'introText' -> 'sequence' -> 'coupleReveal'
  const [step, setStep] = useState('introText');

  return (
    <div className="w-full min-h-screen relative overflow-hidden">
      {/* Step 1: Initial Blessing Screen */}
      {step === 'introText' && (
        <IntroText
          blessingText={weddingInfo.blessingText}
          onFinish={() => setStep('sequence')}
        />
      )}

      {/* Step 2: Photo Story Sequence */}
      {step === 'sequence' && (
        <PhotoSequence
          sequence={photoSequence}
          onComplete={() => setStep('coupleReveal')}
          onSkip={() => setStep('coupleReveal')}
        />
      )}

      {/* Step 3: Final Couple Reveal Screen */}
      {step === 'coupleReveal' && (
        <CoupleReveal
          brideName={weddingInfo.brideName}
          groomName={weddingInfo.groomName}
          weddingDate={weddingInfo.weddingDate}
          blessingText={weddingInfo.blessingText}
          emotionalLine={weddingInfo.emotionalLine}
          onOpenInvitation={onOpenInvitation}
        />
      )}
    </div>
  );
}
