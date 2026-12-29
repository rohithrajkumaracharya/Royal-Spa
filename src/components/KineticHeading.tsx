import { motion } from 'framer-motion';

interface KineticHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
  /** If true, animates based on `active` prop instead of viewport intersection (ideal for hero synced with intro curtain) */
  controlled?: boolean;
  active?: boolean;
}

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function KineticHeading({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  controlled = false,
  active = true,
}: KineticHeadingProps) {
  const words = text.split(' ');
  const Tag = motion[as];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.065,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: {
      y: '112%',
      opacity: 0,
      rotate: 1.5,
    },
    visible: {
      y: '0%',
      opacity: 1,
      rotate: 0,
      transition: {
        duration: 0.68,
        ease: EDITORIAL_EASE,
      },
    },
  };

  if (controlled) {
    return (
      <Tag
        className={className}
        variants={containerVariants}
        initial="hidden"
        animate={active ? 'visible' : 'hidden'}
      >
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden align-top pb-[0.06em] -mb-[0.06em] mr-[0.26em] last:mr-0"
          >
            <motion.span className="inline-block origin-bottom-left" variants={wordVariants}>
              {word}
            </motion.span>
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-top pb-[0.06em] -mb-[0.06em] mr-[0.26em] last:mr-0"
        >
          <motion.span className="inline-block origin-bottom-left" variants={wordVariants}>
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
