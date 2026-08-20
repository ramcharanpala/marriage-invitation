import React, { useMemo } from 'react';

/**
 * FloatingPetals Component
 * Renders floating rose petals and shimmering gold particles in the background.
 */
export default function FloatingPetals({ count = 22 }) {
  const petals = useMemo(() => {
    return Array.from({ length: count }).map((_, index) => {
      const left = Math.random() * 100; // 0 to 100vw
      const size = Math.floor(Math.random() * 16) + 12; // 12px to 28px
      const duration = Math.random() * 8 + 7; // 7s to 15s
      const delay = Math.random() * 6; // 0s to 6s
      const isGoldParticle = index % 4 === 0;

      return {
        id: index,
        left: `${left}%`,
        size: `${size}px`,
        duration: `${duration}s`,
        delay: `${delay}s`,
        isGoldParticle,
      };
    });
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10" aria-hidden="true">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="animate-petal"
          style={{
            left: petal.left,
            animationDuration: petal.duration,
            animationDelay: petal.delay,
            top: '-20px',
          }}
        >
          {petal.isGoldParticle ? (
            <div
              className="rounded-full bg-amber-300 blur-[0.5px] opacity-80 gold-glow"
              style={{
                width: `${Math.max(6, parseInt(petal.size) / 2)}px`,
                height: `${Math.max(6, parseInt(petal.size) / 2)}px`,
              }}
            />
          ) : (
            <svg
              width={petal.size}
              height={petal.size}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="opacity-75 transform rotate-45"
            >
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill="url(#petalGradient)"
              />
              <defs>
                <linearGradient id="petalGradient" x1="2" y1="3" x2="22" y2="21.35" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#E63946" />
                  <stop offset="0.6" stopColor="#C9184A" />
                  <stop offset="1" stopColor="#800020" />
                </linearGradient>
              </defs>
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
