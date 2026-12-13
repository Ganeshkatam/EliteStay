'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Percent,
  Sparkles,
  Tag,
} from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { cn } from '@/lib/utils';

const RESIDENT_OFFERS = [
  {
    badge: 'Co-Living Privilege',
    icon: Tag,
    title: 'Zero Security Deposit on Select Studios',
    subtitle:
      'Move into verified designer co-living suites without heavy upfront deposits.',
    highlight: 'Save up to ₹30,000',
    href: '/s?accommodation_type_name=Co-living',
    accentGlow: 'bg-indigo-500/20',
    accentBadge: 'border-indigo-400/30 bg-indigo-500/15 text-indigo-200',
    highlightBadge: 'border-amber-400/30 bg-amber-400/10 text-amber-200',
  },
  {
    badge: 'Scholar Benefit',
    icon: GraduationCap,
    title: '10% Off Your First Month Stay',
    subtitle:
      'Exclusive move-in savings for verified university & coaching residents.',
    highlight: 'Code: CAMPUS10',
    href: '/s?accommodation_type_name=Hostel',
    accentGlow: 'bg-emerald-500/20',
    accentBadge: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-200',
    highlightBadge: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200',
  },
  {
    badge: 'Long-Stay Guarantee',
    icon: Percent,
    title: 'Locked-In Monthly Pricing · 0% Brokerage',
    subtitle:
      'Guaranteed zero mid-lease rent hikes and priority support on 6+ month stays.',
    highlight: '0% Brokerage',
    href: '/s',
    accentGlow: 'bg-amber-500/15',
    accentBadge: 'border-amber-400/30 bg-amber-500/15 text-amber-200',
    highlightBadge: 'border-white/20 bg-white/10 text-slate-100',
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
        className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white shadow-xl ring-1 ring-white/10 px-5 py-4 sm:px-8 sm:py-5"
      >
        {/* Subtle luxury ambient glow & fine top highlight */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/40 to-transparent" />
        <div
          className={cn(
            'pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl transition-colors duration-700',
            offer.accentGlow
          )}
        />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-48 w-48 rounded-full bg-white/[0.03] blur-3xl" />

        <div
          key={activeIndex}
          className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 animate-in fade-in duration-300"
        >
          {/* Left: Offer Details */}
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase backdrop-blur-md',
                  offer.accentBadge
                )}
              >
                <Icon className="h-3 w-3" />
                {offer.badge}
              </span>
              <span
                className={cn(
                  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-md',
                  offer.highlightBadge
                )}
              >
                <Sparkles className="h-2.5 w-2.5" />
                {offer.highlight}
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
              {offer.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300/90 leading-snug">
              {offer.subtitle}
            </p>
          </div>

          {/* Right: CTA + Glass Controls */}
          <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
            <Link
              href={offer.href}
              className="group inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 shadow-lg shadow-black/20 transition-all hover:bg-amber-50 active:scale-95"
            >
              <span>Claim Offer</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous offer"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 backdrop-blur-sm transition-all hover:bg-white/15 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next offer"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 backdrop-blur-sm transition-all hover:bg-white/15 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Indicator Dots */}
        <div className="relative z-10 mt-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {RESIDENT_OFFERS.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show offer ${idx + 1}: ${item.title}`}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  idx === activeIndex
                    ? 'w-6 bg-amber-300'
                    : 'w-1.5 bg-white/25 hover:bg-white/50'
                )}
              />
            ))}
          </div>
          <span className="text-[11px] font-medium text-slate-400 tabular-nums">
            {activeIndex + 1} / {RESIDENT_OFFERS.length}
          </span>
        </div>
      </div>
    </Container>
  );
}
