'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, MapPin, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/layout/Container';

const EXPLORE_LINKS = [
  { label: 'All Stays', href: '/s' },
  { label: 'Paying Guest (PG)', href: '/s?accommodationType=pg' },
  { label: 'Co-Living Studios', href: '/s?accommodationType=coliving' },
  { label: 'Furnished Apartments', href: '/s?accommodationType=apartment' },
  { label: 'Student Hostels', href: '/s?accommodationType=hostel' },
] as const;

const CITY_LINKS = [
  { label: 'Bangalore', href: '/s?city=Bangalore' },
  { label: 'Hyderabad', href: '/s?city=Hyderabad' },
  { label: 'Pune', href: '/s?city=Pune' },
  { label: 'Chennai', href: '/s?city=Chennai' },
] as const;

const HOST_AND_ACCOUNT_LINKS = [
  { label: 'List Your Property', href: '/host/start' },
  { label: 'Host Dashboard', href: '/host' },
  { label: 'Resident Portal', href: '/resident' },
  { label: 'Changelogs', href: '/changelogs' },
  { label: 'Log In', href: '/login' },
  { label: 'Create Account', href: '/signup' },
] as const;

export function GuestFooter() {
  const pathname = usePathname();

  if (
    pathname === '/s' ||
    pathname?.startsWith('/s/') ||
    pathname?.startsWith('/users')
  ) {
    return null;
  }

  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-950 text-slate-300">
      <Container className="py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-slate-950 shadow-sm">
                <Home className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold tracking-tight">
                EliteStay
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Verified long-term accommodation across India. Transparent monthly
              leases, zero brokerage, and move-in ready homes built for students
              and working professionals.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified Hosts
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1">
                <MapPin className="h-3.5 w-3.5 text-amber-300" />
                India · INR (₹)
              </span>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Discover
              </h3>
              <ul className="space-y-2.5 text-sm">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Active Cities
              </h3>
              <ul className="space-y-2.5 text-sm">
                {CITY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Platform
              </h3>
              <ul className="space-y-2.5 text-sm">
                {HOST_AND_ACCOUNT_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Support Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} EliteStay. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/users/settings/privacy"
              className="hover:text-white transition-colors"
            >
              Privacy Settings
            </Link>
            <Link
              href="/users/settings/data"
              className="hover:text-white transition-colors"
            >
              Data &amp; Security
            </Link>
            <a
              href="mailto:support@elitestay.in"
              className="hover:text-white transition-colors"
            >
              support@elitestay.in
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
