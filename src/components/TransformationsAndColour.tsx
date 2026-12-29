import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { GripVertical } from 'lucide-react';
import {
  SHADES,
  TRANSFORMATION_IMAGES,
  type HairShade,
} from '../data/spaData';
import { ResilientImage } from './ResilientImage';
import { KineticHeading } from './KineticHeading';
import { RippleButton } from './RippleButton';

interface TransformationsAndColourProps {
  onBookShade: (shadeName: string) => void;
}

export function TransformationsAndColour({
  onBookShade,
}: TransformationsAndColourProps) {
  const [baPercent, setBaPercent] = useState(50);
  const [selectedShade, setSelectedShade] = useState<HairShade>(SHADES[0]);
  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  // Subtle counter-parallax between the two editorial columns
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const leftParallaxY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const rightParallaxY = useTransform(scrollYProgress, [0, 1], [44, -12]);

  // Preload all colour studio shade images on mount for instant switching
  useEffect(() => {
    SHADES.forEach((shade) => {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = shade.image;
    });
  }, []);

  const updateFromClientX = (clientX: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setBaPercent(Math.max(0, Math.min(100, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (draggingRef.current) {
      updateFromClientX(e.clientX);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setBaPercent((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setBaPercent((prev) => Math.min(100, prev + 5));
    }
  };

  return (
    <section
      ref={sectionRef}
      className="bg-surface-container-low text-on-surface py-section-y border-b border-outline overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* 3. Transformations: Draggable Before / After Slider */}
        <motion.div
          id="transformations"
          style={{ y: leftParallaxY }}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase text-secondary">
              Real Results
            </span>
            <KineticHeading
              as="h2"
              text="Transformations"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface"
            />
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              Drag the divider—or tap either side—to compare before and after
              silk-gloss treatment.
            </p>
          </div>

          <div
            ref={sliderRef}
            role="slider"
            tabIndex={0}
            aria-label="Before and after hair transformation slider"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(baPercent)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="ba-container relative w-full aspect-[3/4] max-w-md rounded-xl overflow-hidden border border-outline-strong bg-surface cursor-ew-resize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary shadow-lg"
          >
            {/* After Image (Base) */}
            <ResilientImage
              src={TRANSFORMATION_IMAGES.after}
              alt={TRANSFORMATION_IMAGES.afterAlt}
              fallbackLabel="After Silk-Gloss"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* Before Image (Clipped) */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - baPercent}% 0 0)` }}
            >
              <ResilientImage
                src={TRANSFORMATION_IMAGES.before}
                alt={TRANSFORMATION_IMAGES.beforeAlt}
                fallbackLabel="Before Treatment"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Labels */}
            <span className="absolute top-4 left-4 rounded-full bg-deep-aubergine/90 backdrop-blur-sm text-pure-white px-4 py-1 font-label text-label-sm uppercase pointer-events-none">
              Before
            </span>
            <span className="absolute top-4 right-4 rounded-full bg-secondary/95 backdrop-blur-sm text-on-secondary px-4 py-1 font-label text-label-sm uppercase pointer-events-none">
              After
            </span>

            {/* Divider & Handle */}
            <div
              className="absolute inset-y-0 -translate-x-1/2 w-0.5 bg-pure-white pointer-events-none"
              style={{ left: `${baPercent}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-pure-white border-2 border-secondary flex items-center justify-center text-on-surface shadow-md">
                <GripVertical className="w-4 h-4" aria-hidden="true" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* 4. Colour Studio: Interactive Shade Selector with Silk Wipe */}
        <motion.div
          id="colour-studio"
          style={{ y: rightParallaxY }}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase text-secondary">
              Interactive Palette
            </span>
            <KineticHeading
              as="h2"
              text="Colour Studio"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface"
            />
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              Tap a shade below to preview how each tone catches the light.
            </p>
          </div>

          <div className="relative w-full aspect-[3/4] max-w-md rounded-xl overflow-hidden border border-outline-strong bg-deep-aubergine shadow-lg">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={selectedShade.id}
                initial={{
                  clipPath: 'inset(0 100% 0 0)',
                  scale: 1.06,
                  opacity: 0.7,
                }}
                animate={{
                  clipPath: 'inset(0 0% 0 0)',
                  scale: 1,
                  opacity: 1,
                }}
                exit={{ opacity: 0.35, scale: 1.02 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <ResilientImage
                  src={selectedShade.image}
                  alt={selectedShade.alt}
                  fallbackLabel={selectedShade.name}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-4 left-4 right-4 z-10 rounded-lg bg-deep-aubergine/92 backdrop-blur-md p-4 flex items-center justify-between gap-4 border border-outline-strong/40">
              <div className="min-w-0">
                <span className="font-label text-label-sm uppercase text-pale-lilac block">
                  Selected Shade
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={selectedShade.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24 }}
                    className="font-headline text-title-lg text-pure-white block truncate"
                  >
                    {selectedShade.name}
                  </motion.span>
                </AnimatePresence>
              </div>
              <RippleButton
                onClick={() => onBookShade(selectedShade.name)}
                className="rounded-full bg-secondary text-on-secondary px-4 py-2 font-label text-label-sm hover:bg-orchid transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white whitespace-nowrap shrink-0"
              >
                Book Shade
              </RippleButton>
            </div>
          </div>

          {/* Shade Swatches with Shared-Element layoutId Ring */}
          <div
            className="flex flex-wrap items-center gap-3"
            role="radiogroup"
            aria-label="Choose hair colour shade"
          >
            {SHADES.map((shade) => {
              const active = selectedShade.id === shade.id;
              return (
                <motion.button
                  key={shade.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedShade(shade)}
                  className="relative inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 min-h-[44px] font-label text-label-lg text-on-surface border border-outline-strong/70 hover:border-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap"
                >
                  {active && (
                    <motion.span
                      layoutId="active-shade-ring"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="pointer-events-none absolute -inset-[1.5px] rounded-full border-2 border-secondary bg-surface-container-low/60"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`relative z-10 w-5 h-5 rounded-full border border-outline ${shade.swatchClass}`}
                    aria-hidden="true"
                  />
                  <span className="relative z-10">{shade.label}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
