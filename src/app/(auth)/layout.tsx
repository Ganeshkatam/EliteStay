import { Fragment } from 'react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Layers, ShieldCheck, Zap } from 'lucide-react';
import { getCurrentUser } from '@/features/auth/server/auth-helpers';

const AUTH_FEATURES = [
  { icon: ShieldCheck, label: 'Verified\nListings' },
  { icon: Zap, label: 'Quick\nBooking' },
  { icon: Layers, label: 'Flexible\nStays' },
] as const;

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (user) {
    redirect('/');
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#1b1142] via-[#402282] to-[#6d28d9] p-4 sm:p-6 lg:h-[100dvh] lg:p-10">
      {/* Crisp Angular Geometrical Background Planes */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="geoPlaneMain" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.42" />
            <stop offset="55%" stopColor="#8b5cf6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ddd6fe" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient
            id="geoPlaneAccent"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#e9d5ff" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Right-side large angular geometric facet */}
        <polygon
          points="660,0 1440,0 1440,900 840,900 570,95"
          fill="url(#geoPlaneMain)"
        />
        {/* Secondary overlapping facet */}
        <polygon
          points="790,0 1440,0 1440,620 1120,900 695,210"
          fill="url(#geoPlaneAccent)"
        />
        {/* Bottom-left diagonal light beam */}
        <polygon
          points="0,585 410,900 0,900"
          fill="#a78bfa"
          fillOpacity="0.16"
        />
        {/* Crisp geometric edge highlights */}
        <line
          x1="660"
          y1="0"
          x2="570"
          y2="95"
          stroke="#e9d5ff"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <line
          x1="570"
          y1="95"
          x2="840"
          y2="900"
          stroke="#e9d5ff"
          strokeOpacity="0.25"
          strokeWidth="1.5"
        />
        <line
          x1="0"
          y1="585"
          x2="410"
          y2="900"
          stroke="#ddd6fe"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
      </svg>

      {/* Bottom-left warm residence showcase */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 hidden h-[44%] w-[48%] lg:block"
        style={{
          maskImage:
            'linear-gradient(24deg, black 44%, rgba(0,0,0,0.65) 62%, transparent 82%)',
          WebkitMaskImage:
            'linear-gradient(24deg, black 44%, rgba(0,0,0,0.65) 62%, transparent 82%)',
        }}
      >
        <Image
          src="/images/hero-residence.jpg"
          alt="EliteStay curated residence"
          fill
          priority
          sizes="48vw"
          className="object-cover object-bottom brightness-95 contrast-105"
        />
      </div>

      {/* Main Split Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Branding Panel */}
        <aside className="hidden lg:flex lg:col-span-6 flex-col items-start self-start pt-4 xl:pt-6 pb-48 xl:pb-56 text-white space-y-6 pr-4">
          <Link href="/" className="inline-flex items-center gap-2.5 w-fit">
            <Home className="h-6 w-6 text-white" />
            <span className="text-xl font-bold tracking-tight text-white">
              EliteStay
            </span>
          </Link>

          <div className="space-y-4 pt-2">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-violet-100 backdrop-blur-sm">
              India&apos;s Long-Term Stay Platform
            </span>

            <h1 className="text-4xl xl:text-[46px] font-bold tracking-tight leading-[1.12] text-white">
              Discover your
              <br />
              <span className="text-violet-200">EliteStay</span> home
            </h1>

            <p className="text-base text-violet-100/90 max-w-md leading-relaxed">
              Find, book, or list verified PGs, hostels, and coliving spaces
              across India.
            </p>
          </div>

          {/* 3 Horizontal Feature Badges with vertical dividers */}
          <div className="flex items-center gap-5 pt-2">
            {AUTH_FEATURES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Fragment key={item.label}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10 backdrop-blur-sm">
                      <Icon className="h-4 w-4 text-violet-100" />
                    </span>
                    <span className="whitespace-pre-line text-xs font-semibold leading-tight text-violet-50">
                      {item.label}
                    </span>
                  </div>
                  {idx < AUTH_FEATURES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="h-7 w-px bg-white/20 shrink-0"
                    />
                  )}
                </Fragment>
              );
            })}
          </div>
        </aside>

        {/* Right Floating White Card */}
        <main className="lg:col-span-6 w-full max-w-md mx-auto">
          <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-2xl shadow-violet-950/40 ring-1 ring-white/20 max-h-[calc(100dvh-2rem)] overflow-y-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
