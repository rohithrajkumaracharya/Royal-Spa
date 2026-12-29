import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Droplets, Flame, Sparkles, Wind } from 'lucide-react';
import { RippleButton } from './RippleButton';
import { ResilientImage } from './ResilientImage';

const SANCTUARY_IMG = '/src/assets/images/walkthrough_sanctuary_1798524008598.jpg';
const HAIR_MOTION_IMG = '/src/assets/images/walkthrough_hair_motion_1798524008222.jpg';
const RITUAL_TABLE_IMG = '/src/assets/images/walkthrough_ritual_table_1798524009497.jpg';

const CHAPTERS = [
  { id: 0, label: '01 / The Sanctuary', stop: 0.08 },
  { id: 1, label: '02 / Hair in Motion', stop: 0.39 },
  { id: 2, label: '03 / The Layers', stop: 0.69 },
  { id: 3, label: '04 / Your Chair', stop: 0.94 },
] as const;

interface RitualLayer {
  id: string;
  title: string;
  detail: string;
  icon: typeof Flame;
  accent: string;
  initialPos: { x: number; y: number; rotate: number };
  explodedPos: { x: number; y: number; rotate: number };
  positionClass: string;
}

const RITUAL_LAYERS: RitualLayer[] = [
  {
    id: 'basalt',
    title: 'Heated Basalt',
    detail: 'Smooth volcanic stones melt deep muscle fatigue.',
    icon: Flame,
    accent: 'text-amber-300',
    initialPos: { x: 40, y: 30, rotate: 0 },
    explodedPos: { x: -165, y: -115, rotate: -6 },
    positionClass: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
  },
  {
    id: 'oils',
    title: 'Botanical Oils',
    detail: 'Warm aromatic blends tailored to quiet the senses.',
    icon: Droplets,
    accent: 'text-orchid',
    initialPos: { x: -30, y: 20, rotate: 0 },
    explodedPos: { x: 170, y: -105, rotate: 7 },
    positionClass: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
  },
  {
    id: 'silk',
    title: 'Silk-Gloss Care',
    detail: 'Mirror-shine nourishment built for effortless bounce.',
    icon: Sparkles,
    accent: 'text-pale-lilac',
    initialPos: { x: 25, y: -25, rotate: 0 },
    explodedPos: { x: -185, y: 85, rotate: -5 },
    positionClass: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
  },
  {
    id: 'steam',
    title: 'Warm Steam Mist',
    detail: 'Gentle herbal steam opens pores and softens strands.',
    icon: Wind,
    accent: 'text-sky-200',
    initialPos: { x: -35, y: -20, rotate: 0 },
    explodedPos: { x: 175, y: 92, rotate: 5 },
    positionClass: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
  },
];

interface ScrollWalkthroughProps {
  onNavigate: (hash: string) => void;
}

