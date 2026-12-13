import { redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  BedDouble,
  CalendarCheck2,
  Home,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { getCurrentUser } from '@/features/auth/server/auth-helpers';

const AUTH_HIGHLIGHTS = [
  { icon: BedDouble, label: 'Premium rentals' },
  { icon: ShieldCheck, label: 'Verified hosts' },
  { icon: CalendarCheck2, label: 'Secure bookings' },
  { icon: Sparkles, label: 'Seamless stay experience' },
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
    <div className="flex min-h-screen bg-slate-50/70 lg:h-[100dvh] lg:overflow-hidden">
      {/* Left Visual Showcase Panel */}
      <aside className="relative hidden lg:flex lg:w-[44%] flex-col justify-between overflow-hidden bg-slate-950 p-10 xl:p-12 text-white">
        <Image
          src="/images/hero-residence.jpg"
          alt="EliteStay curated residence"
          fill
          priority
          sizes="44vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/60 to-slate-950/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/40 to-transparent" />

        {/* Top Brand */}
        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/25 bg-white/10 backdrop-blur-md">
              <Home className="h-5 w-5 text-white" />
            </span>
            <span className="text-xl font-bold tracking-tight text-white">
              EliteStay
            </span>
          </Link>
        </div>

        {/* Center Value Proposition */}
        <div className="relative z-10 space-y-6 my-auto py-8">
          <h1 className="text-3xl xl:text-4xl font-bold tracking-tight leading-[1.18] text-white">
            Find. Book. Stay.
            <br />
            All in one place.
          </h1>

          <ul className="space-y-3.5">
            {AUTH_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="flex items-center gap-3 text-sm font-medium text-slate-100"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/10 backdrop-blur-sm">
                    <Icon className="h-4 w-4 text-violet-200" />
                  </span>
                  <span>{item.label}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Bottom Trust Badge */}
        <div className="relative z-10 flex items-center gap-2 text-xs font-medium text-slate-300">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          <span>Trusted by 10,000+ residents across India</span>
        </div>

        {/* Geometric Middle Divider */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-y-0 -right-px z-20 h-full w-14 xl:w-20"
        >
          <polygon
            points="45,0 100,0 100,1000 10,1000 58,760 14,500 62,240"
            fill="rgba(124, 58, 237, 0.22)"
          />
          <polygon
            points="62,0 100,0 100,1000 28,1000 72,760 30,500 76,240"
            fill="#ffffff"
          />
          <polyline
            points="62,0 76,240 30,500 72,760 28,1000"
            fill="none"
            stroke="#8b5cf6"
            strokeOpacity="0.45"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </aside>

      {/* Right Form Panel */}
      <main className="flex flex-1 flex-col justify-center bg-white px-4 py-10 sm:px-8 lg:w-[56%] lg:px-16 xl:px-24 overflow-y-auto">
        <div className="mx-auto w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
