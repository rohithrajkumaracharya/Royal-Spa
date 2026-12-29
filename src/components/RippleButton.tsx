import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

function useRipples() {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const addRipple = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.45;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev, { id, x, y, size }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 650);
  };

  return { ripples, addRipple };
}

interface RippleButtonProps {
  children: ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

export function RippleButton({
  children,
  onClick,
  className = '',
  type = 'button',
  ariaLabel,
}: RippleButtonProps) {
  const { ripples, addRipple } = useRipples();

  return (
    <motion.button
      type={type}
      aria-label={ariaLabel}
      whileTap={{ scale: 0.965 }}
      transition={{ type: 'spring', stiffness: 460, damping: 28 }}
      onClick={(e) => {
        addRipple(e);
        onClick?.(e);
      }}
      className={`relative overflow-hidden ${className}`}
    >
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ scale: 0, opacity: 0.45 }}
            animate={{ scale: 1, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute rounded-full bg-pure-white/50"
            style={{
              left: r.x,
              top: r.y,
              width: r.size,
              height: r.size,
            }}
            aria-hidden="true"
          />
        ))}
      </AnimatePresence>
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}

interface RippleAnchorProps {
  children: ReactNode;
  href: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
  target?: string;
  rel?: string;
}

export function RippleAnchor({
  children,
  href,
  onClick,
  className = '',
  target,
  rel,
}: RippleAnchorProps) {
  const { ripples, addRipple } = useRipples();

  return (
    <motion.a
      href={href}
      target={target}
      rel={rel}
      whileTap={{ scale: 0.965 }}
      transition={{ type: 'spring', stiffness: 460, damping: 28 }}
      onClick={(e) => {
        addRipple(e);
        onClick?.(e);
      }}
      className={`relative overflow-hidden ${className}`}
    >
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ scale: 0, opacity: 0.45 }}
            animate={{ scale: 1, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute rounded-full bg-pure-white/50"
            style={{
              left: r.x,
              top: r.y,
              width: r.size,
              height: r.size,
            }}
            aria-hidden="true"
          />
        ))}
      </AnimatePresence>
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.a>
  );
}
