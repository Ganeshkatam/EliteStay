'use client';

import { useAppUpdate } from '@/hooks/useAppUpdate';
import { Sparkles, RefreshCw, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AppUpdatePrompt() {
  const { updateAvailable, latestVersion, isUpdating, applyUpdate, dismiss } =
    useAppUpdate();

  if (!updateAvailable) {
    return null;
  }

  return (
    <aside
      role="status"
      aria-live="polite"
      aria-label="Application update notification"
      className="fixed bottom-20 left-4 right-4 sm:right-auto sm:left-6 md:bottom-6 z-50 max-w-sm rounded-2xl border border-slate-700/80 bg-slate-900/95 p-4 text-white shadow-2xl backdrop-blur-md transition-all duration-300 animate-in fade-in slide-in-from-bottom-5"
    >
      <div className="flex items-start gap-3.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
          <Sparkles className="h-5 w-5" />
        </div>

        <div className="flex-1 min-w-0 pr-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-semibold tracking-tight text-white">
              Update Available
            </h4>
            {latestVersion && (
              <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-[10px] font-mono font-semibold text-indigo-300 border border-indigo-500/30 truncate max-w-[140px]">
                v{latestVersion}
              </span>
            )}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            A new version of EliteStay is ready. Refresh to load the latest
            improvements and clear stale cache.
          </p>

          <div className="mt-3.5 flex items-center gap-2">
            <button
              type="button"
              disabled={isUpdating}
              onClick={applyUpdate}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-900 shadow-md transition-all hover:bg-slate-100 active:scale-95 disabled:opacity-70"
            >
              <RefreshCw
                className={cn('h-3.5 w-3.5', isUpdating && 'animate-spin')}
              />
              <span>{isUpdating ? 'Refreshing...' : 'Update Now'}</span>
            </button>
            <button
              type="button"
              disabled={isUpdating}
              onClick={dismiss}
              className="rounded-xl px-3 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:bg-slate-800 hover:text-white disabled:opacity-50"
            >
              Later
            </button>
          </div>
        </div>

        <button
          type="button"
          disabled={isUpdating}
          onClick={dismiss}
          aria-label="Close update notification"
          className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white disabled:opacity-50"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}
