import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SALON_INFO } from '../data/spaData';

interface OpeningCurtainProps {
  onComplete: () => void;
}

const PETALS = [
  { left: '12%', bottom: '12%', delay: '0s', scale: 1.0, color: '#E9DDF2' },
  { left: '22%', bottom: '4%', delay: '0.5s', scale: 0.85, color: '#C2479B' },
  { left: '34%', bottom: '16%', delay: '1.1s', scale: 1.15, color: '#E9DDF2' },
  { left: '62%', bottom: '8%', delay: '0.25s', scale: 0.9, color: '#C2479B' },
  { left: '74%', bottom: '18%', delay: '0.85s', scale: 1.1, color: '#DFD0EB' },
  { left: '84%', bottom: '6%', delay: '0.4s', scale: 0.75, color: '#E9DDF2' },
  { left: '48%', bottom: '2%', delay: '1.35s', scale: 0.95, color: '#A32C81' },
];

export function OpeningCurtain({ onComplete }: OpeningCurtainProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const scissorsWrapRef = useRef<HTMLDivElement>(null);
  const bladeTopRef = useRef<SVGGElement>(null);
  const bladeBottomRef = useRef<SVGGElement>(null);
  const scissorsAccentRef = useRef<HTMLDivElement>(null);
  const accentTopRef = useRef<SVGGElement>(null);
  const accentBottomRef = useRef<SVGGElement>(null);
  const strandLeftRef = useRef<SVGPathElement>(null);
  const strandRightRef = useRef<SVGPathElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const lotusRef = useRef<SVGSVGElement>(null);
  const sparkRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [dismissed, setDismissed] = useState(false);

  const finishIntro = () => {
    if (dismissed) return;
    setDismissed(true);
    timelineRef.current?.kill();
    onComplete();
  };

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      finishIntro();
      return;
    }

    const root = rootRef.current;
    if (!root) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = prevOverflow;
        finishIntro();
      },
    });
    timelineRef.current = tl;

    // Initial states
    gsap.set(scissorsWrapRef.current, {
      x: '-42vw',
      y: '-24vh',
      rotation: 26,
      scale: 0.92,
      opacity: 0,
    });
    gsap.set(bladeTopRef.current, { rotation: -22, transformOrigin: '62px 50px' });
    gsap.set(bladeBottomRef.current, { rotation: 22, transformOrigin: '62px 50px' });

    gsap.set(scissorsAccentRef.current, {
      x: '44vw',
      y: '26vh',
      rotation: -158,
      scale: 0.72,
      opacity: 0,
    });
    gsap.set(accentTopRef.current, { rotation: -18, transformOrigin: '62px 50px' });
    gsap.set(accentBottomRef.current, { rotation: 18, transformOrigin: '62px 50px' });

    gsap.set(lotusRef.current, { scale: 0.7, opacity: 0, y: 12 });
    gsap.set(brandRef.current, { opacity: 0, y: 20 });
    gsap.set(ruleRef.current, { scaleX: 0, transformOrigin: 'center center' });
    gsap.set(subtitleRef.current, { opacity: 0, y: 10 });
    gsap.set(sparkRef.current, { scale: 0.2, opacity: 0 });

    const preparePath = (el: SVGPathElement | null) => {
      if (!el) return 0;
      const len = el.getTotalLength();
      el.style.strokeDasharray = String(len);
      el.style.strokeDashoffset = String(len);
      return len;
    };
    preparePath(strandLeftRef.current);
    preparePath(strandRightRef.current);

    // 1. Hair strands glide in + lotus spa crest blossoms
    tl.to(
      [strandLeftRef.current, strandRightRef.current],
      {
        strokeDashoffset: 0,
        duration: 0.9,
        ease: 'power2.out',
      },
      0
    )
      .to(
        lotusRef.current,
        {
          opacity: 0.92,
          scale: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
        },
        0.15
      )
      // 2. Main shears sweep gracefully from upper-left to upper-center
      .to(
        scissorsWrapRef.current,
        {
          opacity: 1,
          x: '-6vw',
          y: '-9vh',
          rotation: 12,
          scale: 1.05,
          duration: 0.75,
          ease: 'power2.out',
        },
        0.12
      )
      // Snip #1
      .to(bladeTopRef.current, { rotation: 0, duration: 0.14, ease: 'power3.in' }, 0.72)
      .to(bladeBottomRef.current, { rotation: 0, duration: 0.14, ease: 'power3.in' }, 0.72)
      .to(
        sparkRef.current,
        { opacity: 0.95, scale: 1.25, duration: 0.22, ease: 'power2.out' },
        0.84
      )
      .to(sparkRef.current, { opacity: 0, scale: 1.7, duration: 0.3, ease: 'power2.out' }, 1.02)
      // Re-open blades & sweep across to right side
      .to(bladeTopRef.current, { rotation: -24, duration: 0.22, ease: 'power2.out' }, 0.92)
      .to(bladeBottomRef.current, { rotation: 24, duration: 0.22, ease: 'power2.out' }, 0.92)
      .to(
        scissorsWrapRef.current,
        {
          x: '18vw',
          y: '-18vh',
          rotation: -14,
          scale: 0.95,
          duration: 0.65,
          ease: 'power2.inOut',
        },
        0.92
      )
      // Snip #2 on the sweep
      .to(bladeTopRef.current, { rotation: 0, duration: 0.14, ease: 'power3.in' }, 1.38)
      .to(bladeBottomRef.current, { rotation: 0, duration: 0.14, ease: 'power3.in' }, 1.38)
      // Brand reveal blooms between the moving shears
      .to(
        brandRef.current,
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        0.95
      )
      .to(ruleRef.current, { scaleX: 1, duration: 0.65, ease: 'power3.out' }, 1.1)
      .to(
        subtitleRef.current,
        { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' },
        1.28
      )
      // Secondary dainty shears glide across the lower arc
      .to(
        scissorsAccentRef.current,
        {
          opacity: 0.88,
          x: '4vw',
          y: '17vh',
          rotation: -168,
          duration: 0.78,
          ease: 'power2.out',
        },
        0.78
      )
      .to(accentTopRef.current, { rotation: 0, duration: 0.14, ease: 'power3.in' }, 1.36)
      .to(accentBottomRef.current, { rotation: 0, duration: 0.14, ease: 'power3.in' }, 1.36)
      .to(accentTopRef.current, { rotation: -20, duration: 0.2, ease: 'power2.out' }, 1.54)
      .to(accentBottomRef.current, { rotation: 20, duration: 0.2, ease: 'power2.out' }, 1.54)
      // Exit sweep for both scissors
      .to(
        scissorsWrapRef.current,
        {
          x: '48vw',
          y: '-30vh',
          opacity: 0,
          rotation: -28,
          duration: 0.55,
          ease: 'power2.in',
        },
        1.78
      )
      .to(
        scissorsAccentRef.current,
        {
          x: '-48vw',
          y: '32vh',
          opacity: 0,
          rotation: -188,
          duration: 0.55,
          ease: 'power2.in',
        },
        1.78
      )
      // Gentle sanctuary curtain lift revealing the live hero canvas
      .to(
        root,
        {
          opacity: 0,
          yPercent: -6,
          duration: 0.65,
          ease: 'power3.inOut',
        },
        2.35
      );

    return () => {
      document.body.style.overflow = prevOverflow;
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (dismissed) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-label="Royal Beautician Spa opening animation"
      className="fixed inset-0 z-50 bg-deep-aubergine text-pure-white flex items-center justify-center overflow-hidden"
    >
      {/* Warm spa ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(194, 71, 155, 0.24) 0%, rgba(163, 44, 129, 0.08) 38%, rgba(36, 16, 47, 0) 72%)',
        }}
        aria-hidden="true"
      />

      {/* Expanding water-ripple rings */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="spa-ripple-ring w-72 h-72 rounded-full border border-pale-lilac/25" />
        <div
          className="spa-ripple-ring absolute w-96 h-96 rounded-full border border-orchid/20"
          style={{ animationDelay: '0.9s' }}
        />
      </div>

      {/* Curved flowing hair strands sweeping diagonally */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
        aria-hidden="true"
      >
        <path
          ref={strandLeftRef}
          d="M-40,660 C280,520 520,240 860,340 C1120,415 1290,280 1480,140"
          fill="none"
          stroke="#C2479B"
          strokeWidth="2"
        />
        <path
          ref={strandRightRef}
          d="M-40,260 C260,410 560,640 900,520 C1140,435 1280,580 1480,720"
          fill="none"
          stroke="#E9DDF2"
          strokeWidth="1.25"
          strokeOpacity="0.65"
        />
      </svg>

      {/* Rising aromatherapy steam wisps */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 flex items-end justify-around opacity-40"
        aria-hidden="true"
      >
        {[0, 0.7, 1.4, 2.1, 0.35].map((delay, idx) => (
          <svg
            key={idx}
            viewBox="0 0 40 160"
            className="w-10 h-40 spa-steam-line"
            style={{ animationDelay: `${delay}s` }}
          >
            <path
              d="M20,155 C6,120 34,92 20,62 C8,34 28,18 20,4"
              fill="none"
              stroke="#E9DDF2"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        ))}
      </div>

      {/* Floating orchid & lilac petals */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {PETALS.map((petal, idx) => (
          <svg
            key={idx}
            viewBox="0 0 28 28"
            className="spa-petal absolute w-7 h-7"
            style={{
              left: petal.left,
              bottom: petal.bottom,
              animationDelay: petal.delay,
              transform: `scale(${petal.scale})`,
            }}
          >
            <path
              d="M14,2 C21,7 24,16 14,26 C4,16 7,7 14,2 Z"
              fill={petal.color}
              fillOpacity="0.65"
            />
          </svg>
        ))}
      </div>

      {/* Snip shimmer burst */}
      <div
        ref={sparkRef}
        className="pointer-events-none absolute z-20 -translate-x-10 -translate-y-16"
        aria-hidden="true"
      >
        <svg viewBox="0 0 80 80" className="w-20 h-20">
          <path
            d="M40,6 L44,36 L74,40 L44,44 L40,74 L36,44 L6,40 L36,36 Z"
            fill="#E9DDF2"
            fillOpacity="0.9"
          />
        </svg>
      </div>

      {/* Primary moving salon shears */}
      <div
        ref={scissorsWrapRef}
        className="pointer-events-none absolute z-20 drop-shadow-[0_12px_28px_rgba(194,71,155,0.45)]"
        aria-hidden="true"
      >
        <ScissorsArtwork topRef={bladeTopRef} bottomRef={bladeBottomRef} size="lg" />
      </div>

      {/* Secondary accent shears */}
      <div
        ref={scissorsAccentRef}
        className="pointer-events-none absolute z-20 drop-shadow-[0_8px_20px_rgba(233,221,242,0.3)]"
        aria-hidden="true"
      >
        <ScissorsArtwork topRef={accentTopRef} bottomRef={accentBottomRef} size="md" />
      </div>

      {/* Center spa crest & brand unveiling */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 gap-4 max-w-2xl">
        {/* Minimalist Lotus / Spa Emblem */}
        <svg
          ref={lotusRef}
          viewBox="0 0 120 72"
          className="w-20 h-12 text-pale-lilac"
          aria-hidden="true"
        >
          <path
            d="M60,8 C72,22 76,40 60,58 C44,40 48,22 60,8 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M60,58 C42,56 26,44 20,26 C36,28 50,40 60,58 Z"
            fill="none"
            stroke="#C2479B"
            strokeWidth="1.4"
          />
          <path
            d="M60,58 C78,56 94,44 100,26 C84,28 70,40 60,58 Z"
            fill="none"
            stroke="#C2479B"
            strokeWidth="1.4"
          />
          <path
            d="M36,64 Q60,58 84,64"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
        </svg>

        <div ref={brandRef} className="flex flex-col items-center gap-3">
          <span className="font-display text-[36px] sm:text-[48px] md:text-[60px] leading-[1.06] tracking-tight text-pure-white">
            {SALON_INFO.brandName}
          </span>
          <div
            ref={ruleRef}
            className="h-px w-48 bg-gradient-to-r from-transparent via-orchid to-transparent"
          />
        </div>

        <p
          ref={subtitleRef}
          className="font-label text-label-sm uppercase tracking-[0.22em] text-pale-lilac"
        >
          Hair in Motion · Spa Sanctuary · Mysuru
        </p>
      </div>

      {/* Skip control so visitors can jump right in */}
      <button
        type="button"
        onClick={finishIntro}
        className="absolute bottom-6 right-6 z-30 rounded-full border border-outline-strong/70 bg-deep-aubergine/80 px-5 py-2 font-label text-label-sm text-pale-lilac hover:text-pure-white hover:border-pure-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
      >
        Skip intro
      </button>
    </div>
  );
}

interface ScissorsArtworkProps {
  topRef: React.RefObject<SVGGElement | null>;
  bottomRef: React.RefObject<SVGGElement | null>;
  size: 'lg' | 'md';
}

function ScissorsArtwork({ topRef, bottomRef, size }: ScissorsArtworkProps) {
  const gradId = size === 'lg' ? 'bladeChromeLg' : 'bladeChromeMd';
  const dimensions = size === 'lg' ? 'w-44 h-28 md:w-56 md:h-36' : 'w-32 h-20 md:w-40 md:h-24';

  return (
    <svg viewBox="0 0 180 100" className={dimensions} fill="none">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#C9CCD6" />
          <stop offset="100%" stopColor="#876E93" />
        </linearGradient>
      </defs>

      {/* Top blade + upper handle */}
      <g ref={topRef}>
        <path
          d="M62,50 L172,44 C174,44 175,46 173,47 L62,53 Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M62,50 L36,36 C33,34 31,32 32,29"
          stroke={`url(#${gradId})`}
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <circle
          cx="22"
          cy="25"
          r="11.5"
          stroke={`url(#${gradId})`}
          strokeWidth="3.8"
        />
      </g>

      {/* Bottom blade + lower handle + tang */}
      <g ref={bottomRef}>
        <path
          d="M62,50 L172,56 C174,56 175,54 173,53 L62,47 Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M62,50 L36,64 C33,66 31,68 32,71"
          stroke={`url(#${gradId})`}
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <circle
          cx="22"
          cy="75"
          r="11.5"
          stroke={`url(#${gradId})`}
          strokeWidth="3.8"
        />
        <path
          d="M12,79 C6,81 4,84 5,87"
          stroke={`url(#${gradId})`}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </g>

      {/* Orchid jewel pivot screw */}
      <circle cx="62" cy="50" r="5" fill="#C2479B" stroke="#FFFFFF" strokeWidth="1.2" />
      <circle cx="62" cy="50" r="1.8" fill="#24102F" />
    </svg>
  );
}
