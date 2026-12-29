import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart, X } from 'lucide-react';
import { SERVICES, type SpaService } from '../data/spaData';
import { ResilientImage } from './ResilientImage';
import { KineticHeading } from './KineticHeading';
import { RippleButton } from './RippleButton';

const FAVS_STORAGE_KEY = 'royal_beautician_spa_favorites_v1';

interface ServicesSectionProps {
  onBookService: (serviceName: string) => void;
}

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<SpaService | null>(
    null
  );
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(FAVS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [popId, setPopId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVS_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage failures
    }
  }, [favorites]);

  // Close spotlight modal on Escape key
  useEffect(() => {
    if (!selectedService) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedService]);

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setPopId(id);
    window.setTimeout(() => setPopId((curr) => (curr === id ? null : curr)), 450);
  };

  return (
    <section
      id="services"
      className="bg-surface text-on-surface py-section-y border-b border-outline overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-sm uppercase text-secondary">
            Curated Menu
          </span>
          <KineticHeading
            as="h2"
            text="Services in Motion"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
          />
        </div>
        <p className="font-body text-body-md text-on-surface-variant max-w-md">
          Select any service to morph into its full ritual spotlight, duration,
          and direct booking.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="services-snap flex md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 overflow-x-auto md:overflow-visible pb-4 items-stretch">
          {SERVICES.map((service, index) => {
            const isFav = favorites.includes(service.id);
            const isPopping = popId === service.id;

            return (
              <motion.article
                key={service.id}
                layoutId={`service-card-${service.id}`}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -5 }}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedService(service)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedService(service);
                  }
                }}
                className="group service-card-snap relative shrink-0 w-72 md:w-auto rounded-lg p-5 flex flex-col justify-between gap-4 cursor-pointer bg-surface-container-low border border-outline hover:bg-surface-container hover:border-outline-strong transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <div className="flex flex-col gap-2">
                  <div className="relative overflow-hidden rounded mb-1">
                    <motion.div
                      layoutId={`service-img-${service.id}`}
                      className="w-full h-44 overflow-hidden rounded"
                    >
                      <ResilientImage
                        src={service.image}
                        alt={service.alt}
                        fallbackLabel={service.shortName}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </motion.div>

                    {/* Heart-like favorite pop micro-interaction */}
                    <motion.button
                      type="button"
                      aria-label={
                        isFav
                          ? `Remove ${service.shortName} from favorites`
                          : `Save ${service.shortName} to favorites`
                      }
                      aria-pressed={isFav}
                      onClick={(e) => toggleFavorite(e, service.id)}
                      whileTap={{ scale: 0.8 }}
                      className="absolute top-2.5 right-2.5 inline-flex items-center justify-center w-9 h-9 rounded-full bg-pure-white/90 text-on-surface hover:bg-pure-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                    >
                      {isPopping && isFav && (
                        <motion.span
                          initial={{ scale: 0.6, opacity: 0.7 }}
                          animate={{ scale: 1.9, opacity: 0 }}
                          transition={{ duration: 0.45, ease: 'easeOut' }}
                          className="pointer-events-none absolute inset-0 rounded-full border-2 border-orchid"
                        />
                      )}
                      <motion.span
                        animate={
                          isPopping && isFav
                            ? { scale: [1, 1.38, 0.92, 1] }
                            : { scale: 1 }
                        }
                        transition={{ duration: 0.38 }}
                      >
                        <Heart
                          className={`w-4 h-4 transition-colors duration-150 ${
                            isFav
                              ? 'fill-secondary text-secondary'
                              : 'text-on-surface-variant'
                          }`}
                          aria-hidden="true"
                        />
                      </motion.span>
                    </motion.button>
                  </div>

                  <span className="font-label text-label-sm uppercase text-secondary tabular-nums whitespace-nowrap">
                    {service.price}
                  </span>
                  <motion.h3
                    layoutId={`service-title-${service.id}`}
                    className="font-headline text-[22px] leading-[28px] font-medium text-on-surface text-balance"
                  >
                    {service.shortName}
                  </motion.h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {service.shortDesc}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface whitespace-nowrap">
                  <span>View details</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Shared-Element / View Transition Spotlight Modal */}
      <AnimatePresence>
        {selectedService && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedService.name} details`}
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-deep-aubergine/75 backdrop-blur-sm"
            />

            {/* Morphing card */}
            <motion.div
              layoutId={`service-card-${selectedService.id}`}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="relative z-10 w-full max-w-3xl rounded-2xl bg-surface border border-outline-strong overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-2xl"
            >
              <motion.div
                layoutId={`service-img-${selectedService.id}`}
                className="md:col-span-5 h-64 md:h-auto min-h-[260px] overflow-hidden"
              >
                <ResilientImage
                  src={selectedService.image}
                  alt={selectedService.alt}
                  fallbackLabel={selectedService.name}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-label text-label-sm uppercase text-secondary tabular-nums">
                      {selectedService.price} · {selectedService.duration}
                    </span>
                    <button
                      type="button"
                      aria-label="Close service details"
                      onClick={() => setSelectedService(null)}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-strong text-on-surface hover:bg-surface-container-low transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <motion.h3
                    layoutId={`service-title-${selectedService.id}`}
                    className="font-headline text-headline-md md:text-[34px] md:leading-[40px] text-on-surface"
                  >
                    {selectedService.name}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.14, duration: 0.35 }}
                    className="font-body text-body-lg text-on-surface-variant"
                  >
                    {selectedService.fullDesc}
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.35 }}
                  className="flex flex-wrap items-center gap-3 pt-4 border-t border-outline"
                >
                  <RippleButton
                    onClick={() => {
                      const name = selectedService.name;
                      setSelectedService(null);
                      onBookService(name);
                    }}
                    className="rounded-full bg-secondary text-on-secondary px-7 py-3 font-label text-label-lg hover:bg-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
                  >
                    Book This Service
                  </RippleButton>

                  <button
                    type="button"
                    onClick={(e) => toggleFavorite(e, selectedService.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-outline-strong px-5 py-3 font-label text-label-sm text-on-surface hover:bg-surface-container-low transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        favorites.includes(selectedService.id)
                          ? 'fill-secondary text-secondary'
                          : 'text-on-surface-variant'
                      }`}
                      aria-hidden="true"
                    />
                    <span>
                      {favorites.includes(selectedService.id)
                        ? 'Saved'
                        : 'Save ritual'}
                    </span>
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
