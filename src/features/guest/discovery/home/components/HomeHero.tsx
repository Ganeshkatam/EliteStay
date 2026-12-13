import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Building2, MapPin, ShieldCheck } from 'lucide-react';

const FEATURED_CITIES = [
  { name: 'Bangalore', href: '/s?city=Bangalore' },
  { name: 'Hyderabad', href: '/s?city=Hyderabad' },
  { name: 'Pune', href: '/s?city=Pune' },
  { name: 'Chennai', href: '/s?city=Chennai' },
] as const;

export function HomeHero() {
  return (
    <section className="relative w-full min-h-[calc(100svh-5.5rem)] flex items-center overflow-hidden bg-slate-950 text-white">
      {/* Full-bleed background photography */}
      <Image
        src="/images/hero-residence.jpg"
        alt="Furnished long-term residence interior"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Editorial gradient overlays for crisp text contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/70 to-slate-950/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/40" />

      {/* Architectural Geometric Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Geometric Polygon & Architectural Ring Composition (Right Side) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        fill="none"
        className="pointer-events-none absolute right-[-8%] top-1/2 -translate-y-1/2 h-[540px] w-[540px] lg:h-[680px] lg:w-[680px] opacity-30 hidden md:block"
      >
        <circle
          cx="300"
          cy="300"
          r="240"
          stroke="url(#heroGeoAmber)"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <circle
          cx="300"
          cy="300"
          r="170"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1"
        />
        <polygon
          points="300,45 521,172 521,428 300,555 79,428 79,172"
          stroke="rgba(165,180,252,0.35)"
          strokeWidth="1.2"
        />
        <rect
          x="170"
          y="170"
          width="260"
          height="260"
          transform="rotate(45 300 300)"
          stroke="rgba(253,230,138,0.32)"
          strokeWidth="1.2"
        />
        <line
          x1="40"
          y1="300"
          x2="560"
          y2="300"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        <line
          x1="300"
          y1="40"
          x2="300"
          y2="560"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        <defs>
          <linearGradient
            id="heroGeoAmber"
            x1="60"
            y1="60"
            x2="540"
            y2="540"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FDE68A" stopOpacity="0.8" />
            <stop offset="1" stopColor="#818CF8" stopOpacity="0.4" />
          </linearGradient>
        </defs>
      </svg>

      {/* Diagonal Geometric Accent Clip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-32 w-1/2 bg-gradient-to-tl from-indigo-500/15 to-transparent"
        style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
      />

      {/* Centered content container with subtle geometric corner frame */}
      <div className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="relative max-w-2xl space-y-6 pl-0 sm:pl-6 sm:border-l sm:border-white/20">
          {/* Geometric Corner Accent */}
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -left-[3px] top-0 h-6 w-1.5 bg-amber-300"
          />

          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Move-in ready homes for{' '}
              <span className="bg-gradient-to-r from-white via-indigo-100 to-amber-200 bg-clip-text text-transparent">
                monthly living.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-xl">
              Discover verified PGs, designer co-living studios, student
              hostels, and furnished apartments with zero brokerage and upfront
              INR pricing from ₹9,500/month.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              href="/s"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg transition-all hover:bg-amber-50 active:scale-95"
            >
              <span>Explore Residences</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/host/start"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20 active:scale-95"
            >
              <Building2 className="h-4 w-4 text-slate-200" />
              <span>List Your Property</span>
            </Link>
          </div>

          {/* Quick Active City Shortcuts & Trust Indicator */}
          <div className="pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-300 mr-1 flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-amber-300" />
                Popular:
              </span>
              {FEATURED_CITIES.map((city) => (
                <Link
                  key={city.name}
                  href={city.href}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-slate-950"
                >
                  {city.name}
                </Link>
              ))}
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              <span>100% Verified Stays · 0% Brokerage</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
