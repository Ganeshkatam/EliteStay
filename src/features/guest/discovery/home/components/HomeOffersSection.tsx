'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Percent,
  Tag,
} from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { cn } from '@/lib/utils';

const RESIDENT_OFFERS = [
  {
    badge: 'CO-LIVING PERK',
    icon: Tag,
    title: 'Zero Deposit on Select Studios',
    subtitle:
      'Move in without heavy upfront security deposits on verified co-living suites.',
    highlight: 'Save up to ₹30,000',
    href: '/s?accommodation_type_name=Co-living',
    gradient: 'from-indigo-600 via-indigo-700 to-blue-800',
  },
  {
    badge: 'STUDENT SPECIAL',
    icon: GraduationCap,
    title: '10% Off First Month Stay',
    subtitle:
      'Exclusive move-in savings for university & coaching students across active cities.',
    highlight: 'Code: CAMPUS10',
    href: '/s?accommodation_type_name=Hostel',
    gradient: 'from-emerald-600 via-emerald-700 to-teal-800',
  },
  {
    badge: '6+ MONTH LEASE',
    icon: Percent,
    title: 'Locked-In Monthly Pricing',
    subtitle:
      'Zero mid-lease rent hikes and priority maintenance on long-term residencies.',
    highlight: '0% Brokerage',
    href: '/s',
    gradient: 'from-slate-800 via-slate-900 to-slate-950',
  },
] as const;

export function HomeOffersSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % RESIDENT_OFFERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const offer = RESIDENT_OFFERS[activeIndex];
  const Icon = offer.icon;

  const prev = () =>
    setActiveIndex(
      (i) => (i - 1 + RESIDENT_OFFERS.length) % RESIDENT_OFFERS.length
    );
  const next = () => setActiveIndex((i) => (i + 1) % RESIDENT_OFFERS.length);

  return (
    <Container className="py-1">
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className={cn(
          'relative overflow-hidden rounded-2xl bg-gradient-to-r text-white shadow-md transition-colors duration-500 px-5 py-5 sm:px-8 sm:py-6',
          offer.gradient
        )}
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10 blur-2xl" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Left: Badge, Title & Subtitle */}
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold tracking-wider uppercase backdrop-blur-sm">
                <Icon className="h-3 w-3" />
                {offer.badge}
              </span>
              <span className="rounded-full bg-black/25 px-2.5 py-0.5 text-[11px] font-semibold text-white/95">
                {offer.highlight}
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
              {offer.title}
            </h2>
            <p className="text-xs sm:text-sm text-white/85 leading-snug">
              {offer.subtitle}
            </p>
          </div>

          {/* Right: CTA + Compact Carousel Controls */}
          <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
            <Link
              href={offer.href}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 shadow-sm transition-all hover:bg-slate-100 active:scale-95"
            >
              <span>Claim Offer</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous offer"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next offer"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Indicator Dots */}
        <div className="relative z-10 mt-3.5 flex items-center gap-1.5">
          {RESIDENT_OFFERS.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show offer ${idx + 1}: ${item.title}`}
              className={cn(
                'h-1.5 rounded-full transition-all',
                idx === activeIndex
                  ? 'w-5 bg-white'
                  : 'w-1.5 bg-white/40 hover:bg-white/65'
              )}
            />
          ))}
        </div>
      </div>
    </Container>
  );
}
