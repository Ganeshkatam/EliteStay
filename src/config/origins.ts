/**
 * Canonical internal origin registry for EliteStay.
 *
 * Origins are defined strictly in-code without external environment
 * configuration so origin trust boundaries remain deterministic and auditable.
 */

export const PRIMARY_ORIGIN = 'https://elite-stay-one.vercel.app' as const;

export const LOCAL_DEV_ORIGIN_HOSTS = [
  'localhost',
  'localhost:3000',
  'localhost:3001',
  'localhost:3002',
  '127.0.0.1',
  '127.0.0.1:3000',
  '127.0.0.1:3001',
  '127.0.0.1:3002',
  '*.localhost',
] as const;

export const PRODUCTION_ORIGIN_HOSTS = [
  'elite-stay-one.vercel.app',
  'grkone',
  'grkone.com',
  '*.grkone.com',
  'grkone.in',
  '*.grkone.in',
  'grkone.vercel.app',
  '*.grkone.vercel.app',
  'grkone.localhost',
  '*.grkone.localhost',
] as const;

export const ALLOWED_ORIGIN_HOSTS: readonly string[] = Array.from(
  new Set([...LOCAL_DEV_ORIGIN_HOSTS, ...PRODUCTION_ORIGIN_HOSTS])
);

export const ALLOWED_CORS_METHODS = [
  'GET',
  'POST',
  'PUT',
  'PATCH',
  'DELETE',
  'OPTIONS',
] as const;

export const ALLOWED_CORS_HEADERS = [
  'Content-Type',
  'Authorization',
  'X-Requested-With',
  'X-CSRF-Token',
] as const;
