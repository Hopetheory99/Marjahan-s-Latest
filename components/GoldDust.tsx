import React, { useMemo } from 'react';

interface GoldDustProps {
  count?: number;
  className?: string;
  speed?: 'slow' | 'medium' | 'fast';
  intensity?: 'subtle' | 'rich';
}

const GoldDust: React.FC<GoldDustProps> = ({
  count = 60,
  className = '',
  speed = 'medium',
  intensity = 'subtle',
}) => {
  const particles = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      // Create depth layers (0: foreground, 1: middle, 2: background)
      const layer = i % 3;
      const sizeBase = intensity === 'rich' ? 4 : 2;

      // Depth-based properties
      const size =
        layer === 0
          ? Math.random() * sizeBase + 2
          : Math.random() * sizeBase + 0.5;
      const blur = layer === 0 ? '0px' : layer === 1 ? '1px' : '3px';
      const opacity = layer === 0 ? 0.8 : layer === 1 ? 0.5 : 0.2;
      const zIndex = layer === 0 ? 30 : layer === 1 ? 20 : 10;

      const duration = Math.random() * (speed === 'slow' ? 40 : 20) + 15;
      const delay = Math.random() * -duration;
      const leftPos = Math.random() * 100;
      const drift = Math.random() * 15 - 7.5; // Drift left or right by up to 7.5%

      return {
        id: i,
        style: {
          '--size': `${size}px`,
          '--left': `${leftPos}%`,
          '--drift': `${leftPos + drift}%`,
          '--duration': `${duration}s`,
          '--delay': `${delay}s`,
          '--opacity': opacity,
          '--blur': blur,
          '--glint-delay': `${Math.random() * 5}s`,
          position: 'absolute',
          top: '-5%',
          left: 'var(--left)',
          width: 'var(--size)',
          height: 'var(--size)',
          borderRadius: '50%',
          background:
            'linear-gradient(135deg, #FFF9C3 0%, #D4AF37 50%, #BF953F 100%)',
          boxShadow: `0 0 calc(var(--size) * 3) rgba(212, 175, 55, ${layer === 0 ? 0.8 : 0.4})`,
          filter: 'blur(var(--blur))',
          animation: `goldFall var(--duration) linear infinite var(--delay), 
                      goldGlint 4s ease-in-out infinite var(--glint-delay)`,
          opacity: 0,
          zIndex: zIndex,
          willChange: 'transform, opacity', // Optimization for GPU acceleration
        } as React.CSSProperties,
      };
    });
  }, [count, speed, intensity]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-0 ${className}`}
    >
      <style>{`
        @keyframes goldFall {
          0% { transform: translateY(0) scale(0.5); opacity: 0; }
          15% { opacity: var(--opacity); transform: translateY(15vh) scale(1); }
          85% { opacity: var(--opacity); transform: translateY(85vh) scale(1); }
          100% { transform: translateY(110vh) translateX(calc(var(--drift) - var(--left))) scale(0.5); opacity: 0; }
        }
        @keyframes goldGlint {
          0%, 100% { filter: brightness(1) blur(var(--blur)); box-shadow: 0 0 calc(var(--size) * 2) rgba(212, 175, 55, 0.4); }
          50% { filter: brightness(2.5) blur(0px); box-shadow: 0 0 calc(var(--size) * 8) rgba(255, 255, 255, 0.9); }
        }
      `}</style>
      {particles.map((p) => (
        <div key={p.id} style={p.style} />
      ))}
    </div>
  );
};

export default GoldDust;
