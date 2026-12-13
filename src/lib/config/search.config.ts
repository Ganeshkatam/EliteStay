import { detectSearchProvider } from './providers';

export const SearchConfig = {
  provider: detectSearchProvider(), // 'algolia' | 'elasticsearch' | 'supabase'
  indexPrefix: process.env.NODE_ENV === 'production' ? 'prod_' : 'dev_',
  maxResultsPerPage: 50,
  defaultRadiusKm: 50,
};
