import { NextResponse } from 'next/server';
import {
  activeRequestsGauge,
  memoryGauge,
  requestLatencyHistogram,
  requestCounter,
  cacheHitCounter,
  cacheMissCounter,
  errorCounter,
  getMemoryConsumptionMB,
} from '@/lib/observability';
import { checkAdmin } from '@/features/auth/server/auth-helpers';
import { timingSafeEqualString } from '@/lib/security/timing-safe';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization') || '';
  const xSecret = request.headers.get('x-metrics-secret') || '';
  const token = authHeader.startsWith('Bearer ')
    ? authHeader.substring(7)
    : xSecret;
  const metricsSecret = process.env.METRICS_SECRET;

  const isAuthorizedBySecret =
    Boolean(metricsSecret) && timingSafeEqualString(token, metricsSecret);

  let isAuthorized = isAuthorizedBySecret;
  if (!isAuthorized) {
    const adminCheck = await checkAdmin();
    if (adminCheck.authorized) {
      isAuthorized = true;
    }
  }

  if (!isAuthorized) {
    return NextResponse.json({ status: 'ok' }, { status: 200 });
  }
  const hits = cacheHitCounter.get();
  const misses = cacheMissCounter.get();
  const totalCache = hits + misses;
  const cacheHitRate = totalCache > 0 ? (hits / totalCache).toFixed(2) : '0.00';

  const latencyStats = requestLatencyHistogram.getStats();

  const currentMemory = getMemoryConsumptionMB();
  memoryGauge.set(currentMemory);

  const healthPayload = {
    status: 'ok',
    uptimeSeconds: Math.floor(process.uptime()),
    memoryMB: currentMemory,
    activeRequests: activeRequestsGauge.get(),
    totalRequests: requestCounter.get(),
    averageLatencyMs: latencyStats.avg,
    p95LatencyMs: latencyStats.p95,
    totalErrors: errorCounter.get(),
    cacheHitRate: parseFloat(cacheHitRate),
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(healthPayload, { status: 200 });
}
