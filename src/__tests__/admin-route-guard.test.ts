import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { requireAdmin, checkAdmin } from '@/features/auth/server/auth-helpers';
import { timingSafeEqualString } from '@/lib/security/timing-safe';
import { GET as getCacheMetrics } from '@/app/api/admin/dev/cache-metrics/route';
import { GET as getMetrics } from '@/app/api/metrics/route';
import { GET as getHealth } from '@/app/api/internal/health/route';

// Mock next/navigation
const mockRedirect = vi.fn((url: string) => {
  const err = new Error(`NEXT_REDIRECT: ${url}`);
  (err as unknown as { digest: string }).digest =
    `NEXT_REDIRECT;replace;${url};307;;`;
  throw err;
});

vi.mock('next/navigation', () => ({
  redirect: (url: string) => mockRedirect(url),
}));

// Mock Supabase server client
let mockUser: { id: string } | null = null;
let mockProfile: { id: string; role: string; full_name: string | null } | null =
  null;

vi.mock('@/lib/supabase/server', () => ({
  createClient: vi.fn(async () => ({
    auth: {
      getUser: vi.fn(async () => ({
        data: { user: mockUser },
        error: null,
      })),
    },
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          single: vi.fn(async () => ({
            data: mockProfile,
            error: null,
          })),
        })),
      })),
    })),
  })),
}));

