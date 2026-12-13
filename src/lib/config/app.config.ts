import { APP_VERSION } from '@/config/version';

export const APP_CONFIG = {
  name: 'EliteStay',
  version: APP_VERSION,
  environment: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  apiPrefix: '/api',
};

export const AppConfig = APP_CONFIG;
