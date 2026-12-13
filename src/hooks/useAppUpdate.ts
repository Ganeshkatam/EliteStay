'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { BrowserCache } from '@/lib/cache/browser-cache';
import { APP_VERSION } from '@/config/version';

const CHECK_INTERVAL_MS = 3 * 60 * 1000; // Check every 3 minutes
const MIN_CHECK_COOLDOWN_MS = 30 * 1000; // Throttle focus/visibility checks
const DISMISSED_VERSION_KEY = 'elitestay:dismissed_app_version';

export function isNewerBuildDetected(
  runningVersion: string,
  serverVersion: string | null | undefined
): boolean {
  if (!serverVersion) return false;
  return runningVersion.trim() !== serverVersion.trim();
}

export function useAppUpdate() {
  const [latestVersion, setLatestVersion] = useState<string | null>(null);
  const [dismissedVersion, setDismissedVersion] = useState<string | null>(
    () => {
      if (typeof window !== 'undefined') {
        try {
          return window.sessionStorage.getItem(DISMISSED_VERSION_KEY);
        } catch {
          return null;
        }
      }
      return null;
    }
  );
  const [isUpdating, setIsUpdating] = useState(false);

  // If the client bundle already has a build-suffixed version (e.g. 1.0.0+abc1234),
  // compare directly against it; otherwise anchor on the first server response.
  const hasBuildSpecificClientVersion = APP_VERSION.includes('+');
  const baselineVersionRef = useRef<string | null>(
    hasBuildSpecificClientVersion ? APP_VERSION : null
  );
  const lastCheckAtRef = useRef<number>(0);

  useEffect(() => {
    let isCancelled = false;

    async function queryVersion(force = false) {
      const now = Date.now();
      if (!force && now - lastCheckAtRef.current < MIN_CHECK_COOLDOWN_MS) {
        return;
      }
      lastCheckAtRef.current = now;

      try {
        const res = await fetch(`/api/version?_t=${now}`, {
          cache: 'no-store',
          headers: {
            'Cache-Control': 'no-cache',
            Pragma: 'no-cache',
          },
        });

        if (!res.ok || isCancelled) return;

        const data = await res.json();
        const currentServerVersion = data?.version as string | undefined;

        if (!currentServerVersion || isCancelled) return;

        if (baselineVersionRef.current === null) {
          baselineVersionRef.current = currentServerVersion;
          return;
        }

        if (
          isNewerBuildDetected(baselineVersionRef.current, currentServerVersion)
        ) {
          setLatestVersion(currentServerVersion);
        }
      } catch {
        // Network errors or offline states ignored gracefully
      }
    }

    const initialTimer = setTimeout(() => {
      queryVersion(true);
    }, 1500);

    const intervalId = setInterval(() => {
      queryVersion(true);
    }, CHECK_INTERVAL_MS);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        queryVersion(false);
      }
    };

    const handleFocus = () => {
      queryVersion(false);
    };

    window.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', handleFocus);

    return () => {
      isCancelled = true;
      clearTimeout(initialTimer);
      clearInterval(intervalId);
      window.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  const applyUpdate = useCallback(() => {
    setIsUpdating(true);
    BrowserCache.clear();
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.removeItem(DISMISSED_VERSION_KEY);
      } catch {
        // Ignore storage errors
      }
      window.location.reload();
    }
  }, []);

  const dismiss = useCallback(() => {
    if (!latestVersion) return;
    setDismissedVersion(latestVersion);
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem(DISMISSED_VERSION_KEY, latestVersion);
      } catch {
        // Ignore storage errors
      }
    }
  }, [latestVersion]);

  const updateAvailable =
    latestVersion !== null && latestVersion !== dismissedVersion;

  return {
    updateAvailable,
    latestVersion,
    isUpdating,
    applyUpdate,
    dismiss,
  };
}
