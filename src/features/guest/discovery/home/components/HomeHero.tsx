import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Building2,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Container } from '@/components/layout/Container';

const FEATURED_CITIES = [
  { name: 'Bangalore', href: '/s?city=Bangalore' },
  { name: 'Hyderabad', href: '/s?city=Hyderabad' },
  { name: 'Pune', href: '/s?city=Pune' },
  { name: 'Chennai', href: '/s?city=Chennai' },
] as const;

export function HomeHero() {
  return (
    <Container className="pt-2 pb-2">
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-slate-50 via-white to-indigo-50/50 shadow-sm">
        {/* Subtle ambient tint */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-indigo-100/60 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-slate-100/80 blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-6 sm:p-10 lg:p-12">
          {/* Left Column: Editorial Headline, CTAs & Active Cities */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold text-indigo-700">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              <span>Verified Long-Term Living Across India</span>
            </div>

            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-950 leading-[1.12]">
                Move-in ready homes for{' '}
                <span className="text-indigo-600">monthly living.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Discover verified PGs, designer co-living studios, student
                hostels, and furnished apartments with zero brokerage and
                upfront INR pricing.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/s"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-slate-950/15 transition-all hover:bg-slate-800 active:scale-95"
              >
                <span>Explore Residences</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/host/start"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-xs transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-95"
              >
                <Building2 className="h-4 w-4 text-slate-500" />
                <span>List Your Property</span>
              </Link>
            </div>

            {/* Quick Active City Shortcuts */}
            <div className="pt-3 border-t border-slate-200/70 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500 mr-1 flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                Popular:
              </span>
              {FEATURED_CITIES.map((city) => (
                <Link
                  key={city.name}
                  href={city.href}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-900 hover:text-slate-950"
                >
                  {city.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Column: Clean Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-lg">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <Image
                  src="/images/hero-residence.jpg"
                  alt="Furnished long-term residence interior"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 480px"
                  className="object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900 shadow-sm backdrop-blur-md">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  <span>100% Verified Stays</span>
                </div>

                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3 text-white">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-200">
                      All-Inclusive Monthly
                    </p>
                    <p className="text-lg font-bold tracking-tight">
                      From ₹9,500{' '}
                      <span className="text-xs font-normal text-slate-200">
                        / month
                      </span>
                    </p>
                  </div>
                  <Link
                    href="/s"
                    className="inline-flex items-center gap-1 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-950 shadow-sm hover:bg-white transition-colors shrink-0"
                  >
                    <span>Browse</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
