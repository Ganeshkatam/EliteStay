import { NextResponse, type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/proxy';
import {
  buildCorsHeaders,
  validateRequestOrigin,
} from '@/lib/security/origins';
import { SecurityEventType } from '@/lib/security/security-events';

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isApiRoute = pathname.startsWith('/api/');
  const originValidation = validateRequestOrigin(request);

  if (
    !originValidation.allowed &&
    (isApiRoute ||
      request.method === 'OPTIONS' ||
      MUTATING_METHODS.has(request.method))
  ) {
    console.warn(`[${SecurityEventType.ORIGIN_VALIDATION_FAILED}]`, {
      origin: originValidation.origin,
      method: request.method,
      path: pathname,
    });
    return NextResponse.json({ error: 'Origin not allowed' }, { status: 403 });
  }

  if (isApiRoute && request.method === 'OPTIONS') {
    const headers = originValidation.origin
      ? buildCorsHeaders(originValidation.origin)
      : undefined;
    return new NextResponse(null, { status: 204, headers });
  }

  // Only handle session refreshing and attach auth context.
  // We do NOT handle business authorization here.
  // That belongs in Server Actions and Route Handlers.
  const response = await updateSession(request);

  if (isApiRoute && originValidation.origin) {
    const corsHeaders = buildCorsHeaders(originValidation.origin);
    for (const [key, value] of Object.entries(corsHeaders)) {
      response.headers.set(key, value);
    }
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/internal (health checks)
     * - _next (Next.js internal mechanics)
     * - static files / assets
     */
    '/((?!api/internal|_next|favicon.ico|.*\\.(?:css|js|svg|png|jpg|jpeg|gif|webp|ico|json|txt|woff2?)$).*)',
  ],
};
