import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, useScroll, useTransform } from 'framer-motion';
import { KineticHeading } from './KineticHeading';
import { InteractiveLotus } from './InteractiveLotus';
import { RippleAnchor } from './RippleButton';
import { SALON_INFO } from '../data/spaData';

interface HeroStrandsProps {
  onNavigate: (hash: string) => void;
  introDone?: boolean;
}

export function HeroStrands({ onNavigate, introDone = true }: HeroStrandsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [showFallback, setShowFallback] = useState(false);

  // Scroll-linked multi-layer parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const canvasY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-16%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const heroEl = sectionRef.current;
    if (!canvas || !heroEl) return;

    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLowPower =
      (typeof navigator.hardwareConcurrency === 'number' &&
        navigator.hardwareConcurrency <= 4) ||
      window.innerWidth < 768;

    if (prefersReducedMotion) {
      setShowFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.LineBasicMaterial[] = [];

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, active: false };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.targetX = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.targetY = -(((clientY - rect.top) / rect.height) * 2 - 1);
      pointer.active = true;
    };

    const onPointerMove = (e: PointerEvent) => updatePointer(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    try {
      const scene = new THREE.Scene();
      const width = Math.max(1, canvas.clientWidth);
      const height = Math.max(1, canvas.clientHeight);
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 8;

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isLowPower,
      });
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, isLowPower ? 1.5 : 2)
      );
      renderer.setSize(width, height, false);

      const strandCount = isLowPower ? 18 : 34;
      const segments = isLowPower ? 32 : 56;
      const colors = [0xc2479b, 0xe9ddf2, 0xc9ccd6, 0xa32c81];

      interface StrandEntry {
        line: THREE.Line;
        geo: THREE.BufferGeometry;
        baseY: number;
        phase: number;
        speed: number;
      }

      const strands: StrandEntry[] = [];

      for (let i = 0; i < strandCount; i++) {
        const positions = new Float32Array((segments + 1) * 3);
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const mat = new THREE.LineBasicMaterial({
          color: colors[i % colors.length],
          transparent: true,
          opacity: i % 3 === 0 ? 0.55 : 0.3,
        });
        const line = new THREE.Line(geo, mat);
        scene.add(line);
        geometries.push(geo);
        materials.push(mat);
        strands.push({
          line,
          geo,
          baseY: (i / (strandCount - 1) - 0.5) * 6.5,
          phase: i * 0.35,
          speed: 0.6 + (i % 5) * 0.12,
        });
      }

      const onResize = () => {
        if (!renderer) return;
        const w = Math.max(1, canvas.clientWidth);
        const h = Math.max(1, canvas.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };

      heroEl.addEventListener('pointermove', onPointerMove);
      heroEl.addEventListener('touchmove', onTouchMove, { passive: true });
      heroEl.addEventListener('pointerleave', onPointerLeave);
      window.addEventListener('resize', onResize);

      let t = 0;
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        t += 0.015;
        pointer.x += (pointer.targetX - pointer.x) * 0.08;
        pointer.y += (pointer.targetY - pointer.y) * 0.08;

        const spreadX = 12;
        const px = pointer.x * 5;
        const py = pointer.y * 3;

        for (let s = 0; s < strands.length; s++) {
          const st = strands[s];
          const posAttr = st.geo.attributes.position as THREE.BufferAttribute;
          const pos = posAttr.array as Float32Array;
          for (let j = 0; j <= segments; j++) {
            const u = j / segments;
            const x = (u - 0.5) * spreadX;
            let y = st.baseY + Math.sin(u * 4 + t * st.speed + st.phase) * 0.45;
            if (pointer.active) {
              const dx = x - px;
              const dy = y - py;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < 2.6) {
                const push = (1 - dist / 2.6) * 1.15;
                y += (dy >= 0 ? 1 : -1) * push;
              }
            }
            const z = Math.cos(u * 3 + t + st.phase) * 0.4;
            pos[j * 3] = x;
            pos[j * 3 + 1] = y;
            pos[j * 3 + 2] = z;
          }
          posAttr.needsUpdate = true;
        }
        renderer?.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(rafId);
        heroEl.removeEventListener('pointermove', onPointerMove);
        heroEl.removeEventListener('touchmove', onTouchMove);
        heroEl.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('resize', onResize);
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        renderer?.dispose();
      };
    } catch {
      setShowFallback(true);
      return undefined;
    }
  }, []);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] bg-deep-aubergine text-on-primary flex items-center justify-center overflow-hidden px-4 md:px-8 py-16"
    >
      {/* Subtle radial sanctuary glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(194, 71, 155, 0.16) 0%, rgba(36, 16, 47, 0) 65%)',
        }}
        aria-hidden="true"
      />

      {/* Parallax Three.js strand layer */}
      <motion.div
        style={{ y: canvasY }}
        className="absolute inset-0 pointer-events-none"
      >
        <canvas
          ref={canvasRef}
          className={`w-full h-full block ${showFallback ? 'hidden' : ''}`}
          aria-hidden="true"
        />
      </motion.div>

      {showFallback && (
        <div
          className="absolute inset-0 pointer-events-none opacity-35"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 800"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <path
              d="M0,320 C360,180 720,480 1440,260"
              fill="none"
              stroke="#C2479B"
              strokeWidth="2"
            />
            <path
              d="M0,400 C420,260 880,540 1440,340"
              fill="none"
              stroke="#E9DDF2"
              strokeWidth="1"
            />
            <path
              d="M0,480 C340,340 820,620 1440,420"
              fill="none"
              stroke="#A32C81"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      )}

      {/* Parallax Foreground Editorial Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center gap-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={introDone ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <InteractiveLotus />
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-label text-label-sm uppercase text-pale-lilac"
        >
          {SALON_INFO.eyebrow}
        </motion.span>

        <KineticHeading
          as="h1"
          text={SALON_INFO.brandName}
          controlled
          active={introDone}
          delay={0.14}
          className="font-display text-display-lg-mobile md:text-display-lg text-pure-white text-balance"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="font-body text-body-lg text-pale-lilac max-w-2xl text-pretty"
        >
          {SALON_INFO.heroTagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.65, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-4 pt-2"
        >
          <RippleAnchor
            href="#booking"
            onClick={(e) => handleClick(e, '#booking')}
            className="inline-flex items-center justify-center rounded-full bg-secondary text-on-secondary px-8 py-4 font-label text-label-lg transition-colors duration-state-change hover:bg-orchid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white whitespace-nowrap"
          >
            Book Appointment
          </RippleAnchor>

          <RippleAnchor
            href="#walkthrough"
            onClick={(e) => handleClick(e, '#walkthrough')}
            className="inline-flex items-center justify-center rounded-full border border-outline-strong text-pure-white px-8 py-4 font-label text-label-lg transition-colors duration-state-change hover:bg-pure-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white whitespace-nowrap"
          >
            Start Walkthrough
          </RippleAnchor>
        </motion.div>
      </motion.div>

      {/* Playful subtle scroll cue */}
      <motion.a
        href="#walkthrough"
        onClick={(e) => handleClick(e, '#walkthrough')}
        initial={{ opacity: 0 }}
        animate={introDone ? { opacity: 1, y: [0, 6, 0] } : { opacity: 0 }}
        transition={{
          opacity: { delay: 0.7, duration: 0.5 },
          y: { delay: 0.9, duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.22em] text-pale-lilac/80 hover:text-pure-white transition-colors"
      >
        <span>Scroll to explore</span>
        <span className="w-[1px] h-6 bg-gradient-to-b from-pale-lilac to-transparent" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
