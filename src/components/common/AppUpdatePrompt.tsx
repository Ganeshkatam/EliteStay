'use client';

import { useAppUpdate } from '@/hooks/useAppUpdate';
import { RefreshCw, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AppUpdatePrompt() {
  const { updateAvailable, isUpdating, applyUpdate, dismiss } = useAppUpdate();

  if (!updateAvailable) {
    return null;
  }

  return (
    <aside
      role="status"
      aria-live="polite"
      aria-label="Application update notification"
      className="fixed bottom-20 left-1/2 -translate-x-1/2 md:bottom-6 z-50 w-fit max-w-[calc(100vw-2rem)] rounded-full border border-slate-200/90 bg-white/95 pl-3.5 pr-2 py-1.5 text-slate-900 shadow-lg shadow-slate-900/10 backdrop-blur-md animate-in fade-in slide-in-from-bottom-3 duration-200"
    >
      <div className="flex items-center gap-3 whitespace-nowrap">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>

        <span className="text-xs font-medium text-slate-700">
          New version ready
        </span>

        <button
          type="button"
          disabled={isUpdating}
          onClick={applyUpdate}
          className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white transition-all hover:bg-slate-800 active:scale-95 disabled:opacity-60"
        >
          <RefreshCw className={cn('h-3 w-3', isUpdating && 'animate-spin')} />
          <span>{isUpdating ? 'Updating' : 'Refresh'}</span>
        </button>

        <button
          type="button"
          disabled={isUpdating}
          onClick={dismiss}
          aria-label="Dismiss update notification"
          className="flex h-6 w-6 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );
}
