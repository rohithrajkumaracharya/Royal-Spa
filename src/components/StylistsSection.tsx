import { useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { STYLISTS } from '../data/spaData';
import { ResilientImage } from './ResilientImage';
import { KineticHeading } from './KineticHeading';

export function StylistsSection() {
  const [playingIds, setPlayingIds] = useState<Record<string, boolean>>({});

  const toggleMotion = (id: string) => {
    setPlayingIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="stylists"
      className="bg-surface text-on-surface py-section-y border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-2 mb-8">
          <span className="font-label text-label-sm uppercase text-secondary">
            The Team
          </span>
          <KineticHeading
            as="h2"
            text="Meet Our Stylists"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface"
          />
          <p className="font-body text-body-md text-on-surface-variant max-w-2xl">
            Hover on desktop or tap any portrait on mobile to preview their
            signature motion reel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {STYLISTS.map((stylist, index) => {
            const isPlaying = Boolean(playingIds[stylist.id]);
            return (
              <motion.article
                key={stylist.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className={`stylist-card rounded-xl bg-surface-container-low border border-outline overflow-hidden flex flex-col justify-between transition-shadow duration-300 hover:shadow-xl ${
                  isPlaying ? 'is-playing ring-2 ring-orchid/50' : ''
                }`}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-surface-container">
                  <ResilientImage
                    src={stylist.image}
                    alt={stylist.alt}
                    fallbackLabel={stylist.name}
                    className="stylist-media w-full h-full object-cover object-top transition-transform duration-strand-flow"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-deep-aubergine/65 to-transparent"
                    aria-hidden="true"
                  />
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    aria-pressed={isPlaying}
                    onClick={() => toggleMotion(stylist.id)}
                    className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-deep-aubergine/92 backdrop-blur-sm text-pure-white px-4 py-2 min-h-[40px] font-label text-label-sm hover:bg-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white whitespace-nowrap"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause motion</span>
                        <span
                          className="inline-flex items-end gap-[2px] h-3 ml-0.5"
                          aria-hidden="true"
                        >
                          <span className="motion-wave-bar w-[2px] h-3 bg-orchid rounded-full" />
                          <span
                            className="motion-wave-bar w-[2px] h-3 bg-pale-lilac rounded-full"
                            style={{ animationDelay: '0.2s' }}
                          />
                          <span
                            className="motion-wave-bar w-[2px] h-3 bg-orchid rounded-full"
                            style={{ animationDelay: '0.4s' }}
                          />
                        </span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Tap for motion</span>
                      </>
                    )}
                  </motion.button>
                </div>
                <div className="p-6 flex flex-col gap-1">
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {stylist.name}
                  </h3>
                  <p className="font-label text-label-sm uppercase text-secondary">
                    {stylist.role}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
