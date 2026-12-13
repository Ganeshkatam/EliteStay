export type SearchProvider = 'supabase' | 'algolia' | 'elasticsearch';
export type NotificationProvider = 'noop' | 'resend' | 'sendgrid';

/**
 * Automatically detects the active search backend provider from available
 * runtime credentials without requiring manual SEARCH_PROVIDER env feeding.
 */
export function detectSearchProvider(
  env: NodeJS.ProcessEnv = process.env
): SearchProvider {
  if (env.ALGOLIA_APP_ID?.trim() && env.ALGOLIA_API_KEY?.trim()) {
    return 'algolia';
  }
  if (env.ELASTICSEARCH_URL?.trim() || env.ELASTICSEARCH_NODE?.trim()) {
    return 'elasticsearch';
  }
  return 'supabase';
}

/**
 * Automatically detects the active notification delivery provider from available
 * runtime credentials without requiring manual NOTIFICATION_PROVIDER env feeding.
 */
export function detectNotificationProvider(
  env: NodeJS.ProcessEnv = process.env
): NotificationProvider {
  if (env.RESEND_API_KEY?.trim()) {
    return 'resend';
  }
  if (env.SENDGRID_API_KEY?.trim()) {
    return 'sendgrid';
  }
  return 'noop';
}
