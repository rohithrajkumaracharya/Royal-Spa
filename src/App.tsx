import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { BOOKING_STORAGE_KEY } from './data/spaData';
import { OpeningCurtain } from './components/OpeningCurtain';
import { ContinuousStrand } from './components/ContinuousStrand';
import { Header } from './components/Header';
import { HeroStrands } from './components/HeroStrands';
import { ScrollWalkthrough } from './components/ScrollWalkthrough';
import { ServicesSection } from './components/ServicesSection';
import { TransformationsAndColour } from './components/TransformationsAndColour';
import { StylistsSection } from './components/StylistsSection';
import { OfferCountdown } from './components/OfferCountdown';
import {
  BookingSection,
  type BookingState,
} from './components/BookingSection';
import { VisitFooterSection } from './components/VisitFooterSection';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_BOOKING: BookingState = {
  service: 'Deep Tissue Massage',
  stylist: 'First Available',
  date: '',
  time: '10:30 AM',
  offerApplied: false,
};

function loadSavedBooking(): BookingState {
  try {
    const raw = window.localStorage.getItem(BOOKING_STORAGE_KEY);
    if (!raw) return DEFAULT_BOOKING;
    const parsed = JSON.parse(raw) as Partial<BookingState>;
    return {
      service:
        typeof parsed.service === 'string' && parsed.service
          ? parsed.service
          : DEFAULT_BOOKING.service,
      stylist:
        typeof parsed.stylist === 'string' && parsed.stylist
          ? parsed.stylist
          : DEFAULT_BOOKING.stylist,
      date: typeof parsed.date === 'string' ? parsed.date : '',
      time:
        typeof parsed.time === 'string' && parsed.time
          ? parsed.time
          : DEFAULT_BOOKING.time,
      offerApplied: Boolean(parsed.offerApplied),
    };
  } catch {
    return DEFAULT_BOOKING;
  }
}

export default function App() {
  const [booking, setBooking] = useState<BookingState>(loadSavedBooking);
  const [showIntro, setShowIntro] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(booking));
    } catch {
      // ignore storage quota / privacy mode failures
    }
  }, [booking]);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const rafTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const navigateTo = useCallback((hash: string) => {
    const target = document.querySelector(hash);
    if (!target) return;
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lenisRef.current && !prefersReduced) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }, []);

  const handleBookingChange = useCallback((next: Partial<BookingState>) => {
    setBooking((prev) => ({ ...prev, ...next }));
  }, []);

  const handleBookService = useCallback(
    (serviceName: string) => {
      setBooking((prev) => ({ ...prev, service: serviceName }));
      navigateTo('#booking');
    },
    [navigateTo]
  );

  const handleBookShade = useCallback(
    (shadeName: string) => {
      setBooking((prev) => ({
        ...prev,
        service: `Bespoke Colour — ${shadeName}`,
      }));
      navigateTo('#booking');
    },
    [navigateTo]
  );

  const handleClaimOffer = useCallback(() => {
    setBooking((prev) => ({ ...prev, offerApplied: true }));
    navigateTo('#booking');
  }, [navigateTo]);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-surface text-on-surface font-body">
        {showIntro && <OpeningCurtain onComplete={handleIntroComplete} />}
        <ContinuousStrand />
        <Header onNavigate={navigateTo} />
        <main>
          <HeroStrands onNavigate={navigateTo} introDone={!showIntro} />
          <ScrollWalkthrough onNavigate={navigateTo} />
          <ServicesSection onBookService={handleBookService} />
          <TransformationsAndColour onBookShade={handleBookShade} />
          <StylistsSection />
          <OfferCountdown
            offerApplied={booking.offerApplied}
            onClaimOffer={handleClaimOffer}
          />
          <BookingSection booking={booking} onChange={handleBookingChange} />
          <VisitFooterSection onNavigate={navigateTo} />
        </main>
      </div>
    </MotionConfig>
  );
}
