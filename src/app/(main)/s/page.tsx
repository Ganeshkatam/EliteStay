import { Suspense } from 'react';
import {
  parseSearchParams,
  normalizeFilters,
  type SearchFilters,
} from '@/features/search/lib/search-params';
import { GuestSearchWorkspace } from '@/features/guest/discovery/search/components/GuestSearchWorkspace';
import { getSearchPageData } from '@/features/guest/discovery/search/services/search-page-data';
import SearchLoading from './loading';
import type { Metadata } from 'next';

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const rawParams = await searchParams;
  const filters = normalizeFilters(parseSearchParams(rawParams));
  const pageData = await getSearchPageData(filters);

  return {
    title: pageData.metadata.title,
    description: pageData.metadata.description,
    alternates: {
      canonical: pageData.metadata.canonical,
    },
  };
}

async function SearchResultsStream({ filters }: { filters: SearchFilters }) {
  const pageData = await getSearchPageData(filters);
  return <GuestSearchWorkspace viewModel={pageData.workspace} />;
}

export default async function DiscoverPage({ searchParams }: Props) {
  const rawParams = await searchParams;
  const filters = normalizeFilters(parseSearchParams(rawParams));

  return (
    <Suspense fallback={<SearchLoading />}>
      <SearchResultsStream filters={filters} />
    </Suspense>
  );
}
