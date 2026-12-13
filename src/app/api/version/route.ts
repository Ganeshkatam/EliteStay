import { NextResponse } from 'next/server';
import { detectAppVersion } from '@/lib/version/detect-version';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const DETECTED_VERSION = detectAppVersion();

export async function GET() {
  return NextResponse.json(
    {
      version: DETECTED_VERSION.fullVersion,
      appVersion: DETECTED_VERSION.version,
      buildId: DETECTED_VERSION.buildId,
      commitSha: DETECTED_VERSION.commitSha,
      source: DETECTED_VERSION.source,
      timestamp: Date.now(),
      status: 'ok',
    },
    {
      headers: {
        'Cache-Control':
          'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
        Pragma: 'no-cache',
        Expires: '0',
      },
    }
  );
}
