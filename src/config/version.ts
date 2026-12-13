import packageJson from '../../package.json';

/**
 * Base semantic version sourced directly from package.json.
 */
export const BASE_APP_VERSION: string = packageJson.version || '1.0.0';

/**
 * Universal application version resolved from build-time auto-detection
 * (injected via next.config.ts) with package.json as the canonical fallback.
 */
export const APP_VERSION: string =
  process.env.NEXT_PUBLIC_APP_VERSION || BASE_APP_VERSION;
