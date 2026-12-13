'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  GraduationCap,
  Pause,
  Percent,
  Play,
  Sparkles,
  Tag,
} from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { cn } from '@/lib/utils';

const AUTO_SCROLL_INTERVAL_MS = 5000;
const ACTIVE_PROMO_KEY = 'elitestay:active_promo';

interface OfferItem {
  badge: string;
  icon: typeof Tag;
  title: string;
  subtitle: string;
  highlight: string;
  promoCode?: string;
  ctaLabel: string;
  href: string;
  accentGlow: string;
  accentBadge: string;
  highlightBadge: string;
}

const RESIDENT_OFFERS: readonly OfferItem[] = [
  {
    badge: 'Co-Living Privilege',
    icon: Tag,
    title: 'Zero Security Deposit on Select Studios',
    subtitle:
      'Move into verified designer co-living suites without heavy upfront deposits.',
    highlight: 'Save up to ₹30,000',
    ctaLabel: 'Explore Co-Living Stays',
    href: '/s?accommodationType=coliving',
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
    promoCode: 'CAMPUS10',
    ctaLabel: 'Browse Student Hostels',
    href: '/s?accommodationType=hostel&promo=CAMPUS10',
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
    ctaLabel: 'Explore Best-Value Stays',
    href: '/s?sort=price_asc',
    accentGlow: 'bg-amber-500/15',
    accentBadge: 'border-amber-400/30 bg-amber-500/15 text-amber-200',
    highlightBadge: 'border-white/20 bg-white/10 text-slate-100',
  },
];

function copyTextFallback(text: string): boolean {
  if (typeof document === 'undefined') return false;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

export function HomeOffersSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const isAutoScrolling = !isHovered && !isManuallyPaused;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % RESIDENT_OFFERS.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + RESIDENT_OFFERS.length) % RESIDENT_OFFERS.length
    );
  }, []);

  useEffect(() => {
    if (!isAutoScrolling) return;

    const timer = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      goToNext();
    }, AUTO_SCROLL_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [isAutoScrolling, goToNext]);

  const persistPromo = (code?: string) => {
    if (!code || typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem(ACTIVE_PROMO_KEY, code);
    } catch {
      // Ignore storage errors
    }
  };

  const handleCopyCode = async (code: string) => {
    persistPromo(code);
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      copied = copyTextFallback(code);
    }

    if (copied) {
      setCopiedCode(code);
      setTimeout(() => {
        setCopiedCode((curr) => (curr === code ? null : curr));
      }, 2000);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) goToNext();
      else goToPrev();
    }
  };

  const activeOffer = RESIDENT_OFFERS[activeIndex];

  return (
    <Container className="py-1">
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white shadow-xl ring-1 ring-white/10"
      >
        {/* Subtle luxury ambient glow & fine top highlight */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/40 to-transparent z-20" />
        <div
          className={cn(
            'pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl transition-colors duration-700',
            activeOffer.accentGlow
          )}
        />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-48 w-48 rounded-full bg-white/[0.03] blur-3xl" />

        {/* Horizontal Smooth Auto-Scroll Track */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {RESIDENT_OFFERS.map((offer) => {
              const Icon = offer.icon;
              const isCopied =
                offer.promoCode && copiedCode === offer.promoCode;

              return (
                <div
                  key={offer.title}
                  className="w-full shrink-0 px-5 pt-4 pb-2 sm:px-8 sm:pt-5 sm:pb-2"
                >
                  <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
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

                    {/* Right: Context-Aware Smart Action Buttons */}
                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      {offer.promoCode && (
                        <button
                          type="button"
                          onClick={() => handleCopyCode(offer.promoCode!)}
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold backdrop-blur-md transition-all active:scale-95',
                            isCopied
                              ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                              : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                          )}
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Copied {offer.promoCode}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy {offer.promoCode}</span>
                            </>
                          )}
                        </button>
                      )}

                      <Link
                        href={offer.href}
                        onClick={() => persistPromo(offer.promoCode)}
                        className="group inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 shadow-lg shadow-black/20 transition-all hover:bg-amber-50 active:scale-95"
                      >
                        <span>{offer.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Controls Bar: Progress Dots + Smart Playback/Nav Controls */}
        <div className="relative z-10 px-5 pb-3.5 pt-2 sm:px-8 sm:pb-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {RESIDENT_OFFERS.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show offer ${idx + 1}: ${item.title}`}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  idx === activeIndex
                    ? 'w-7 bg-amber-300'
                    : 'w-1.5 bg-white/25 hover:bg-white/50'
                )}
              />
            ))}
            <span className="ml-1.5 text-[11px] font-medium text-slate-400 tabular-nums">
              {activeIndex + 1} / {RESIDENT_OFFERS.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsManuallyPaused((p) => !p)}
              aria-label={
                isManuallyPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'
              }
              title={
                isManuallyPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'
              }
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 backdrop-blur-sm transition-all hover:bg-white/15 hover:text-white"
            >
              {isManuallyPaused ? (
                <Play className="h-3 w-3" />
              ) : (
                <Pause className="h-3 w-3" />
              )}
            </button>
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous offer"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 backdrop-blur-sm transition-all hover:bg-white/15 hover:text-white"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next offer"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 backdrop-blur-sm transition-all hover:bg-white/15 hover:text-white"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </Container>
  );
}
