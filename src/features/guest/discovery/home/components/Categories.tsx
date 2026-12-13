import Link from 'next/link';
import * as Icons from 'lucide-react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import {
  getAccommodationTypes,
  AccommodationTypeMapping,
} from '../api/accommodation-type-cache';
import { observeServerComponent } from '@/lib/observability/instrumentation/react-observer';
import { cn } from '@/lib/utils';

interface CategoriesProps {
  categories?: AccommodationTypeMapping[];
}

const CATEGORY_THEMES = [
  {
    iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-200/80',
    hoverBorder: 'hover:border-indigo-400 hover:shadow-indigo-500/10',
    glow: 'from-indigo-500/10',
  },
  {
    iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
    hoverBorder: 'hover:border-emerald-400 hover:shadow-emerald-500/10',
    glow: 'from-emerald-500/10',
  },
  {
    iconBg: 'bg-violet-50 text-violet-600 border-violet-200/80',
    hoverBorder: 'hover:border-violet-400 hover:shadow-violet-500/10',
    glow: 'from-violet-500/10',
  },
  {
    iconBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
    hoverBorder: 'hover:border-amber-400 hover:shadow-amber-500/10',
    glow: 'from-amber-500/10',
  },
  {
    iconBg: 'bg-sky-50 text-sky-600 border-sky-200/80',
    hoverBorder: 'hover:border-sky-400 hover:shadow-sky-500/10',
    glow: 'from-sky-500/10',
  },
  {
    iconBg: 'bg-rose-50 text-rose-600 border-rose-200/80',
    hoverBorder: 'hover:border-rose-400 hover:shadow-rose-500/10',
    glow: 'from-rose-500/10',
  },
] as const;

const FEATURED_SLUGS = new Set(['pg', 'coliving', 'apartment', 'hostel']);

export async function Categories({
  categories: initialCategories,
}: CategoriesProps = {}) {
  return observeServerComponent('Categories', async () => {
    const types = initialCategories ?? (await getAccommodationTypes());

    return (
      <Container className="py-2">
        <div className="rounded-3xl border border-slate-200/80 bg-gradient-to-b from-slate-50/90 to-white p-5 sm:p-7 shadow-xs">
          <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                Explore By Stay Type
              </span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mt-1">
                Browse by category
              </h2>
            </div>
            <Link
              href="/s"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-indigo-600 transition-colors"
            >
              <span>All accommodations</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {types.map((type, idx) => {
              const iconKey = (type.icon || 'home')
                .split('-')
                .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
                .join('');
              const IconComponent =
                (Icons as unknown as Record<string, React.ElementType>)[
                  iconKey
                ] || Icons.Home;

              const theme = CATEGORY_THEMES[idx % CATEGORY_THEMES.length];
              const isFeatured = FEATURED_SLUGS.has(type.slug);

              return (
                <Link
                  key={type.slug}
                  href={`/s?accommodationType=${type.slug}`}
                  className={cn(
                    'group relative overflow-hidden flex flex-col justify-between gap-3 rounded-2xl border bg-white p-4 sm:p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg',
                    isFeatured
                      ? 'border-slate-300/90 ring-1 ring-slate-900/[0.03]'
                      : 'border-slate-200/80',
                    theme.hoverBorder
                  )}
                >
                  <div
                    className={cn(
                      'pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b to-transparent opacity-0 group-hover:opacity-100 transition-opacity',
                      theme.glow
                    )}
                  />

                  <div className="relative z-10 flex items-start justify-between gap-2">
                    <div
                      className={cn(
                        'rounded-xl border p-2.5 transition-transform duration-200 group-hover:scale-105',
                        theme.iconBg
                      )}
                    >
                      <IconComponent className="h-5 w-5" />
                    </div>

                    {isFeatured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-white">
                        <Sparkles className="h-2.5 w-2.5 text-amber-300" />
                        Popular
                      </span>
                    )}
                  </div>

                  <div className="relative z-10 space-y-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-sm sm:text-base font-bold text-slate-900 leading-tight">
                        {type.name}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-slate-900 shrink-0" />
                    </div>
                    {type.description && (
                      <span className="block text-xs text-slate-500 line-clamp-2 leading-snug">
                        {type.description}
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    );
  });
}
