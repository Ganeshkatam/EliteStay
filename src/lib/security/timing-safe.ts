import { timingSafeEqual } from 'node:crypto';

/**
 * Compares two strings in constant time to prevent timing attacks.
 * Returns false if either string is empty, null, undefined, or lengths differ.
 */
export function timingSafeEqualString(
  a?: string | null,
  b?: string | null
): boolean {
  if (!a || !b) {
    return false;
  }
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) {
    return false;
  }
  return timingSafeEqual(bufA, bufB);
}
