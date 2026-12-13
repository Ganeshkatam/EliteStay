import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarRange,
  FileCheck2,
  GraduationCap,
  Home,
  Percent,
  Search,
  ShieldCheck,
  Sparkles,
  Tag,
} from 'lucide-react';
import { Container } from '@/components/layout/Container';

const VALUE_PILLARS = [
  {
    icon: BadgeCheck,
    title: 'Zero Brokerage',
    description:
      'Connect directly with verified hosts. Every listing shows upfront monthly rent, deposit, and maintenance fees.',
    accent: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Stays & Hosts',
    description:
      'Identity-checked hosts and accurate property details so what you book is exactly what you move into.',
    accent: 'bg-blue-50 text-blue-700 border-blue-200/70',
  },
  {
    icon: CalendarRange,
    title: 'Flexible Monthly Leases',
    description:
      'Choose 1-to-12+ month residencies built for students, interns, and working professionals.',
    accent: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
  },
  {
    icon: FileCheck2,
    title: 'Seamless Move-In',
    description:
      'Digital applications, transparent house rules, and direct host messaging from day one.',
    accent: 'bg-amber-50 text-amber-700 border-amber-200/70',
  },
] as const;

const JOURNEY_STEPS = [
  {
    step: '01',
    icon: Search,
    title: 'Discover & Compare',
    description:
      'Filter by city, locality, budget, furnishing, and gender preference with live map bounds.',
  },
  {
    step: '02',
    icon: Sparkles,
    title: 'Apply or Reserve',
    description:
      'Review full pricing breakdowns and submit your stay request directly to the verified host.',
  },
  {
    step: '03',
    icon: Home,
    title: 'Move In & Live',
    description:
      'Track your lease, payments, and stay updates in one place from move-in to move-out.',
  },
] as const;

const RESIDENT_OFFERS = [
  {
    badge: 'CO-LIVING PERK',
    icon: Tag,
    title: 'Zero Deposit on Select Studios',
    subtitle:
      'Move in without heavy upfront security deposits on verified co-living suites.',
    highlight: 'Save up to ₹30,000',
    href: '/s?accommodation_type_name=Co-living',
    gradient: 'from-indigo-600 to-blue-700',
  },
  {
    badge: 'STUDENT SPECIAL',
    icon: GraduationCap,
    title: '10% Off First Month Stay',
    subtitle:
      'Exclusive move-in savings for university & coaching students across active cities.',
    highlight: 'Code: CAMPUS10',
    href: '/s?accommodation_type_name=Hostel',
    gradient: 'from-emerald-600 to-teal-700',
  },
  {
    badge: '6+ MONTH LEASE',
    icon: Percent,
    title: 'Locked-In Monthly Pricing',
    subtitle:
      'Zero mid-lease rent hikes and priority maintenance on long-term residencies.',
    highlight: '0% Brokerage',
    href: '/s',
    gradient: 'from-slate-800 to-slate-950',
  },
] as const;

export function HomeOffersSection() {
  return (
    <Container className="py-2">
      <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-rose-600">
            Exclusive Offers
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mt-1">
            Move-in deals & resident perks
          </h2>
        </div>
        <Link
          href="/s"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-indigo-600 transition-colors"
        >
          <span>View all eligible stays</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {RESIDENT_OFFERS.map((offer) => {
          const Icon = offer.icon;
          return (
            <Link
              key={offer.title}
              href={offer.href}
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${offer.gradient} p-6 text-white shadow-md transition-all hover:shadow-xl hover:-translate-y-0.5`}
            >
              <div className="pointer-events-none absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
              <div className="relative z-10 flex flex-col h-full justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold tracking-wider uppercase backdrop-blur-sm">
                      <Icon className="h-3.5 w-3.5" />
                      {offer.badge}
                    </span>
                    <span className="text-xs font-semibold text-white/90 bg-black/20 px-2.5 py-1 rounded-full">
                      {offer.highlight}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-white/85 leading-relaxed">
                    {offer.subtitle}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                  <span>Explore stays</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </Container>
  );
}

export function HomeValueProps() {
  return (
    <Container className="py-2">
      <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Why EliteStay
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mt-1">
            Built for stress-free long-term living
          </h2>
        </div>
        <Link
          href="/s"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-indigo-600 transition-colors"
        >
          <span>Browse verified homes</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {VALUE_PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all hover:shadow-md hover:border-slate-300/80"
            >
              <div
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${pillar.accent} mb-4`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          );
        })}
      </div>
    </Container>
  );
}

export function HomeHowItWorks() {
  return (
    <Container className="py-2">
      <div className="rounded-3xl border border-slate-200/80 bg-slate-50/80 p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              How it works
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
              From search to move-in in three simple steps
            </h2>
          </div>
          <Link
            href="/s"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition-colors w-fit"
          >
            <span>Start Exploring</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {JOURNEY_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-2xl bg-white border border-slate-200/70 p-6 shadow-xs"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-slate-400">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </Container>
  );
}

export function HomeHostBanner() {
  return (
    <Container className="pt-2 pb-4">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white p-7 sm:p-10 lg:p-12 border border-slate-800 shadow-xl">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-indigo-200">
              <Building2 className="h-3.5 w-3.5 text-indigo-300" />
              <span>For Property Owners & Operators</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              List your PG, Hostel, or Co-Living space on EliteStay
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Reach verified students and working professionals with zero
              upfront listing fees, structured tenant applications, and built-in
              lease management.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/host/start"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg hover:bg-slate-100 transition-all hover:scale-[1.02] active:scale-95"
            >
              <span>Become a Host</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/s"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-medium text-white hover:bg-white/10 transition-all"
            >
              <span>Explore Live Listings</span>
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}
