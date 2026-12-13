import Redis from 'ioredis';
import type { CacheProvider } from './cache-provider';

const LOCAL_REDIS_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);

export function validateRedisTlsUrl(url: string): {
  parsed: URL;
  isLocal: boolean;
} {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error('[Redis] Invalid REDIS_URL format.');
  }

  if (parsed.protocol !== 'rediss:' && parsed.protocol !== 'redis:') {
    throw new Error(
      `[Redis] Unsupported protocol "${parsed.protocol}". Expected rediss://.`
    );
  }

  const isLocal = LOCAL_REDIS_HOSTS.has(parsed.hostname.toLowerCase());
  const isProd = process.env.NODE_ENV === 'production';

  if (parsed.protocol !== 'rediss:' && (isProd || !isLocal)) {
    throw new Error(
      '[Redis] TLS is required for cache connections: REDIS_URL must use rediss://.'
    );
  }

  return { parsed, isLocal };
}

export class IoRedisProvider implements CacheProvider {
  private readonly client: Redis;

  constructor(url: string) {
    const { parsed } = validateRedisTlsUrl(url);
    const useTls = parsed.protocol === 'rediss:';

    this.client = new Redis(url, {
      ...(useTls
        ? {
            tls: {
              minVersion: 'TLSv1.2',
              rejectUnauthorized: true,
              servername: parsed.hostname,
            },
          }
        : {}),
      maxRetriesPerRequest: 1,
      enableOfflineQueue: true,
      connectTimeout: 5000,
      commandTimeout: 5000,
      retryStrategy(times) {
        return Math.min(times * 100, 3000);
      },
    });

    this.client.on('error', (err) => {
      // Log connection failures as warnings so they don't crash the server
      console.warn('[Redis] Connection error:', err.message);
    });
  }

  async get(key: string): Promise<string | null> {
    const value = await this.client.get(key);
    return value ?? null;
  }

  async set(key: string, value: string, ttlSeconds: number): Promise<void> {
    await this.client.set(key, value, 'EX', ttlSeconds);
  }

  async del(...keys: string[]): Promise<void> {
    if (keys.length === 0) return;
    await this.client.del(...keys);
  }

  async exists(key: string): Promise<boolean> {
    const count = await this.client.exists(key);
    return count > 0;
  }

  async setnx(key: string, value: string, ttlMs: number): Promise<boolean> {
    const result = await this.client.set(key, value, 'PX', ttlMs, 'NX');
    return result === 'OK';
  }

  async compareAndDelete(key: string, expectedValue: string): Promise<boolean> {
    const script = `
      if redis.call("get", KEYS[1]) == ARGV[1] then
        return redis.call("del", KEYS[1])
      else
        return 0
      end
    `;
    const res = await (
      this.client as unknown as {
        eval: (...args: unknown[]) => Promise<unknown>;
      }
    ).eval(script, 1, key, expectedValue);
    return res === 1;
  }

  async ping(): Promise<boolean> {
    try {
      const response = await this.client.ping();
      return response === 'PONG';
    } catch {
      return false;
    }
  }

  async incr(key: string): Promise<number> {
    return this.client.incr(key);
  }

  async ttl(key: string): Promise<number> {
    return this.client.ttl(key);
  }

  // ---------------------------------------------------------------------------
  // Batch Operations
  // ---------------------------------------------------------------------------

  async mget(keys: string[]): Promise<(string | null)[]> {
    if (keys.length === 0) return [];
    return this.client.mget(...keys);
  }

  async mset(entries: Record<string, string>): Promise<void> {
    if (Object.keys(entries).length === 0) return;
    await this.client.mset(entries);
  }

  // ---------------------------------------------------------------------------
  // Set Operations
  // ---------------------------------------------------------------------------

  async sadd(key: string, ...members: string[]): Promise<number> {
    if (members.length === 0) return 0;
    return this.client.sadd(key, ...members);
  }

  async smembers(key: string): Promise<string[]> {
    return this.client.smembers(key);
  }

  async srem(key: string, ...members: string[]): Promise<number> {
    if (members.length === 0) return 0;
    return this.client.srem(key, ...members);
  }

  async saddBatch(
    operations: { key: string; member: string }[]
  ): Promise<void> {
    if (operations.length === 0) return;
    const p = this.client.pipeline();
    for (const op of operations) {
      p.sadd(op.key, op.member);
    }
    await p.exec();
  }
}
