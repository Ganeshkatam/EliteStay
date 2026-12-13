'use client';

import { useState } from 'react';
import { useAppUpdate } from '@/hooks/useAppUpdate';
import {
  Download,
  ExternalLink,
  Home,
  RefreshCw,
  Sparkles,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

function formatDisplayVersion(rawVersion: string | null): string {
  if (!rawVersion) return 'Latest';
  const semver = rawVersion.split('+')[0]?.trim();
  return semver ? `v${semver}` : rawVersion;
}

export function AppUpdatePrompt() {
  const { updateAvailable, latestVersion, isUpdating, applyUpdate, dismiss } =
    useAppUpdate();
  const [showNotes, setShowNotes] = useState(false);

  if (!updateAvailable) {
    return null;
  }

  const versionBadge = formatDisplayVersion(latestVersion);

  return (
    <aside
      role="status"
      aria-live="polite"
      aria-label="Application update notification"
      className="fixed bottom-20 left-1/2 -translate-x-1/2 md:bottom-6 z-50 w-[calc(100vw-2rem)] max-w-4xl rounded-2xl border border-violet-200/90 bg-gradient-to-r from-violet-50/95 via-white/95 to-purple-50/95 p-4 sm:px-5 sm:py-4 text-slate-900 shadow-2xl shadow-violet-950/10 backdrop-blur-md animate-in fade-in slide-in-from-bottom-4 duration-200"
    >
      {/* Top-right NEW VERSION tag */}
      <span className="hidden sm:inline-flex items-center rounded-full bg-emerald-100/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase text-emerald-700 absolute top-2.5 right-10">
        New Version
      </span>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left: Brand Card + Message */}
        <div className="flex items-start sm:items-center gap-4 min-w-0">
          {/* EliteStay Brand Tile */}
          <div className="hidden sm:flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border border-violet-100 bg-white shadow-sm">
            <Home className="h-6 w-6 text-violet-600" />
            <span className="mt-1 text-[10px] font-bold tracking-tight text-slate-900">
              EliteStay
            </span>
          </div>

          <div className="hidden sm:block h-12 w-px bg-violet-200/70 shrink-0" />

          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Sparkles className="h-4 w-4 text-violet-600 shrink-0" />
              <h4 className="text-base sm:text-lg font-bold tracking-tight text-slate-950">
                A new version is available!
              </h4>
              <span className="rounded-full bg-violet-600 px-2.5 py-0.5 text-xs font-semibold text-white shadow-xs">
                {versionBadge}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl">
              We&apos;ve rolled out new features, performance improvements, and
              important fixes.
            </p>
          </div>
        </div>

        {/* Right: Actions + Close */}
        <div className="flex items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowNotes((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 shadow-xs transition-all hover:bg-slate-50 hover:border-slate-300 active:scale-95"
          >
            <span>What&apos;s new</span>
            <ExternalLink className="h-3.5 w-3.5 text-slate-600" />
          </button>

          <button
            type="button"
            disabled={isUpdating}
            onClick={applyUpdate}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-md shadow-violet-600/25 transition-all hover:bg-violet-700 active:scale-95 disabled:opacity-70"
          >
            {isUpdating ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            <span>{isUpdating ? 'Updating...' : 'Update now'}</span>
          </button>

          <button
            type="button"
            disabled={isUpdating}
            onClick={dismiss}
            aria-label="Dismiss update notification"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-violet-100/70 hover:text-slate-900 disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Expandable What's New Details */}
      <div
        className={cn(
          'overflow-hidden transition-all duration-200',
          showNotes
            ? 'mt-3 pt-3 border-t border-violet-200/70 max-h-24'
            : 'max-h-0'
        )}
      >
        <p className="text-xs text-slate-600">
          Latest build ({latestVersion ?? versionBadge}) includes updated
          listing discovery, map rendering optimizations, and security
          enhancements. Refreshing clears stale browser cache automatically.
        </p>
      </div>
    </aside>
  );
}
