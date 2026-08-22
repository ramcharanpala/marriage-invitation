import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import musicSrc from '../assets/wedding_music.mp3';

/**
 * MusicPlayer Component
 * Plays Indian wedding instrumental music automatically on load.
 * Features a subtle top-right Mute/Unmute toggle button for guest control.
 */
export default function MusicPlayer({ isAutoPlayAttempt }) {
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const audioRef = useRef(null);

  const attemptPlay = () => {
    if (!audioRef.current) return;
    const audio = audioRef.current;
    
    // Try unmuted play
    audio.muted = isMuted;
    audio.play().then(() => {
      setIsPlaying(true);
    }).catch(() => {
      // Browser autoplay policy workaround: start muted then unmute on gesture
      audio.muted = true;
      audio.play().then(() => {
        setIsPlaying(true);
        if (!isMuted) {
          audio.muted = false;
        }
      }).catch(() => {});
    });
  };

  const toggleMute = (e) => {
    if (e) e.stopPropagation();
    if (!audioRef.current) return;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audioRef.current.muted = nextMuted;
    
    if (audioRef.current.paused) {
      attemptPlay();
    }
  };

  useEffect(() => {
    window.__playWeddingMusic = () => {
      if (audioRef.current) {
        if (!isMuted) audioRef.current.muted = false;
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    };

    // 1. Immediate play attempt on mount
    attemptPlay();

    // 2. Global capture listeners for instant unlock on first gesture
    const handleGesture = () => {
      if (window.__playWeddingMusic) {
        window.__playWeddingMusic();
      }
    };

    const events = ['pointerdown', 'touchstart', 'mousedown', 'click', 'keydown', 'scroll'];
    events.forEach(evt => document.addEventListener(evt, handleGesture, { capture: true, passive: true }));

    return () => {
      events.forEach(evt => document.removeEventListener(evt, handleGesture, { capture: true }));
    };
  }, [isMuted]);

  return (
    <div className="fixed top-3 right-3 z-50">
      <audio ref={audioRef} src={musicSrc} loop autoPlay preload="auto" />
      <button
        onClick={toggleMute}
        type="button"
        aria-label={isMuted ? "Unmute Music" : "Mute Music"}
        title={isMuted ? "మ్యూజిక్ అన్‌మ్యూట్ చేయండి" : "మ్యూజిక్ మ్యూట్ చేయండి"}
        className="p-2 sm:p-2.5 rounded-full bg-[#120A07]/80 text-[#FBF5B7] border border-[#D4AF37]/60 shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer backdrop-blur-md"
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-[#D4AF37]" />
        ) : (
          <Volume2 className="w-5 h-5 text-[#FBF5B7] animate-pulse" />
        )}
      </button>
    </div>
  );
}





