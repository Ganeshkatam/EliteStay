'use client';

import { useSearchData } from '../../context/SearchProvider';
import { useSearchUrl } from '../../hooks/useSearchUrl';

export function SearchRecovery() {
  const { recovery, filters } = useSearchData();
  const { updateFilters, clearFilters, isPending } = useSearchUrl(filters);

  return (
    <div className="py-12 flex flex-col items-center justify-center text-center w-full max-w-xl mx-auto my-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        We couldn&apos;t find any matches
      </h2>
      <p className="text-gray-600 mb-8 max-w-md">
        No residences strictly match your current filters. Adjust your criteria
        or explore an active city below.
      </p>

      {/* Recovery Actions */}
      <div
        className={`flex flex-col items-center gap-6 w-full ${isPending ? 'opacity-60 pointer-events-none' : ''}`}
      >
        {recovery.actions.length > 0 && (
          <div className="flex flex-col items-center w-full">
            <h3 className="font-semibold text-gray-900 mb-3 text-center">
              Suggested Actions
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {recovery.actions
                .sort((a, b) => a.priority - b.priority)
                .map((action, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => clearFilters()}
                    className="px-4 py-2 border border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:border-gray-900 transition-colors"
                  >
                    {action.title}
                  </button>
                ))}
            </div>
          </div>
        )}

        {recovery.suggestedCities.length > 0 && (
          <div className="flex flex-col items-center w-full">
            <h3 className="font-semibold text-gray-900 mb-3 text-center">
              Active Cities
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {recovery.suggestedCities.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() =>
                    updateFilters({
                      city,
                      locality: null,
                      minLat: null,
                      maxLat: null,
                      minLng: null,
                      maxLng: null,
                      centerLat: null,
                      centerLng: null,
                    })
                  }
                  className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-800 hover:bg-gray-200 transition-colors"
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
