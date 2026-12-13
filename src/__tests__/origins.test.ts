import { describe, it, expect } from 'vitest';
import { ALLOWED_ORIGIN_HOSTS, PRIMARY_ORIGIN } from '@/config/origins';
import {
  buildCorsHeaders,
  extractHostFromOrigin,
  isHostAllowed,
  isOriginAllowed,
  matchesHostPattern,
  resolveSafeOrigin,
  validateRequestOrigin,
} from '@/lib/security/origins';

describe('Internal Origins Configuration & Security', () => {
  it('includes grkone and core hosts without any tomesphere references', () => {
    expect(ALLOWED_ORIGIN_HOSTS).toContain('grkone');
    expect(ALLOWED_ORIGIN_HOSTS).toContain('grkone.com');
    expect(ALLOWED_ORIGIN_HOSTS).toContain('*.grkone.com');
    expect(ALLOWED_ORIGIN_HOSTS).toContain('grkone.in');
    expect(ALLOWED_ORIGIN_HOSTS).toContain('*.grkone.in');
    expect(ALLOWED_ORIGIN_HOSTS).toContain('grkone.vercel.app');
    expect(ALLOWED_ORIGIN_HOSTS).toContain('*.grkone.vercel.app');
    expect(ALLOWED_ORIGIN_HOSTS).toContain('elite-stay-one.vercel.app');

    const hasTomesphere = ALLOWED_ORIGIN_HOSTS.some((h) =>
      h.toLowerCase().includes('tomesphere')
    );
    expect(hasTomesphere).toBe(false);
  });

  it('extracts and normalizes hosts from origins and bare host strings', () => {
    expect(extractHostFromOrigin('https://grkone.com')).toBe('grkone.com');
    expect(extractHostFromOrigin('http://localhost:3000/')).toBe(
      'localhost:3000'
    );
    expect(extractHostFromOrigin('app.grkone.vercel.app')).toBe(
      'app.grkone.vercel.app'
    );
    expect(extractHostFromOrigin('null')).toBeNull();
    expect(extractHostFromOrigin('javascript:alert(1)')).toBeNull();
    expect(extractHostFromOrigin('')).toBeNull();
  });

  it('matches exact and wildcard subdomain patterns safely', () => {
    expect(matchesHostPattern('app.grkone.com', '*.grkone.com')).toBe(true);
    expect(matchesHostPattern('sub.app.grkone.com:8443', '*.grkone.com')).toBe(
      true
    );
    expect(matchesHostPattern('evilgrkone.com', '*.grkone.com')).toBe(false);
    expect(matchesHostPattern('grkone.localhost:3000', '*.localhost')).toBe(
      true
    );
  });

  it('validates allowed HTTPS and local HTTP origins and rejects untrusted origins', () => {
    expect(isOriginAllowed('https://grkone.com')).toBe(true);
    expect(isOriginAllowed('https://app.grkone.com')).toBe(true);
    expect(isOriginAllowed('https://grkone.in')).toBe(true);
    expect(isOriginAllowed('https://grkone.vercel.app')).toBe(true);
    expect(isOriginAllowed('https://preview.grkone.vercel.app')).toBe(true);
    expect(isOriginAllowed('https://elite-stay-one.vercel.app')).toBe(true);
    expect(isOriginAllowed('http://localhost:3000')).toBe(true);
    expect(isOriginAllowed('http://127.0.0.1:3001')).toBe(true);
    expect(isOriginAllowed('http://grkone.localhost:3000')).toBe(true);

    // Non-local HTTP should be rejected
    expect(isOriginAllowed('http://grkone.com')).toBe(false);
    // Untrusted and legacy origins should be rejected
    expect(isOriginAllowed('https://tomesphere.com')).toBe(false);
    expect(isOriginAllowed('https://evil.example.com')).toBe(false);
    expect(isOriginAllowed('null')).toBe(false);
    expect(isOriginAllowed(undefined)).toBe(false);
  });

  it('validates hosts directly', () => {
    expect(isHostAllowed('grkone.com')).toBe(true);
    expect(isHostAllowed('api.grkone.in')).toBe(true);
    expect(isHostAllowed('tomesphere.com')).toBe(false);
  });

  it('resolves safe redirect origins with PRIMARY_ORIGIN fallback', () => {
    expect(resolveSafeOrigin('https://app.grkone.com')).toBe(
      'https://app.grkone.com'
    );
    expect(resolveSafeOrigin('http://localhost:3000')).toBe(
      'http://localhost:3000'
    );
    expect(resolveSafeOrigin('https://evil.example.com')).toBe(PRIMARY_ORIGIN);
    expect(resolveSafeOrigin(null)).toBe(PRIMARY_ORIGIN);
  });

  it('validates request origins and builds CORS headers', () => {
    const allowedReq = new Request(
      'https://elite-stay-one.vercel.app/api/test',
      {
        headers: { origin: 'https://app.grkone.com' },
      }
    );
    expect(validateRequestOrigin(allowedReq)).toEqual({
      allowed: true,
      origin: 'https://app.grkone.com',
    });

    const blockedReq = new Request(
      'https://elite-stay-one.vercel.app/api/test',
      {
        headers: { origin: 'https://tomesphere.com' },
      }
    );
    expect(validateRequestOrigin(blockedReq)).toEqual({
      allowed: false,
      origin: 'https://tomesphere.com',
      reason: 'Origin not in internal allowlist',
    });

    const noOriginReq = new Request(
      'https://elite-stay-one.vercel.app/api/test'
    );
    expect(validateRequestOrigin(noOriginReq)).toEqual({
      allowed: true,
      origin: null,
    });

    const cors = buildCorsHeaders('https://app.grkone.com');
    expect(cors['Access-Control-Allow-Origin']).toBe('https://app.grkone.com');
    expect(cors['Access-Control-Allow-Credentials']).toBe('true');
    expect(cors['Vary']).toBe('Origin');
  });
});
