import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Building2,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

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
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/35" />

      {/* Centered content container */}
      <div className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span>Verified Long-Term Living Across India</span>
          </div>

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
