import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgressSilk() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-secondary via-orchid to-pale-lilac"
      aria-hidden="true"
    />
  );
}
