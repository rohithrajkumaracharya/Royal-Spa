import { useState } from 'react';
import { motion } from 'framer-motion';

type LotusState = 'idle' | 'bloom' | 'radiant';

interface InteractiveLotusProps {
  className?: string;
}

export function InteractiveLotus({ className = '' }: InteractiveLotusProps) {
  const [state, setState] = useState<LotusState>('idle');

  const handleToggle = () => {
    setState((prev) =>
      prev === 'idle' ? 'bloom' : prev === 'bloom' ? 'radiant' : 'idle'
    );
  };

  const petalSpread = state === 'idle' ? 0 : state === 'bloom' ? 16 : 26;
  const centerScale = state === 'idle' ? 1 : state === 'bloom' ? 1.06 : 1.12;
  const haloOpacity = state === 'idle' ? 0 : state === 'bloom' ? 0.35 : 0.7;

  return (
    <button
      type="button"
      onClick={handleToggle}
      onMouseEnter={() => setState((s) => (s === 'idle' ? 'bloom' : s))}
      onMouseLeave={() => setState((s) => (s === 'bloom' ? 'idle' : s))}
      aria-label="Interactive lotus emblem — hover or click to bloom"
      className={`group relative inline-flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pale-lilac cursor-pointer ${className}`}
    >
      {/* Radiating botanical aura */}
      <motion.span
        animate={{
          opacity: haloOpacity,
          scale: state === 'radiant' ? 1.5 : 1.2,
        }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        className="pointer-events-none absolute inset-0 rounded-full bg-orchid/40 blur-xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 120 76"
        className="relative z-10 w-24 h-16 overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Left outer petal */}
        <motion.path
          d="M60,60 C38,58 20,46 12,26 C32,28 48,42 60,60 Z"
          stroke="#C2479B"
          strokeWidth="1.5"
          fill={state === 'radiant' ? 'rgba(194,71,155,0.22)' : 'rgba(194,71,155,0.06)'}
          style={{ transformOrigin: '60px 60px' }}
          animate={{ rotate: -petalSpread * 0.85, scale: state === 'radiant' ? 1.04 : 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        />

        {/* Right outer petal */}
        <motion.path
          d="M60,60 C82,58 100,46 108,26 C88,28 72,42 60,60 Z"
          stroke="#C2479B"
          strokeWidth="1.5"
          fill={state === 'radiant' ? 'rgba(194,71,155,0.22)' : 'rgba(194,71,155,0.06)'}
          style={{ transformOrigin: '60px 60px' }}
          animate={{ rotate: petalSpread * 0.85, scale: state === 'radiant' ? 1.04 : 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        />

        {/* Left inner petal */}
        <motion.path
          d="M60,60 C44,48 34,32 34,14 C48,22 56,38 60,60 Z"
          stroke="#E9DDF2"
          strokeWidth="1.35"
          fill={state === 'idle' ? 'rgba(233,221,242,0.04)' : 'rgba(233,221,242,0.16)'}
          style={{ transformOrigin: '60px 60px' }}
          animate={{ rotate: -petalSpread * 0.48 }}
          transition={{ type: 'spring', stiffness: 220, damping: 19 }}
        />

        {/* Right inner petal */}
        <motion.path
          d="M60,60 C76,48 86,32 86,14 C72,22 64,38 60,60 Z"
          stroke="#E9DDF2"
          strokeWidth="1.35"
          fill={state === 'idle' ? 'rgba(233,221,242,0.04)' : 'rgba(233,221,242,0.16)'}
          style={{ transformOrigin: '60px 60px' }}
          animate={{ rotate: petalSpread * 0.48 }}
          transition={{ type: 'spring', stiffness: 220, damping: 19 }}
        />

        {/* Center heart petal */}
        <motion.path
          d="M60,8 C72,22 76,40 60,60 C44,40 48,22 60,8 Z"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          fill={state === 'radiant' ? 'rgba(233,221,242,0.28)' : 'rgba(233,221,242,0.08)'}
          style={{ transformOrigin: '60px 60px' }}
          animate={{ scale: centerScale }}
          transition={{ type: 'spring', stiffness: 240, damping: 18 }}
        />

        {/* Waterline base */}
        <motion.path
          d="M30,68 Q60,62 90,68"
          stroke="#E9DDF2"
          strokeWidth="1.2"
          strokeLinecap="round"
          animate={{ opacity: state === 'idle' ? 0.55 : 0.95, scaleX: state === 'radiant' ? 1.15 : 1 }}
          style={{ transformOrigin: '60px 66px' }}
          transition={{ duration: 0.4 }}
        />
      </svg>
    </button>
  );
}
