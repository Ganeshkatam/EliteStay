import { describe, it, expect } from 'vitest';
import { validateRedisTlsUrl } from '@/lib/redis/providers/ioredis-provider';

describe('Redis Cache TLS Enforcement', () => {
  it('accepts rediss:// TLS URLs for remote clusters', () => {
    const { parsed, isLocal } = validateRedisTlsUrl(
      'rediss://default:secret@example.upstash.io:6379'
    );
    expect(parsed.protocol).toBe('rediss:');
    expect(parsed.hostname).toBe('example.upstash.io');
    expect(isLocal).toBe(false);
  });

  it('rejects plaintext redis:// URLs for remote hosts', () => {
    expect(() =>
      validateRedisTlsUrl('redis://default:secret@example.upstash.io:6379')
    ).toThrow(/TLS is required/);
  });

  it('rejects unsupported protocols or malformed URLs', () => {
    expect(() => validateRedisTlsUrl('http://localhost:6379')).toThrow(
      /Unsupported protocol/
    );
    expect(() => validateRedisTlsUrl('not-a-url')).toThrow(/Invalid REDIS_URL/);
  });
});
