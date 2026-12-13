import { describe, it, expect } from 'vitest';
import {
  detectNotificationProvider,
  detectSearchProvider,
} from '@/lib/config/providers';

describe('Smart Automatic Provider Detection', () => {
  describe('detectSearchProvider', () => {
    it('detects algolia when ALGOLIA_APP_ID and ALGOLIA_API_KEY are present', () => {
      expect(
        detectSearchProvider({
          NODE_ENV: 'production',
          ALGOLIA_APP_ID: 'app_123',
          ALGOLIA_API_KEY: 'key_456',
        })
      ).toBe('algolia');
    });

    it('detects elasticsearch when ELASTICSEARCH_URL or ELASTICSEARCH_NODE is present', () => {
      expect(
        detectSearchProvider({
          NODE_ENV: 'production',
          ELASTICSEARCH_URL: 'https://es.internal:9200',
        })
      ).toBe('elasticsearch');

      expect(
        detectSearchProvider({
          NODE_ENV: 'production',
          ELASTICSEARCH_NODE: 'https://es-node.internal:9200',
        })
      ).toBe('elasticsearch');
    });

    it('defaults to supabase and ignores manual SEARCH_PROVIDER feeding', () => {
      expect(
        detectSearchProvider({
          NODE_ENV: 'development',
          SEARCH_PROVIDER: 'algolia',
        })
      ).toBe('supabase');
    });
  });

  describe('detectNotificationProvider', () => {
    it('detects resend when RESEND_API_KEY is present', () => {
      expect(
        detectNotificationProvider({
          NODE_ENV: 'production',
          RESEND_API_KEY: 're_123',
        })
      ).toBe('resend');
    });

    it('detects sendgrid when SENDGRID_API_KEY is present', () => {
      expect(
        detectNotificationProvider({
          NODE_ENV: 'production',
          SENDGRID_API_KEY: 'SG.123',
        })
      ).toBe('sendgrid');
    });

    it('defaults to noop and ignores manual NOTIFICATION_PROVIDER feeding', () => {
      expect(
        detectNotificationProvider({
          NODE_ENV: 'development',
          NOTIFICATION_PROVIDER: 'resend',
        })
      ).toBe('noop');
    });
  });
});
