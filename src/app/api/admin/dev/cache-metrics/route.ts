import { NextResponse } from 'next/server';
import { isHealthy } from '@/lib/redis/health';
import {
  cacheSetCounter,
  dbFallbackCounter,
  cacheStaleServeCounter,
} from '@/lib/redis/metrics';
import { getProviderType } from '@/lib/redis/client';
import {
  CIRCUIT_FAILURE_THRESHOLD,
  CIRCUIT_COOLDOWN_MS,
} from '@/lib/redis/config';
import { checkAdmin } from '@/features/auth/server/auth-helpers';

export const dynamic = 'force-dynamic';

export async function GET() {
  const auth = await checkAdmin();
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const health = await isHealthy();

  return NextResponse.json({
    timestamp: new Date().toISOString(),
    provider: getProviderType(),
    health,
    config: {
      circuitBreaker: {
        failureThreshold: CIRCUIT_FAILURE_THRESHOLD,
        cooldownMs: CIRCUIT_COOLDOWN_MS,
      },
    },
    metrics: {
      writes: cacheSetCounter.get(),
      staleServes: cacheStaleServeCounter.get(),
      dbFallbacks: dbFallbackCounter.get(),
    },
  });
}
