'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  BedDouble,
  CalendarCheck2,
  Home,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';

const SIGNIN_HIGHLIGHTS = [
  { icon: BedDouble, label: 'Premium rentals' },
  { icon: ShieldCheck, label: 'Verified hosts' },
  { icon: CalendarCheck2, label: 'Secure bookings' },
  { icon: Sparkles, label: 'Seamless stay experience' },
] as const;

const SIGNUP_FEATURES = [
  { icon: ShieldCheck, label: 'Verified\nListings' },
  { icon: Zap, label: 'Quick\nBooking' },
  { icon: Layers, label: 'Flexible\nStays' },
] as const;

export function AuthShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isSignup = pathname?.startsWith('/signup');

  if (isSignup) {
    return (
      <div
        className="relative flex min-h-screen items-center justify-center overflow-hidden p-4 sm:p-6 lg:h-[100dvh] lg:p-10"
        style={{
          background:
            'linear-gradient(125deg, #1b103b 0%, #37206d 32%, #633eb5 64%, #b69ef3 88%, #eae3fd 100%)',
        }}
      >
        {/* Ambient radial glows for atmospheric depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/3 h-[540px] w-[540px] rounded-full bg-violet-500/25 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-[10%] h-[420px] w-[420px] rounded-full bg-purple-200/35 blur-[100px]"
        />

        {/* Layered 3D Geometrical Planes with Depth Shadows */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient
              id="geoMidPlane"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#9f7aea" stopOpacity="0.62" />
              <stop offset="52%" stopColor="#b794f4" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#ede9fe" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient
              id="geoFoldFacet"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.32" />
            </linearGradient>
            <linearGradient
              id="geoRightLuminous"
              x1="20%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#f5f3ff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.82" />
            </linearGradient>
            <linearGradient
              id="geoBottomBeam"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#4c1d95" stopOpacity="0.06" />
            </linearGradient>
            <filter
              id="geoDepthShadow"
              x="-15%"
              y="-15%"
              width="130%"
              height="130%"
            >
              <feDropShadow
                dx="-10"
                dy="14"
                stdDeviation="18"
                floodColor="#1e1042"
                floodOpacity="0.38"
              />
            </filter>
            <filter
              id="geoSoftShadow"
              x="-15%"
              y="-15%"
              width="130%"
              height="130%"
            >
              <feDropShadow
                dx="-6"
                dy="8"
                stdDeviation="12"
                floodColor="#2e1664"
                floodOpacity="0.25"
              />
            </filter>
          </defs>

          <polygon
            points="660,0 1440,0 1440,900 840,900 572,96"
            fill="url(#geoMidPlane)"
            filter="url(#geoDepthShadow)"
          />
          <polygon
            points="660,0 742,0 676,188 572,96"
            fill="url(#geoFoldFacet)"
            filter="url(#geoSoftShadow)"
          />
          <polygon
            points="1275,0 1440,0 1440,900 1160,900 1055,660"
            fill="url(#geoRightLuminous)"
            filter="url(#geoSoftShadow)"
          />
          <polygon points="0,570 430,900 0,900" fill="url(#geoBottomBeam)" />
          <polyline
            points="660,0 572,96 676,188"
            fill="none"
            stroke="#ede9fe"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <line
            x1="572"
            y1="96"
            x2="840"
            y2="900"
            stroke="#ddd6fe"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <line
            x1="0"
            y1="570"
            x2="430"
            y2="900"
            stroke="#e9d5ff"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
        </svg>

        {/* Bottom-left architectural residence cutout with atmospheric backlight */}
        <div className="pointer-events-none absolute bottom-0 left-0 hidden h-[46%] w-[46%] lg:block">
          {/* Luminous lavender & warm amber rim backlight */}
          <div
            aria-hidden="true"
            className="absolute -left-14 -right-8 top-6 -bottom-10 rounded-full bg-[radial-gradient(ellipse_at_44%_62%,rgba(233,213,255,0.62)_0%,rgba(167,139,250,0.3)_44%,transparent_74%)] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute left-[14%] top-[28%] h-[62%] w-[68%] rounded-full bg-[radial-gradient(circle,rgba(253,186,116,0.34)_0%,rgba(196,181,253,0.18)_46%,transparent_74%)] blur-2xl"
          />
          <Image
            src="/signupbuilding.png"
            alt="EliteStay curated residence"
            fill
            priority
            sizes="48vw"
            className="relative z-10 object-contain object-left-bottom translate-y-[18%] -translate-x-[3%] scale-[1.04] drop-shadow-[0_24px_48px_rgba(18,8,45,0.45)]"
          />
        </div>

        {/* Main Split Container */}
        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Branding Panel */}
          <aside className="hidden lg:flex lg:col-span-6 flex-col items-start self-start pt-4 xl:pt-6 pb-48 xl:pb-56 text-white space-y-6 pr-4">
            <Link href="/" className="inline-flex items-center gap-2.5 w-fit">
              <Home className="h-6 w-6 text-white drop-shadow-sm" />
              <span className="text-xl font-bold tracking-tight text-white drop-shadow-sm">
                EliteStay
              </span>
            </Link>

            <div className="space-y-4 pt-2">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-violet-100 shadow-sm shadow-indigo-950/25 backdrop-blur-md">
                India&apos;s Long-Term Stay Platform
              </span>

              <h1 className="text-4xl xl:text-[46px] font-bold tracking-tight leading-[1.12] text-white drop-shadow-[0_2px_12px_rgba(18,9,45,0.35)]">
                Create your
                <br />
                <span className="text-violet-200">EliteStay</span> account
              </h1>

              <p className="text-base text-violet-100/90 max-w-md leading-relaxed">
                Find, book, or list verified PGs, hostels, and coliving spaces
                across India.
              </p>
            </div>

            {/* 3 Horizontal Feature Badges with vertical dividers */}
            <div className="flex items-center gap-5 pt-2">
              {SIGNUP_FEATURES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Fragment key={item.label}>
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/12 shadow-md shadow-indigo-950/25 backdrop-blur-md">
                        <Icon className="h-4 w-4 text-violet-50" />
                      </span>
                      <span className="whitespace-pre-line text-xs font-semibold leading-tight text-violet-50">
                        {item.label}
                      </span>
                    </div>
                    {idx < SIGNUP_FEATURES.length - 1 && (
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
            <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-[0_28px_70px_-15px_rgba(38,17,84,0.42),0_10px_28px_-10px_rgba(88,43,178,0.25)] ring-1 ring-white/70 max-h-[calc(100dvh-2rem)] overflow-y-auto">
              {children}
            </div>
          </main>
        </div>
      </div>
    );
  }

  // Sign In & Auth Recovery: Light Hospitality Editorial Split-Screen with Organic Asymmetric Curve
  return (
    <div className="flex min-h-screen bg-white lg:h-[100dvh] lg:overflow-hidden">
      {/* Left Light Editorial Showcase Panel */}
      <aside className="relative hidden lg:flex lg:w-[46%] xl:w-[48%] flex-col justify-between overflow-hidden bg-white p-10 xl:p-12 text-slate-900">
        {/* Crisp Vector SVG Backdrop + Layered Violet Sweep + Organic Curved Cutout */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 1000"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient
              id="signinBaseGrad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#efe9fe" />
              <stop offset="55%" stopColor="#f7f4ff" />
              <stop offset="100%" stopColor="#e9dfff" />
            </linearGradient>
            <linearGradient
              id="signinVioletSweep"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#8b7cf6" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#7c68ee" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient
              id="signinCurveEdge"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#c4b5fd" />
              <stop offset="55%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#d8b4fe" />
            </linearGradient>
            <clipPath id="signinPanelClip" clipPathUnits="objectBoundingBox">
              <path d="M 0,0 L 0.79375,0 C 0.93125,0.16 0.99,0.34 0.95625,0.54 C 0.9225,0.74 0.79375,0.89 0.6125,1 L 0,1 Z" />
            </clipPath>
          </defs>

          {/* Base pale-lavender surface clipped to the organic curve */}
          <path
            d="M 0,0 L 635,0 C 745,160 792,340 765,540 C 738,740 635,890 490,1000 L 0,1000 Z"
            fill="url(#signinBaseGrad)"
          />

          {/* Upper-right layered violet geometric sweep */}
          <path
            d="M 300,0 L 635,0 C 745,160 792,340 765,540 C 745,680 685,800 590,900 C 575,700 580,520 560,360 C 535,200 415,90 300,0 Z"
            fill="url(#signinVioletSweep)"
          />
          <path
            d="M 380,0 L 635,0 C 745,160 792,340 765,540 C 738,740 635,890 490,1000 L 455,1000 C 565,795 612,590 596,375 C 580,195 495,85 380,0 Z"
            fill="url(#signinCurveEdge)"
            fillOpacity="0.45"
          />
        </svg>

        {/* Bottom-left modern purple-lit building clipped inside the organic curve */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            clipPath: 'url(#signinPanelClip)',
            WebkitClipPath: 'url(#signinPanelClip)',
          }}
        >
          <div className="absolute bottom-0 left-0 h-[58%] w-[92%]">
            <Image
              src="/signupbuilding.png"
              alt="EliteStay modern residence"
              fill
              priority
              sizes="44vw"
              className="object-contain object-left-bottom translate-y-[12%] -translate-x-[2%] scale-[1.06]"
            />
          </div>
          {/* Soft pale-lavender editorial fade behind the feature rows so text stays crisp */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_52%,rgba(247,244,255,0.92)_0%,rgba(247,244,255,0.65)_36%,transparent_64%)]"
          />
        </div>

        {/* Top Brand Lockup */}
        <div className="relative z-20">
          <Link href="/" className="inline-flex items-center gap-3">
            <Home className="h-8 w-8 text-violet-600" />
            <span className="text-2xl xl:text-[26px] font-bold tracking-tight text-slate-950">
              EliteStay
            </span>
          </Link>
        </div>

        {/* Center Editorial Story & Benefits (kept cleanly inside pale-lavender zone) */}
        <div className="relative z-20 space-y-7 my-auto py-6 max-w-[330px]">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">
              Long-Term Stay Platform
            </p>
            <div className="h-0.5 w-9 rounded-full bg-violet-600" />
            <h1 className="pt-1 text-3xl xl:text-[42px] font-extrabold tracking-tight leading-[1.1] text-slate-950 whitespace-nowrap">
              Find. Book. <span className="text-violet-600">Stay.</span>
            </h1>
            <p className="text-base xl:text-[17px] text-slate-600 max-w-[290px] leading-relaxed">
              Premium stays for modern residents and travelers.
            </p>
          </div>

          <ul className="space-y-4">
            {SIGNIN_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="flex items-center gap-3.5 text-[15px] font-medium text-slate-800"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-violet-200/75 bg-violet-100/95 text-violet-600 shadow-xs">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>{item.label}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Bottom Dark Translucent Trust Card */}
        <div className="relative z-20 inline-flex w-fit min-w-[295px] items-center gap-3.5 rounded-2xl border border-white/20 bg-[#1e192b]/85 px-5 py-3.5 text-white shadow-xl backdrop-blur-md">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/25 text-violet-200">
            <Users className="h-5 w-5" />
          </span>
          <span aria-hidden="true" className="h-8 w-px bg-white/25" />
          <div className="leading-snug">
            <div className="text-xs text-slate-300">Trusted by</div>
            <div className="text-sm font-semibold text-white">
              10,000+ residents across India
            </div>
          </div>
        </div>
      </aside>

      {/* Right Authentication Panel */}
      <main className="relative z-10 -ml-px flex flex-1 flex-col justify-center bg-white px-6 py-10 sm:px-10 lg:px-12 xl:px-16 overflow-y-auto overflow-x-hidden">
        {/* Crisp organic lavender corner accents on desktop */}
        <svg
          aria-hidden="true"
          viewBox="0 0 260 260"
          className="pointer-events-none absolute top-0 right-0 hidden h-48 w-48 lg:block"
        >
          <path
            d="M92,0 C110,72 168,118 260,145 L260,0 Z"
            fill="#e9d5ff"
            fillOpacity="0.6"
          />
          <path
            d="M148,0 C165,48 205,82 260,104 L260,0 Z"
            fill="#c4b5fd"
            fillOpacity="0.6"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 280 260"
          className="pointer-events-none absolute bottom-0 right-0 hidden h-48 w-52 lg:block"
        >
          <path
            d="M80,260 C125,185 190,145 280,132 L280,260 Z"
            fill="#c4b5fd"
            fillOpacity="0.65"
          />
        </svg>

        {/* Compact mobile brand header */}
        <div className="mb-6 flex justify-center lg:hidden">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
              <Home className="h-4 w-4" />
            </span>
            <span className="text-lg font-bold tracking-tight text-slate-950">
              EliteStay
            </span>
          </Link>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[420px]">
          {children}
        </div>
      </main>
    </div>
  );
}
