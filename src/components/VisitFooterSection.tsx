import { motion } from 'framer-motion';
import { Calendar, ExternalLink, MapPin } from 'lucide-react';
import { KineticHeading } from './KineticHeading';
import { SALON_INFO } from '../data/spaData';

interface VisitFooterSectionProps {
  onNavigate: (hash: string) => void;
}

export function VisitFooterSection({ onNavigate }: VisitFooterSectionProps) {
  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    onNavigate(hash);
  };

  return (
    <>
      <section id="visit" className="bg-surface text-on-surface py-section-y">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 rounded-xl bg-surface-container border border-outline-strong p-8 flex flex-col gap-4 hover:shadow-lg transition-shadow duration-300"
          >
            <div className="flex items-center gap-2 text-secondary">
              <MapPin className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase">
                Chamrajpura · Mysuru
              </span>
            </div>
            <h3 className="font-headline text-headline-md text-on-surface">
              Find Us Near Jagan Mohan Palace
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              {SALON_INFO.address}
            </p>
            <a
              href={SALON_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-label text-label-lg text-secondary hover:text-primary transition-colors duration-state-change w-fit"
            >
              <span>Open in Google Maps</span>
              <ExternalLink
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase text-secondary">
                Visit {SALON_INFO.brandName}
              </span>
              <KineticHeading
                as="h2"
                text="Hours & Contact"
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1 border-t border-outline pt-4">
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  Opening Hours
                </span>
                <p className="font-body text-body-lg text-on-surface">
                  {SALON_INFO.hours}
                </p>
              </div>
              <div className="flex flex-col gap-2 border-t border-outline pt-4">
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  Phone &amp; WhatsApp
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={SALON_INFO.phoneHref}
                    className="font-body text-body-lg text-on-surface hover:text-secondary transition-colors duration-state-change tabular-nums w-fit"
                  >
                    {SALON_INFO.phoneDisplay}
                  </a>
                  <motion.a
                    href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(`Hello ${SALON_INFO.brandName}, I would like to inquire about an appointment.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with Royal Beautician Spa on WhatsApp"
                    title="Chat on WhatsApp"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#25D366] text-pure-white shadow-sm hover:brightness-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary shrink-0"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 fill-current"
                      aria-hidden="true"
                    >
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.49.24.58.82 2 .89 2.14.07.15.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
                    </svg>
                  </motion.a>
                </div>
              </div>
              <div className="flex flex-col gap-1 border-t border-outline pt-4 sm:col-span-2">
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  Instagram
                </span>
                <p className="font-body text-body-lg text-on-surface">
                  {SALON_INFO.instagramHandle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-deep-aubergine text-pale-lilac border-t border-outline-strong">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <a
              href="#hero"
              onClick={(e) => handleJump(e, '#hero')}
              className="font-display text-title-lg text-pure-white hover:text-pale-lilac transition-colors"
            >
              {SALON_INFO.brandName}
            </a>
            <span className="font-body text-body-md text-pale-lilac/80">
              Chamrajpura, Mysuru · Hair in Motion &amp; Spa Rituals
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-label text-label-sm">
            <a
              href="#services"
              onClick={(e) => handleJump(e, '#services')}
              className="nav-silk-link hover:text-pure-white transition-colors duration-state-change whitespace-nowrap"
            >
              Services
            </a>
            <a
              href="#transformations"
              onClick={(e) => handleJump(e, '#transformations')}
              className="nav-silk-link hover:text-pure-white transition-colors duration-state-change whitespace-nowrap"
            >
              Transformations
            </a>
            <a
              href="#colour-studio"
              onClick={(e) => handleJump(e, '#colour-studio')}
              className="nav-silk-link hover:text-pure-white transition-colors duration-state-change whitespace-nowrap"
            >
              Colour Studio
            </a>
            <a
              href="#booking"
              onClick={(e) => handleJump(e, '#booking')}
              className="nav-silk-link hover:text-pure-white transition-colors duration-state-change whitespace-nowrap"
            >
              Book
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Floating Book Pill */}
      <motion.a
        href="#booking"
        whileTap={{ scale: 0.94 }}
        onClick={(e) => handleJump(e, '#booking')}
        className="md:hidden fixed bottom-4 right-4 z-40 inline-flex items-center gap-1.5 rounded-full bg-secondary text-on-secondary px-6 py-2.5 min-h-[44px] font-label text-label-lg border border-pure-white shadow-md hover:bg-orchid transition-colors duration-state-change"
      >
        <Calendar className="w-4 h-4" aria-hidden="true" />
        <span>Book</span>
      </motion.a>
    </>
  );
}