describe('Admin Route Guards & Endpoint Security', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.clearAllMocks();
    process.env = { ...originalEnv };
    mockUser = null;
    mockProfile = null;
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  describe('Constant-Time String Comparison', () => {
    it('returns true for matching strings', () => {
      expect(
        timingSafeEqualString('secret-token-12345', 'secret-token-12345')
      ).toBe(true);
    });

    it('returns false for mismatched strings of same length', () => {
      expect(
        timingSafeEqualString('secret-token-12345', 'secret-token-99999')
      ).toBe(false);
    });

    it('returns false for strings of differing lengths without throwing', () => {
      expect(timingSafeEqualString('short', 'much-longer-string')).toBe(false);
    });

    it('returns false for empty or nullish strings', () => {
      expect(timingSafeEqualString('', 'secret')).toBe(false);
      expect(timingSafeEqualString(undefined, 'secret')).toBe(false);
      expect(timingSafeEqualString(null, null)).toBe(false);
    });
  });

  describe('Page Guard: requireAdmin()', () => {
    it('redirects signed-out visitors to /login', async () => {
      mockUser = null;
      mockProfile = null;

      await expect(requireAdmin()).rejects.toThrow('NEXT_REDIRECT: /login');
      expect(mockRedirect).toHaveBeenCalledWith('/login');
    });

    it('redirects non-admin users (guest) to /forbidden', async () => {
      mockUser = { id: 'usr-guest-1' };
      mockProfile = {
        id: 'usr-guest-1',
        role: 'guest',
        full_name: 'Regular Guest',
      };

      await expect(requireAdmin()).rejects.toThrow('NEXT_REDIRECT: /forbidden');
      expect(mockRedirect).toHaveBeenCalledWith('/forbidden');
    });

    it('redirects non-admin users (host) to /forbidden', async () => {
      mockUser = { id: 'usr-host-1' };
      mockProfile = {
        id: 'usr-host-1',
        role: 'host',
        full_name: 'Property Host',
      };

      await expect(requireAdmin()).rejects.toThrow('NEXT_REDIRECT: /forbidden');
      expect(mockRedirect).toHaveBeenCalledWith('/forbidden');
    });

    it('allows admin users to proceed and returns profile session', async () => {
      mockUser = { id: 'usr-admin-1' };
      mockProfile = {
        id: 'usr-admin-1',
        role: 'admin',
        full_name: 'Platform Admin',
      };

      const result = await requireAdmin();
      expect(result.user.id).toBe('usr-admin-1');
      expect(result.profile.role).toBe('admin');
      expect(mockRedirect).not.toHaveBeenCalled();
    });
  });

  describe('API Guard: checkAdmin()', () => {
    it('returns 401 Unauthorized for signed-out requests', async () => {
      mockUser = null;
      mockProfile = null;

      const result = await checkAdmin();
      expect(result.authorized).toBe(false);
      if (!result.authorized) {
        expect(result.status).toBe(401);
        expect(result.error).toBe('Unauthorized');
      }
    });

    it('returns 403 Forbidden for non-admin requests', async () => {
      mockUser = { id: 'usr-guest-1' };
      mockProfile = {
        id: 'usr-guest-1',
        role: 'guest',
        full_name: 'Regular Guest',
      };

      const result = await checkAdmin();
      expect(result.authorized).toBe(false);
      if (!result.authorized) {
        expect(result.status).toBe(403);
        expect(result.error).toBe('Forbidden');
      }
    });

    it('returns authorized true with user and profile for admin requests', async () => {
      mockUser = { id: 'usr-admin-1' };
      mockProfile = {
        id: 'usr-admin-1',
        role: 'admin',
        full_name: 'Platform Admin',
      };

      const result = await checkAdmin();
      expect(result.authorized).toBe(true);
      if (result.authorized) {
        expect(result.user.id).toBe('usr-admin-1');
        expect(result.profile.role).toBe('admin');
      }
    });
  });

  describe('Admin Cache Metrics Endpoint: /api/admin/dev/cache-metrics', () => {
    it('returns 401 when caller is unauthenticated', async () => {
      mockUser = null;
      mockProfile = null;

      const response = await getCacheMetrics();
      expect(response.status).toBe(401);
      const json = await response.json();
      expect(json.error).toBe('Unauthorized');
    });

    it('returns 403 when caller is not an admin', async () => {
      mockUser = { id: 'usr-host-1' };
      mockProfile = { id: 'usr-host-1', role: 'host', full_name: 'Host User' };

      const response = await getCacheMetrics();
      expect(response.status).toBe(403);
      const json = await response.json();
      expect(json.error).toBe('Forbidden');
    });

    it('returns 200 with cache diagnostics when caller is an admin', async () => {
      mockUser = { id: 'usr-admin-1' };
      mockProfile = {
        id: 'usr-admin-1',
        role: 'admin',
        full_name: 'Admin User',
      };

      const response = await getCacheMetrics();
      expect(response.status).toBe(200);
      const json = await response.json();
      expect(json.health).toBeDefined();
      expect(json.metrics).toBeDefined();
    });
  });

  describe('System Metrics Endpoint: /api/metrics', () => {
    it('fails closed with 503 when METRICS_SECRET is unset', async () => {
      delete process.env.METRICS_SECRET;

      const req = new Request('http://localhost:3000/api/metrics');
      const res = await getMetrics(req);

      expect(res.status).toBe(503);
      const json = await res.json();
      expect(json.error).toBe('Service Unavailable');
    });

    it('returns 401 when request provides no token', async () => {
      process.env.METRICS_SECRET = 'correct-metrics-secret-key-12345';

      const req = new Request('http://localhost:3000/api/metrics');
      const res = await getMetrics(req);

      expect(res.status).toBe(401);
      const json = await res.json();
      expect(json.error).toBe('Unauthorized');
    });

    it('returns 401 when request provides invalid Bearer token', async () => {
      process.env.METRICS_SECRET = 'correct-metrics-secret-key-12345';

      const req = new Request('http://localhost:3000/api/metrics', {
        headers: { authorization: 'Bearer wrong-secret' },
      });
      const res = await getMetrics(req);

      expect(res.status).toBe(401);
    });

    it('returns 200 JSON when valid Bearer token is provided', async () => {
      process.env.METRICS_SECRET = 'correct-metrics-secret-key-12345';

      const req = new Request('http://localhost:3000/api/metrics', {
        headers: { authorization: 'Bearer correct-metrics-secret-key-12345' },
      });
      const res = await getMetrics(req);

      expect(res.status).toBe(200);
      const json = await res.json();
      expect(json.status).toBe('ok');
      expect(json.metrics).toBeDefined();
    });

    it('returns 200 Prometheus text when format=prometheus is requested', async () => {
      process.env.METRICS_SECRET = 'correct-metrics-secret-key-12345';

      const req = new Request(
        'http://localhost:3000/api/metrics?format=prometheus',
        {
          headers: { 'x-metrics-secret': 'correct-metrics-secret-key-12345' },
        }
      );
      const res = await getMetrics(req);

      expect(res.status).toBe(200);
      const text = await res.text();
      expect(text).toContain('# HELP cache_set_total');
      expect(res.headers.get('content-type')).toContain('text/plain');
    });
  });

  describe('Internal Health Endpoint: /api/internal/health', () => {
    it('returns status ok without sensitive metrics for anonymous uptime monitors', async () => {
      mockUser = null;
      mockProfile = null;
      process.env.METRICS_SECRET = 'metrics-secret-val';

      const req = new Request('http://localhost:3000/api/internal/health');
      const res = await getHealth(req);

      expect(res.status).toBe(200);
      const json = await res.json();
      expect(json).toEqual({ status: 'ok' });
      expect(json.memoryMB).toBeUndefined();
      expect(json.activeRequests).toBeUndefined();
    });

    it('returns detailed metrics when authenticated with valid METRICS_SECRET', async () => {
      process.env.METRICS_SECRET = 'metrics-secret-val';

      const req = new Request('http://localhost:3000/api/internal/health', {
        headers: { authorization: 'Bearer metrics-secret-val' },
      });
      const res = await getHealth(req);

      expect(res.status).toBe(200);
      const json = await res.json();
      expect(json.status).toBe('ok');
      expect(json.memoryMB).toBeDefined();
      expect(json.uptimeSeconds).toBeDefined();
      expect(json.activeRequests).toBeDefined();
    });

    it('returns detailed metrics when authenticated as an admin user', async () => {
      mockUser = { id: 'usr-admin-1' };
      mockProfile = {
        id: 'usr-admin-1',
        role: 'admin',
        full_name: 'Admin User',
      };

      const req = new Request('http://localhost:3000/api/internal/health');
      const res = await getHealth(req);

      expect(res.status).toBe(200);
      const json = await res.json();
      expect(json.status).toBe('ok');
      expect(json.memoryMB).toBeDefined();
      expect(json.uptimeSeconds).toBeDefined();
    });
  });
});
