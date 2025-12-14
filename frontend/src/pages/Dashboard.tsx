import { useState } from 'react';
import { useSweets, useSearchSweets } from '../hooks/useSweets';
import { SweetFilters } from '../types';
import { SweetGrid, SearchFilterBar, Pagination, PageLoader } from '../components';

export const Dashboard = () => {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<SweetFilters>({});

  const limit = 12;

  // Use search query if provided, otherwise use filters
  const isSearching = searchQuery.length > 0;

  const sweetsQuery = useSweets({ page, limit, filters });
  const searchQuery_ = useSearchSweets({ query: searchQuery, page, limit });

  const activeQuery = isSearching ? searchQuery_ : sweetsQuery;

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setPage(1);
  };

  const handleFiltersChange = (newFilters: SweetFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Only show full page loader on initial load (no data yet)
  const showFullPageLoader = activeQuery.isLoading && !activeQuery.data && !searchQuery;

  if (showFullPageLoader) {
    return <PageLoader />;
  }

  return (
    <div className="page-container">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-gray-800 mb-2">
          Sweet <span className="text-gradient">Collection</span>
        </h1>
        <p className="text-gray-600">
          Browse our delicious selection of sweets and treats
        </p>
      </div>

      {/* Search & Filters */}
      <SearchFilterBar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        filters={filters}
        onFiltersChange={handleFiltersChange}
      />

      {/* Results Info */}
      {activeQuery.data && (
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-600">
            Showing{' '}
            <span className="font-semibold">
              {activeQuery.data.sweets.length}
            </span>{' '}
            of{' '}
            <span className="font-semibold">
              {activeQuery.data.pagination.total}
            </span>{' '}
            sweets
            {isSearching && (
              <span className="text-purple-600"> for "{searchQuery}"</span>
            )}
          </p>
        </div>
      )}

      {/* Sweet Grid */}
      <SweetGrid
        sweets={activeQuery.data?.sweets || []}
        isLoading={activeQuery.isLoading}
      />

      {/* Pagination */}
      {activeQuery.data && (
        <Pagination
          currentPage={page}
          totalPages={activeQuery.data.pagination.totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
};