export function ScrollWalkthrough({ onNavigate }: ScrollWalkthroughProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeLayerId, setActiveLayerId] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
    restDelta: 0.001,
  });

  // Track active chapter label cleanly from scroll progress
  useEffect(() => {
    return smoothProgress.on('change', (v) => {
      if (v < 0.27) setActiveChapter(0);
      else if (v < 0.55) setActiveChapter(1);
      else if (v < 0.83) setActiveChapter(2);
      else setActiveChapter(3);
    });
  }, [smoothProgress]);

  // --- Camera / Scene Opacities & Transforms ---
  // Scene 01: The Sanctuary (0 -> 0.30)
  const s1Opacity = useTransform(smoothProgress, [0, 0.22, 0.32], [1, 1, 0]);
  const s1Scale = useTransform(smoothProgress, [0, 0.32], [1.02, 1.18]);
  const s1X = useTransform(smoothProgress, [0, 0.32], ['0%', '-3.5%']);
  const s1TextY = useTransform(smoothProgress, [0, 0.22, 0.31], [0, -10, -48]);
  const s1TextOpacity = useTransform(smoothProgress, [0, 0.2, 0.28], [1, 1, 0]);

  // Scene 02: Hair in Motion (0.24 -> 0.58)
  const s2Opacity = useTransform(
    smoothProgress,
    [0.24, 0.32, 0.49, 0.58],
    [0, 1, 1, 0]
  );
  const s2Scale = useTransform(smoothProgress, [0.24, 0.58], [1.18, 1.0]);
  const s2X = useTransform(smoothProgress, [0.24, 0.58], ['4%', '-3%']);
  const s2TextY = useTransform(smoothProgress, [0.27, 0.34, 0.49, 0.56], [42, 0, -6, -40]);
  const s2TextOpacity = useTransform(
    smoothProgress,
    [0.27, 0.34, 0.48, 0.55],
    [0, 1, 1, 0]
  );
  const s2GlowX = useTransform(smoothProgress, [0.25, 0.56], ['-30%', '45%']);

  // Scene 03: The Layers — Exploded Spa Composition (0.52 -> 0.85)
  const s3Opacity = useTransform(
    smoothProgress,
    [0.51, 0.58, 0.78, 0.86],
    [0, 1, 1, 0]
  );
  const s3BgScale = useTransform(smoothProgress, [0.51, 0.86], [1.14, 1.04]);
  const s3CardScale = useTransform(smoothProgress, [0.54, 0.68, 0.82], [0.86, 1.0, 0.94]);
  const s3CardTilt = useTransform(smoothProgress, [0.54, 0.7, 0.84], [-4, 0, 3]);
  const s3TextOpacity = useTransform(
    smoothProgress,
    [0.54, 0.61, 0.77, 0.84],
    [0, 1, 1, 0]
  );
  const s3TextY = useTransform(smoothProgress, [0.54, 0.61, 0.77, 0.84], [32, 0, 0, -28]);

  // Exploded layer scatter progress (0 = tucked together, 1 = floated wide)
  const explodeT = useTransform(smoothProgress, [0.56, 0.69, 0.79, 0.86], [0, 1, 1, 0.2]);

  // Floating salon shears parting subtly with scroll in Scene 03
  const shearsTopRot = useTransform(smoothProgress, [0.56, 0.69, 0.82], [-6, -24, -4]);
  const shearsBotRot = useTransform(smoothProgress, [0.56, 0.69, 0.82], [6, 24, 4]);
  const shearsY = useTransform(smoothProgress, [0.56, 0.72, 0.85], [30, -18, -50]);

  // Scene 04: Your Chair Awaits (0.80 -> 1.00)
  const s4Opacity = useTransform(smoothProgress, [0.79, 0.88, 1], [0, 1, 1]);
  const s4Scale = useTransform(smoothProgress, [0.79, 1], [1.16, 1.0]);
  const s4TextY = useTransform(smoothProgress, [0.81, 0.9, 1], [36, 0, 0]);
  const s4TextOpacity = useTransform(smoothProgress, [0.81, 0.89, 1], [0, 1, 1]);

  // Jump smoothly to any chapter inside the walkthrough
  const jumpToChapter = (stop: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight + 64);
    window.scrollTo({
      top: docTop + scrollable * stop,
      behavior: 'smooth',
    });
  };

  if (reducedMotion) {
    return (
      <section
        id="walkthrough"
        className="bg-deep-aubergine text-pure-white py-16 px-4 md:px-8 border-b border-outline-strong"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <ResilientImage
              src={SANCTUARY_IMG}
              alt="Royal Beautician Spa interior sanctuary in Mysuru"
              className="w-full aspect-video object-cover rounded-xl"
            />
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-pale-lilac">
                01 / The Sanctuary
              </span>
              <h2 className="font-display text-headline-lg text-pure-white">
                Step inside the calm.
              </h2>
              <p className="font-body text-body-lg text-pale-lilac">
                Lilac-plum arches, warm amber candlelight, and quiet rituals in
                the heart of Chamrajpura.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="flex flex-col gap-3 order-2 lg:order-1">
              <span className="font-label text-label-sm uppercase text-pale-lilac">
                02 / The Layers
              </span>
              <h2 className="font-display text-headline-lg text-pure-white">
                Warm basalt, oils &amp; silk-gloss care.
              </h2>
              <p className="font-body text-body-lg text-pale-lilac">
                Every session combines heated volcanic stones, aromatic
                botanical oils, gentle steam, and precision styling.
              </p>
            </div>
            <ResilientImage
              src={RITUAL_TABLE_IMG}
              alt="Heated basalt stones, botanical oils, and linen towel"
              className="w-full aspect-video object-cover rounded-xl order-1 lg:order-2"
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      id="walkthrough"
      className="relative h-[380vh] bg-deep-aubergine text-pure-white border-b border-outline-strong"
      aria-label="Interactive scroll walkthrough of Royal Beautician Spa"
    >
      {/* Sticky Full-Viewport Cinematic Stage */}
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full overflow-hidden bg-deep-aubergine">
        {/* === SCENE 01: THE SANCTUARY === */}
        <motion.div
          style={{ opacity: s1Opacity }}
          className="absolute inset-0 pointer-events-none"
        >
          <motion.div
            style={{ scale: s1Scale, x: s1X }}
            className="w-full h-full will-change-transform"
          >
            <ResilientImage
              src={SANCTUARY_IMG}
              alt="Royal Beautician Spa interior sanctuary with plum arches and warm candlelight"
              fallbackLabel="The Sanctuary"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div
            className="absolute inset-0 bg-gradient-to-t from-deep-aubergine/90 via-deep-aubergine/25 to-deep-aubergine/40"
            aria-hidden="true"
          />
          <motion.div
            style={{ y: s1TextY, opacity: s1TextOpacity }}
            className="absolute bottom-24 left-6 md:left-14 max-w-2xl flex flex-col gap-3"
          >
            <span className="font-label text-label-sm uppercase tracking-[0.2em] text-pale-lilac">
              Chamrajpura, Mysuru · Take 01
            </span>
            <h2 className="font-display text-[42px] leading-[44px] sm:text-[64px] sm:leading-[66px] md:text-[82px] md:leading-[82px] font-semibold tracking-tight text-pure-white text-balance">
              Step Inside
              <br />
              The Calm.
            </h2>
            <p className="font-body text-body-lg text-pale-lilac/90 max-w-md">
              Scroll to walk through. The camera never cuts.
            </p>
          </motion.div>
        </motion.div>

        {/* === SCENE 02: HAIR IN MOTION === */}
        <motion.div
          style={{ opacity: s2Opacity }}
          className="absolute inset-0 pointer-events-none"
        >
          <motion.div
            style={{ scale: s2Scale, x: s2X }}
            className="w-full h-full will-change-transform"
          >
            <ResilientImage
              src={HAIR_MOTION_IMG}
              alt="Silky dark plum hair billowing in slow motion"
              fallbackLabel="Hair in Motion"
              className="w-full h-full object-cover object-right"
            />
          </motion.div>

          {/* Moving orchid light-sweep across the strands */}
          <motion.div
            style={{ x: s2GlowX }}
            className="pointer-events-none absolute inset-y-0 left-1/3 w-1/2 bg-gradient-to-r from-transparent via-orchid/25 to-transparent blur-3xl mix-blend-screen"
            aria-hidden="true"
          />

          <div
            className="absolute inset-0 bg-gradient-to-r from-deep-aubergine/92 via-deep-aubergine/45 to-transparent"
            aria-hidden="true"
          />

          <motion.div
            style={{ y: s2TextY, opacity: s2TextOpacity }}
            className="absolute left-6 md:left-14 top-1/2 -translate-y-1/2 max-w-xl flex flex-col gap-4"
          >
            <span className="font-label text-label-sm uppercase tracking-[0.2em] text-orchid">
              Take 02 · Movement &amp; Gloss
            </span>
            <h2 className="font-display text-[38px] leading-[42px] sm:text-[58px] sm:leading-[60px] md:text-[72px] md:leading-[74px] font-semibold text-pure-white text-balance">
              Every Strand
              <br />
              Catches Light.
            </h2>
            <p className="font-body text-body-lg text-pale-lilac/90 max-w-md">
              Rich aubergine, orchid rose, and caramel honey tones layered for
              radiant natural movement.
            </p>
          </motion.div>
        </motion.div>

        {/* === SCENE 03: THE LAYERS (Cafe Polidori-style exploded view!) === */}
        <motion.div
          style={{ opacity: s3Opacity }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {/* Soft dimmed backdrop photo */}
          <motion.div
            style={{ scale: s3BgScale }}
            className="pointer-events-none absolute inset-0"
          >
            <ResilientImage
              src={RITUAL_TABLE_IMG}
              alt="Spa ritual table with stones, botanical oils, and lilac linen"
              fallbackLabel="Ritual Layers"
              className="w-full h-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-radial from-deep-aubergine/35 via-deep-aubergine/80 to-deep-aubergine/95" />
          </motion.div>

          {/* Center floating ritual plate + exploding surrounding cards */}
          <div className="relative z-10 w-full max-w-5xl h-[460px] md:h-[520px] flex items-center justify-center px-4">
            {/* Subtle concentric orbit rings */}
            <div
              className="pointer-events-none absolute w-72 h-72 md:w-[440px] md:h-[440px] rounded-full border border-pale-lilac/15"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute w-96 h-96 md:w-[580px] md:h-[580px] rounded-full border border-orchid/15 border-dashed"
              aria-hidden="true"
            />

            {/* Floating Chrome Shears peeking behind the centerpiece */}
            <motion.div
              style={{ y: shearsY }}
              className="pointer-events-none absolute -top-2 right-[12%] md:right-[18%] opacity-75 hidden sm:block"
              aria-hidden="true"
            >
              <svg viewBox="0 0 180 100" className="w-36 h-20" fill="none">
                <motion.g
                  style={{ rotate: shearsTopRot, transformOrigin: '62px 50px' }}
                >
                  <path
                    d="M62,50 L170,45 C172,45 173,47 171,48 L62,53 Z"
                    fill="#E9DDF2"
                  />
                  <circle cx="22" cy="25" r="11" stroke="#E9DDF2" strokeWidth="3" />
                </motion.g>
                <motion.g
                  style={{ rotate: shearsBotRot, transformOrigin: '62px 50px' }}
                >
                  <path
                    d="M62,50 L170,55 C172,55 173,53 171,52 L62,47 Z"
                    fill="#C9CCD6"
                  />
                  <circle cx="22" cy="75" r="11" stroke="#C9CCD6" strokeWidth="3" />
                </motion.g>
                <circle cx="62" cy="50" r="4.5" fill="#C2479B" />
              </svg>
            </motion.div>

            {/* Centerpiece Ritual Frame */}
            <motion.div
              style={{ scale: s3CardScale, rotate: s3CardTilt }}
              className="relative z-10 w-64 sm:w-80 md:w-[390px] aspect-[16/10] rounded-2xl overflow-hidden border border-pale-lilac/35 shadow-[0_32px_70px_rgba(0,0,0,0.65)]"
            >
              <ResilientImage
                src={RITUAL_TABLE_IMG}
                alt="Signature Royal Beautician Spa ritual essentials"
                fallbackLabel="Signature Ritual"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Desktop/Tablet Exploded Interactive Floating Layer Cards */}
            <div className="hidden md:block">
              {RITUAL_LAYERS.map((layer) => (
                <ExplodedLayerCard
                  key={layer.id}
                  layer={layer}
                  progress={explodeT}
                  isActive={activeLayerId === layer.id}
                  onSelect={() =>
                    setActiveLayerId((curr) =>
                      curr === layer.id ? null : layer.id
                    )
                  }
                />
              ))}
            </div>
          </div>

          {/* Mobile compact ritual tags under centerpiece */}
          <div className="md:hidden absolute bottom-28 inset-x-4 flex flex-wrap justify-center gap-2 z-20">
            {RITUAL_LAYERS.map((layer) => {
              const Icon = layer.icon;
              return (
                <span
                  key={layer.id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-deep-aubergine/85 border border-pale-lilac/30 px-3 py-1.5 font-label text-label-sm text-pure-white backdrop-blur-md"
                >
                  <Icon className={`w-3.5 h-3.5 ${layer.accent}`} aria-hidden="true" />
                  {layer.title}
                </span>
              );
            })}
          </div>

          {/* Bottom-left editorial title matching the exploded demo vibe */}
          <motion.div
            style={{ opacity: s3TextOpacity, y: s3TextY }}
            className="pointer-events-none absolute bottom-20 md:bottom-24 left-6 md:left-14 max-w-md z-20"
          >
            <h2 className="font-display text-[36px] leading-[40px] md:text-[54px] md:leading-[56px] text-pure-white">
              The layers.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-pale-lilac/90 mt-1">
              Heated basalt, botanical oils, silk-gloss care, and warm steam.
              <span className="hidden md:inline"> Hover or tap any card to inspect.</span>
            </p>
          </motion.div>
        </motion.div>

        {/* === SCENE 04: YOUR CHAIR AWAITS === */}
        <motion.div
          style={{ opacity: s4Opacity }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <motion.div
            style={{ scale: s4Scale }}
            className="pointer-events-none absolute inset-0"
          >
            <ResilientImage
              src={SANCTUARY_IMG}
              alt="Royal Beautician Spa illuminated arches awaiting your visit"
              fallbackLabel="Your Chair Awaits"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-deep-aubergine/65 backdrop-blur-[2px]" />
          </motion.div>

          <motion.div
            style={{ y: s4TextY, opacity: s4TextOpacity }}
            className="relative z-10 text-center max-w-2xl px-6 flex flex-col items-center gap-5"
          >
            <span className="font-label text-label-sm uppercase tracking-[0.22em] text-pale-lilac">
              Take 04 · Mysuru
            </span>
            <h2 className="font-display text-[40px] leading-[44px] sm:text-[60px] sm:leading-[64px] md:text-[74px] md:leading-[76px] text-pure-white text-balance">
              Your Chair Awaits.
            </h2>
            <p className="font-body text-body-lg text-pale-lilac/90 max-w-lg">
              Ready to explore our full ritual menu, live transformations, and
              bespoke colour palette?
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <RippleButton
                onClick={() => onNavigate('#services')}
                className="rounded-full bg-secondary text-on-secondary px-8 py-3.5 font-label text-label-lg hover:bg-orchid transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white whitespace-nowrap"
              >
                Explore Menu
              </RippleButton>
              <RippleButton
                onClick={() => onNavigate('#booking')}
                className="rounded-full border border-pale-lilac/70 bg-deep-aubergine/50 text-pure-white px-8 py-3.5 font-label text-label-lg hover:bg-pure-white/15 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white whitespace-nowrap"
              >
                Book Now
              </RippleButton>
            </div>
          </motion.div>
        </motion.div>

        {/* === SLEEK BOTTOM CHAPTER PROGRESS SCRUBBER === */}
        <div className="absolute bottom-5 inset-x-6 md:inset-x-14 z-30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <span className="font-label text-label-sm uppercase tracking-[0.14em] text-pure-white whitespace-nowrap min-w-[165px]">
              {CHAPTERS[activeChapter].label}
            </span>
            <div className="relative h-[2px] flex-1 bg-pure-white/25 rounded-full overflow-hidden">
              <motion.div
                style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
                className="h-full bg-gradient-to-r from-orchid via-pale-lilac to-pure-white"
              />
            </div>
          </div>

          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Walkthrough scenes"
          >
            {CHAPTERS.map((ch) => {
              const isCurrent = ch.id === activeChapter;
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Jump to ${ch.label}`}
                  onClick={() => jumpToChapter(ch.stop)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white ${
                    isCurrent
                      ? 'w-7 bg-orchid'
                      : 'w-2 bg-pure-white/40 hover:bg-pure-white/80'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

interface ExplodedLayerCardProps {
  layer: RitualLayer;
  progress: ReturnType<typeof useTransform<number, number>>;
  isActive: boolean;
  onSelect: () => void;
}

function ExplodedLayerCard({
  layer,
  progress,
  isActive,
  onSelect,
}: ExplodedLayerCardProps) {
  const x = useTransform(
    progress,
    [0, 1],
    [layer.initialPos.x, layer.explodedPos.x]
  );
  const y = useTransform(
    progress,
    [0, 1],
    [layer.initialPos.y, layer.explodedPos.y]
  );
  const rotate = useTransform(
    progress,
    [0, 1],
    [layer.initialPos.rotate, layer.explodedPos.rotate]
  );
  const opacity = useTransform(progress, [0, 0.25, 1], [0, 0.95, 1]);
  const scale = useTransform(progress, [0, 1], [0.75, 1]);

  const Icon = layer.icon;

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      style={{ x, y, rotate, opacity, scale }}
      whileHover={{ scale: 1.08, rotate: 0, zIndex: 30 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={`absolute z-20 ${layer.positionClass} w-52 text-left rounded-xl border p-4 backdrop-blur-md shadow-xl cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white ${
        isActive
          ? 'bg-secondary/90 border-pure-white'
          : 'bg-deep-aubergine/82 border-pale-lilac/35 hover:border-orchid'
      }`}
    >
      <div className="flex items-center gap-2 mb-1.5">
        <Icon className={`w-4 h-4 shrink-0 ${layer.accent}`} aria-hidden="true" />
        <span className="font-title text-title-md text-pure-white whitespace-nowrap">
          {layer.title}
        </span>
      </div>
      <p className="font-body text-[13px] leading-[18px] text-pale-lilac/90">
        {layer.detail}
      </p>
    </motion.button>
  );
}
