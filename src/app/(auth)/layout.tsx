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
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#1b103d] via-[#3b1d7a] to-[#6d28d9] p-4 sm:p-6 lg:h-[100dvh] lg:p-10">
      {/* Bottom-left architectural residence vignette */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-[55%] w-[60%] opacity-40 hidden lg:block">
        <Image
          src="/images/hero-residence.jpg"
          alt="EliteStay curated residence"
          fill
          priority
          sizes="60vw"
          className="object-cover object-bottom"
          style={{
            maskImage:
              'radial-gradient(ellipse at bottom left, black 25%, transparent 72%)',
            WebkitMaskImage:
              'radial-gradient(ellipse at bottom left, black 25%, transparent 72%)',
          }}
        />
      </div>

      {/* Organic glowing violet wave geometry */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="authWaveA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="authWaveB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#5b21b6" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <path
          d="M520,0 C510,160 660,210 730,360 C800,510 680,710 860,900 L1440,900 L1440,0 Z"
          fill="url(#authWaveA)"
        />
        <path
          d="M0,740 C120,620 260,650 380,760 C470,840 540,875 640,900 L0,900 Z"
          fill="url(#authWaveB)"
        />
        <path
          d="M520,0 C510,160 660,210 730,360 C800,510 680,710 860,900"
          fill="none"
          stroke="#c4b5fd"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
      </svg>

      {/* Main Split Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Brand & Value Proposition */}
        <aside className="hidden lg:flex lg:col-span-6 flex-col justify-between text-white space-y-8 pr-4">
          <Link href="/" className="inline-flex items-center gap-2.5 w-fit">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/25 bg-white/10 backdrop-blur-md">
              <Home className="h-5 w-5 text-white" />
            </span>
            <span className="text-xl font-bold tracking-tight text-white">
              EliteStay
            </span>
          </Link>

          <div className="space-y-5">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-violet-100 backdrop-blur-sm">
              India&apos;s Long-Term Stay Platform
            </span>

            <h1 className="text-4xl xl:text-[44px] font-bold tracking-tight leading-[1.12] text-white">
              Find your next <span className="text-violet-200">EliteStay</span>{' '}
              home
            </h1>

            <p className="text-base text-violet-100/85 max-w-md leading-relaxed">
              Find, book, or list verified PGs, hostels, and coliving spaces
              across India.
            </p>
          </div>

          {/* 3 Horizontal Feature Badges */}
          <div className="flex items-center gap-6 pt-2">
            {AUTH_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm">
                    <Icon className="h-4 w-4 text-violet-100" />
                  </span>
                  <span className="whitespace-pre-line text-xs font-semibold leading-tight text-violet-50">
                    {item.label}
                  </span>
                </div>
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
