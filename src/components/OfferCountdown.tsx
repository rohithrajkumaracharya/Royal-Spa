import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { KineticHeading } from './KineticHeading';
import { RippleAnchor } from './RippleButton';
import { InteractiveLotus } from './InteractiveLotus';
import { SALON_INFO } from '../data/spaData';

interface CountdownParts {
  days: string;
  hours: string;
  mins: string;
  secs: string;
  expired: boolean;
}

const OFFER_END = new Date(SALON_INFO.offerEndIso).getTime();

function computeCountdown(): CountdownParts {
  const diff = Math.max(0, OFFER_END - Date.now());
  const pad = (n: number) => String(Math.max(0, n)).padStart(2, '0');
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return {
    days: pad(d),
    hours: pad(h),
    mins: pad(m),
    secs: pad(s),
    expired: diff === 0,
  };
}

interface OfferCountdownProps {
  offerApplied: boolean;
  onClaimOffer: () => void;
}

export function OfferCountdown({
  offerApplied,
  onClaimOffer,
}: OfferCountdownProps) {
  const [countdown, setCountdown] = useState<CountdownParts>(computeCountdown);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: countdown.days },
    { label: 'Hrs', value: countdown.hours },
    { label: 'Min', value: countdown.mins },
    { label: 'Sec', value: countdown.secs },
  ];

  return (
    <section
      id="offer"
      className="relative bg-deep-aubergine text-on-primary py-section-y border-b border-outline-strong overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full bg-orchid/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12">
        <div className="flex flex-col gap-3 max-w-xl">
          <div className="flex items-center gap-3">
            <span className="font-label text-label-sm uppercase text-pale-lilac">
              Opening Offer · 17 Dec – 31 Dec 2026
            </span>
          </div>
          <KineticHeading
            as="h2"
            text="Weekdays Offer: 20% Discount"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white text-balance"
          />
          <p className="font-body text-body-lg text-pale-lilac max-w-lg">
            Celebrate our launch in Mysuru with 20% off weekday appointments
            through 31 December 2026.
          </p>
        </div>

        <div className="flex flex-col items-start lg:items-end gap-6 shrink-0">
          <div className="hidden lg:block -mb-2">
            <InteractiveLotus />
          </div>

          {countdown.expired ? (
            <div className="rounded-lg border border-outline-strong px-6 py-4">
              <span className="font-headline text-headline-md text-pure-white block">
                Launch Offer Ended
              </span>
              <span className="font-body text-body-md text-pale-lilac">
                Book an appointment to ask about current seasonal packages.
              </span>
            </div>
          ) : (
            <div
              className="grid grid-cols-4 gap-3 md:gap-4 text-center"
              aria-label="Offer countdown"
            >
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-lg border border-outline-strong/80 bg-pure-white/[0.04] backdrop-blur-sm px-4 py-3 min-w-[74px] sm:min-w-[82px] overflow-hidden"
                >
                  <div className="relative h-9 flex items-center justify-center overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={unit.value}
                        initial={{ y: -16, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 16, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="font-display text-headline-md text-pure-white tabular-nums block"
                      >
                        {unit.value}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="font-label text-label-sm uppercase text-pale-lilac">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {!countdown.expired && (
            <RippleAnchor
              href="#booking"
              onClick={(e) => {
                e.preventDefault();
                onClaimOffer();
              }}
              className="inline-flex items-center justify-center rounded-full bg-secondary text-on-secondary px-8 py-4 font-label text-label-lg hover:bg-orchid transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white whitespace-nowrap"
            >
              {offerApplied
                ? 'Offer Applied — Complete Booking'
                : 'Claim 20% Weekday Offer'}
            </RippleAnchor>
          )}
        </div>
      </div>
    </section>
  );
}
