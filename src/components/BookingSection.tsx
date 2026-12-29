import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, MessageCircle } from 'lucide-react';
import { KineticHeading } from './KineticHeading';
import { RippleAnchor } from './RippleButton';
import {
  SALON_INFO,
  SERVICES,
  STYLISTS,
  TIME_SLOTS,
} from '../data/spaData';

export interface BookingState {
  service: string;
  stylist: string;
  date: string;
  time: string;
  offerApplied: boolean;
}

interface BookingSectionProps {
  booking: BookingState;
  onChange: (next: Partial<BookingState>) => void;
}

function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return 'Select date';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function isWeekendDate(isoDate: string): boolean {
  if (!isoDate) return false;
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return false;
  const dayOfWeek = new Date(year, month - 1, day).getDay();
  return dayOfWeek === 0 || dayOfWeek === 6;
}

export function BookingSection({ booking, onChange }: BookingSectionProps) {
  const [copied, setCopied] = useState(false);

  const serviceOptions = SERVICES.map((s) => ({
    value: s.name,
    label: s.shortName,
  }));

  const hasCustomService = !serviceOptions.some(
    (opt) => opt.value === booking.service
  );
  const allServiceOptions = hasCustomService
    ? [...serviceOptions, { value: booking.service, label: booking.service }]
    : serviceOptions;

  const stylistOptions = [
    'First Available',
    ...STYLISTS.map((st) => st.name),
  ];

  const isWeekend = isWeekendDate(booking.date);
  const displayWhen = `${formatDisplayDate(booking.date)} · ${booking.time}`;

  const summaryMessage = [
    `Hello ${SALON_INFO.brandName},`,
    `I would like to book: ${booking.service}`,
    `Stylist: ${booking.stylist}`,
    `Date & Time: ${booking.date ? formatDisplayDate(booking.date) : 'Flexible'} at ${booking.time}`,
    booking.offerApplied && !isWeekend
      ? 'Applying: Weekdays 20% Discount Offer'
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
    summaryMessage
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="booking"
      className="bg-surface-container-low text-on-surface py-section-y border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: 3-Step Selector */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm uppercase text-secondary">
              Reserve Your Chair
            </span>
            <KineticHeading
              as="h2"
              text="Book an Appointment"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface"
            />
          </div>

          {/* Step 1: Service with spring-gliding layoutId pill */}
          <div className="flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-surface">
              1. Choose a service
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {allServiceOptions.map((opt) => {
                const active = booking.service === opt.value;
                return (
                  <motion.button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onChange({ service: opt.value })}
                    className={`relative rounded-full bg-surface px-4 py-2 min-h-[44px] font-label text-label-lg border border-outline-strong/70 hover:border-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap ${
                      active ? 'text-on-primary' : 'text-on-surface'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="booking-active-service"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-secondary"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Stylist with spring-gliding layoutId pill */}
          <div className="flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-surface">
              2. Preferred stylist
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {stylistOptions.map((name) => {
                const active = booking.stylist === name;
                return (
                  <motion.button
                    key={name}
                    type="button"
                    aria-pressed={active}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onChange({ stylist: name })}
                    className={`relative rounded-full bg-surface px-4 py-2 min-h-[44px] font-label text-label-lg border border-outline-strong/70 hover:border-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap ${
                      active ? 'text-on-primary' : 'text-on-surface'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="booking-active-stylist"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-deep-aubergine"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{name}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-title text-title-md text-on-surface">
                3. Date
              </span>
              <input
                type="date"
                value={booking.date}
                onChange={(e) => onChange({ date: e.target.value })}
                className="rounded-lg border border-outline-strong bg-surface text-on-surface px-4 py-2.5 min-h-[44px] font-body text-body-md transition-shadow duration-200 focus:outline-none focus:border-secondary focus:ring-4 focus:ring-orchid/20"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-title text-title-md text-on-surface">
                Preferred time
              </span>
              <select
                value={booking.time}
                onChange={(e) => onChange({ time: e.target.value })}
                className="rounded-lg border border-outline-strong bg-surface text-on-surface px-4 py-2.5 min-h-[44px] font-body text-body-md transition-shadow duration-200 focus:outline-none focus:border-secondary focus:ring-4 focus:ring-orchid/20"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {booking.offerApplied && isWeekend && (
            <p className="font-body text-body-md text-secondary">
              Note: The 20% opening discount applies to Monday – Friday
              appointments. Choose a weekday date to include the offer.
            </p>
          )}
        </div>

        {/* Right: Live Summary + Interactive Offer Toggle + WhatsApp CTA */}
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 rounded-xl bg-surface border border-outline-strong p-6 md:p-8 flex flex-col gap-6 shadow-sm"
        >
          <div className="flex flex-col gap-1 border-b border-outline pb-4">
            <span className="font-label text-label-sm uppercase text-secondary">
              Appointment Summary
            </span>
            <h3 className="font-headline text-headline-md text-on-surface">
              {SALON_INFO.brandName}
            </h3>
          </div>

          <dl className="flex flex-col gap-3 font-body text-body-md">
            <div className="flex justify-between gap-4">
              <dt className="text-on-surface-variant shrink-0">Service</dt>
              <dd className="font-title text-on-surface text-right">
                {booking.service}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-on-surface-variant shrink-0">Stylist</dt>
              <dd className="font-title text-on-surface text-right">
                {booking.stylist}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-on-surface-variant shrink-0">When</dt>
              <dd className="font-title text-on-surface text-right tabular-nums">
                {displayWhen}
              </dd>
            </div>
          </dl>

          {/* Spring Toggle Switch micro-interaction for 20% weekday offer */}
          <div className="flex items-center justify-between gap-4 border-y border-outline py-3">
            <div className="flex flex-col">
              <span className="font-label text-label-lg text-on-surface">
                Weekdays 20% Discount
              </span>
              <span className="font-body text-body-md text-on-surface-variant">
                {isWeekend
                  ? 'Pick a Mon–Fri date to apply'
                  : 'Opening launch offer'}
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={booking.offerApplied}
              aria-label="Toggle 20% weekday discount offer"
              onClick={() => onChange({ offerApplied: !booking.offerApplied })}
              className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                booking.offerApplied ? 'bg-secondary' : 'bg-outline'
              }`}
            >
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                className={`h-6 w-6 rounded-full bg-pure-white shadow-sm ${
                  booking.offerApplied ? 'ml-auto' : 'mr-auto'
                }`}
              />
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            <RippleAnchor
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-8 py-4 font-label text-label-lg hover:bg-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Confirm via WhatsApp</span>
            </RippleAnchor>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-outline-strong bg-surface text-on-surface px-6 py-2.5 min-h-[42px] font-label text-label-sm hover:bg-surface-container-low transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-secondary" aria-hidden="true" />
                  <span>Summary copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy booking summary</span>
                </>
              )}
            </motion.button>
          </div>

          <p className="font-body text-body-md text-on-surface-variant">
            Or call us directly at{' '}
            <a
              href={SALON_INFO.phoneHref}
              className="text-secondary underline tabular-nums hover:text-primary"
            >
              {SALON_INFO.phoneDisplay}
            </a>
            .
          </p>
        </motion.aside>
      </div>
    </section>
  );
}
