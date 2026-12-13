import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Container } from '@/components/layout/Container';

export const metadata: Metadata = {
  title: 'Changelogs | EliteStay',
  description:
    'Product updates, performance improvements, and platform releases across EliteStay.',
};

type ChangeTag = 'New' | 'Improved' | 'Security';

interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  summary: string;
  tag: ChangeTag;
  highlights: string[];
}

const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: 'v1.4.0',
    date: 'December 2026',
    title: 'Redesigned Sign In & Sign Up Experience',
    summary:
      'Distinct, purpose-built authentication pages with clearer visual hierarchy, faster password checks, and elevated brand presentation.',
    tag: 'New',
    highlights: [
      'Introduced a split-screen Sign In showcase with a layered violet geometric chevron divider.',
      'Launched a dedicated Sign Up layout featuring atmospheric geometric depth and a transparent residence cutout.',
      'Added live password requirement indicators and inline show/hide toggles.',
    ],
  },
  {
    version: 'v1.3.0',
    date: 'December 2026',
    title: 'Smart Version Detection & Client Cache Resilience',
    summary:
      'Automatic deployment detection ensures residents always run the latest build without stale browser cache.',
    tag: 'Improved',
    highlights: [
      'Added top-positioned smart update notification banner with one-click cache refresh.',
      'Implemented automatic build version detection via /api/version without manual environment overrides.',
      'Added dedicated Changelogs page to track platform improvements.',
    ],
  },
  {
    version: 'v1.2.0',
    date: 'December 2026',
    title: 'Home Hero, Offers Carousel & Strict Search',
    summary:
      'Upgraded discovery flows with an interactive offers banner, highlighted accommodation categories, and stricter map and city filtering.',
    tag: 'Improved',
    highlights: [
      'Added auto-scrolling offers carousel with smart navigation controls on the home screen.',
      'Enforced strict search matching and constrained map canvas panning within active city boundaries.',
      'Restricted public discovery to verified listings in active cities only.',
      'Added a structured footer with direct links to accommodation categories and active cities.',
    ],
  },
  {
    version: 'v1.1.0',
    date: 'December 2026',
    title: 'Booking & Session Security Hardening',
    summary:
      'Strengthened reservation authorization, idempotency scoping, and payment capture ordering across server boundaries.',
    tag: 'Security',
    highlights: [
      'Enforced authenticated server client usage and strict guest identity derivation on booking actions.',
      'Scoped idempotency checks to the authenticated guest and aligned distributed booking lock intervals.',
      'Enforced capture-before-confirmation state transitions.',
    ],
  },
];

const TAG_STYLES: Record<ChangeTag, { badge: string; icon: typeof Sparkles }> =
  {
    New: {
      badge: 'bg-violet-100 text-violet-700 border-violet-200',
      icon: Sparkles,
    },
    Improved: {
      badge: 'bg-sky-100 text-sky-700 border-sky-200',
      icon: Zap,
    },
    Security: {
      badge: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      icon: ShieldCheck,
    },
  };

export default function ChangelogsPage() {
  return (
    <div className="bg-gradient-to-b from-violet-50/50 via-white to-slate-50/60 min-h-screen py-12 sm:py-16">
      <Container className="max-w-4xl">
        {/* Page Header */}
        <div className="space-y-4 pb-10 border-b border-slate-200/80">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-100/80 px-3 py-1 text-xs font-semibold text-violet-700">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Release Notes</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                What&apos;s new in EliteStay
              </h1>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
                Follow our latest product releases, search and map improvements,
                and platform security updates.
              </p>
            </div>

            <Link
              href="/s"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-slate-800 w-fit shrink-0"
            >
              <MapPin className="h-4 w-4 text-violet-300" />
              <span>Explore Stays</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Release Timeline */}
        <div className="mt-10 space-y-8">
          {CHANGELOG_ENTRIES.map((entry) => {
            const tagMeta = TAG_STYLES[entry.tag];
            const TagIcon = tagMeta.icon;

            return (
              <article
                key={entry.version}
                className="relative rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-bold tracking-wide text-white">
                      {entry.version}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${tagMeta.badge}`}
                    >
                      <TagIcon className="h-3 w-3" />
                      {entry.tag}
                    </span>
                  </div>
                  <time className="text-xs font-medium text-slate-500">
                    {entry.date}
                  </time>
                </div>

                <h2 className="text-xl font-bold tracking-tight text-slate-950">
                  {entry.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {entry.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                  {entry.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-600 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
