import {
  ALLOWED_CORS_HEADERS,
  ALLOWED_CORS_METHODS,
  ALLOWED_ORIGIN_HOSTS,
  PRIMARY_ORIGIN,
} from '@/config/origins';

export interface OriginValidationResult {
  allowed: boolean;
  origin: string | null;
  reason?: string;
}

function stripPort(host: string): string {
  const colonIndex = host.lastIndexOf(':');
  if (colonIndex === -1) return host;
  // Handle IPv6 brackets if ever passed, otherwise strip :port
  if (host.includes(']') && colonIndex < host.indexOf(']')) {
    return host;
  }
  return host.slice(0, colonIndex);
}

/**
 * Checks whether a hostname is a local development host where plain HTTP is permitted.
 */
export function isLocalDevHostname(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase();
  return (
    normalized === 'localhost' ||
    normalized === '127.0.0.1' ||
    normalized === 'grkone' ||
    normalized.endsWith('.localhost')
  );
}

/**
 * Extracts and normalizes `host` (hostname[:port]) from a full origin URL or bare host string.
 */
export function extractHostFromOrigin(originOrHost: string): string | null {
  const trimmed = originOrHost.trim();
  if (!trimmed || trimmed === 'null') return null;

  try {
    const hasScheme = /^https?:\/\//i.test(trimmed);
    if (!hasScheme && (trimmed.includes('://') || trimmed.includes('/'))) {
      return null;
    }
    const parsed = new URL(hasScheme ? trimmed : `https://${trimmed}`);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    if (!parsed.host) return null;
    return parsed.host.toLowerCase();
  } catch {
    return null;
  }
}

/**
 * Matches a normalized `host` (e.g. `app.grkone.com` or `localhost:3000`)
 * against an allowlist pattern (exact host or `*.domain` wildcard).
 */
export function matchesHostPattern(host: string, pattern: string): boolean {
  const normalizedHost = host.trim().toLowerCase();
  const normalizedPattern = pattern.trim().toLowerCase();

  if (!normalizedHost || !normalizedPattern) return false;
  if (normalizedHost === normalizedPattern) return true;

  if (normalizedPattern.startsWith('*.')) {
    const baseDomain = normalizedPattern.slice(2);
    if (!baseDomain) return false;
    const hostnameOnly = stripPort(normalizedHost);
    return hostnameOnly.endsWith(`.${baseDomain}`);
  }

  return false;
}

/**
 * Returns true if the given host (or host:port) matches the internal origin allowlist.
 */
export function isHostAllowed(host: string | null | undefined): boolean {
  if (!host) return false;
  const normalized = extractHostFromOrigin(host);
  if (!normalized) return false;

  return ALLOWED_ORIGIN_HOSTS.some((pattern) =>
    matchesHostPattern(normalized, pattern)
  );
}

/**
 * Validates a full HTTP(S) `Origin` header value against the internal allowlist.
 * Plain `http:` is only accepted for local development hostnames.
 */
export function isOriginAllowed(origin: string | null | undefined): boolean {
  if (!origin) return false;
  const trimmed = origin.trim();
  if (!trimmed || trimmed === 'null') return false;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false;
    }
    if (parsed.protocol === 'http:' && !isLocalDevHostname(parsed.hostname)) {
      return false;
    }
    return isHostAllowed(parsed.host);
  } catch {
    return false;
  }
}

/**
 * Returns the normalized origin if allowed, otherwise falls back to `PRIMARY_ORIGIN`.
 */
export function resolveSafeOrigin(origin: string | null | undefined): string {
  if (!origin || !isOriginAllowed(origin)) {
    return PRIMARY_ORIGIN;
  }
  return new URL(origin.trim()).origin;
}

/**
 * Builds standard CORS response headers for an already-validated origin.
 */
export function buildCorsHeaders(origin: string): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': origin,
    Vary: 'Origin',
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Methods': ALLOWED_CORS_METHODS.join(', '),
    'Access-Control-Allow-Headers': ALLOWED_CORS_HEADERS.join(', '),
  };
}

/**
 * Validates the `Origin` header of an incoming request against the internal allowlist.
 * Requests without an `Origin` header (same-origin navigation, non-browser clients) are permitted.
 */
export function validateRequestOrigin(
  request: Pick<Request, 'headers'>
): OriginValidationResult {
  const origin = request.headers.get('origin');
  if (!origin) {
    return { allowed: true, origin: null };
  }

  if (!isOriginAllowed(origin)) {
    return {
      allowed: false,
      origin,
      reason: 'Origin not in internal allowlist',
    };
  }

  return {
    allowed: true,
    origin: new URL(origin.trim()).origin,
  };
}
