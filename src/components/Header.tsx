import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { MagneticAnchor } from './MagneticButton';
import { ScrollProgressSilk } from './ScrollProgressSilk';
import { SALON_INFO } from '../data/spaData';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#transformations', label: 'Transformations' },
  { href: '#colour-studio', label: 'Colour Studio' },
  { href: '#stylists', label: 'Stylists' },
  { href: '#visit', label: 'Visit Us' },
] as const;

const MOBILE_NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#transformations', label: 'Transformations' },
  { href: '#colour-studio', label: 'Colour Studio' },
  { href: '#stylists', label: 'Stylists' },
  { href: '#offer', label: 'Opening Offer' },
  { href: '#visit', label: 'Visit Us' },
] as const;

interface HeaderProps {
  onNavigate: (hash: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-deep-aubergine/95 backdrop-blur-md border-b border-outline-strong/70">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="font-display text-title-md sm:text-title-lg md:text-headline-md text-on-primary tracking-tight whitespace-nowrap shrink-0 hover:text-pale-lilac transition-colors duration-200"
        >
          {SALON_INFO.brandName}
        </a>

        <nav
          className="hidden lg:flex items-center gap-8"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="nav-silk-link font-label text-label-lg text-pale-lilac hover:text-pure-white transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <MagneticAnchor
            href="#booking"
            onClick={(e) => handleLinkClick(e, '#booking')}
            className="shrink-0 inline-flex items-center justify-center rounded-full bg-secondary text-on-secondary px-4 md:px-6 py-2 font-label text-label-lg transition-colors duration-state-change hover:bg-orchid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white whitespace-nowrap"
          >
            Book Now
          </MagneticAnchor>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-strong text-on-primary hover:border-pure-white transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Scroll-linked silk progress bar */}
      <ScrollProgressSilk />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-deep-aubergine border-t border-outline-strong px-4 py-6"
          >
            <nav
              className="flex flex-col gap-4"
              aria-label="Mobile navigation"
            >
              {MOBILE_NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.24 }}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-label text-label-lg text-pale-lilac hover:text-pure-white py-1 transition-colors duration-state-change"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
