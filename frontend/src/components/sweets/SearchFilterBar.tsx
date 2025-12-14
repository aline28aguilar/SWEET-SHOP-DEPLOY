import { useState } from 'react';
import { FiSearch, FiFilter, FiX } from 'react-icons/fi';
import { Category, SweetFilters } from '../../types';
import { Input, Select, Button } from '../ui';

interface SearchFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filters: SweetFilters;
  onFiltersChange: (filters: SweetFilters) => void;
}

const categoryOptions = [
  { value: '', label: 'All Categories' },
  { value: 'CHOCOLATE', label: '🍫 Chocolate' },
  { value: 'CANDY', label: '🍬 Candy' },
  { value: 'CAKE', label: '🎂 Cake' },
  { value: 'COOKIE', label: '🍪 Cookie' },
  { value: 'ICE_CREAM', label: '🍦 Ice Cream' },
  { value: 'PASTRY', label: '🥐 Pastry' },
  { value: 'OTHER', label: '🍭 Other' },
];

const stockOptions = [
  { value: '', label: 'All Stock Status' },
  { value: 'true', label: '✓ In Stock Only' },
  { value: 'false', label: '❌ Out of Stock' },
];

export const SearchFilterBar = ({
  searchQuery,
  onSearchChange,
  filters,
  onFiltersChange,
}: SearchFilterBarProps) => {
  const [showFilters, setShowFilters] = useState(false);

  const handleCategoryChange = (value: string) => {
    onFiltersChange({
      ...filters,
      category: value ? (value as Category) : undefined,
    });
  };

  const handleStockChange = (value: string) => {
    onFiltersChange({
      ...filters,
      inStock: value === '' ? undefined : value === 'true',
    });
  };

  const handlePriceChange = (field: 'minPrice' | 'maxPrice', value: string) => {
    onFiltersChange({
      ...filters,
      [field]: value ? parseFloat(value) : undefined,
    });
  };

  const clearFilters = () => {
    onFiltersChange({});
    onSearchChange('');
  };

  const hasActiveFilters =
    filters.category || filters.inStock !== undefined || filters.minPrice || filters.maxPrice || searchQuery;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 mb-8">
      {/* Search Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-grow relative">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search for sweets..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-400 transition-colors"
          />
        </div>

        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={() => setShowFilters(!showFilters)}
            leftIcon={<FiFilter className="w-4 h-4" />}
          >
            Filters
            {hasActiveFilters && (
              <span className="ml-2 w-5 h-5 bg-purple-500 text-white text-xs rounded-full flex items-center justify-center">
                !
              </span>
            )}
          </Button>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              onClick={clearFilters}
              leftIcon={<FiX className="w-4 h-4" />}
            >
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 md:grid-cols-4 gap-4">
          <Select
            label="Category"
            options={categoryOptions}
            value={filters.category || ''}
            onChange={(e) => handleCategoryChange(e.target.value)}
          />

          <Select
            label="Stock Status"
            options={stockOptions}
            value={filters.inStock === undefined ? '' : String(filters.inStock)}
            onChange={(e) => handleStockChange(e.target.value)}
          />

          <Input
            type="number"
            label="Min Price"
            placeholder="0.00"
            value={filters.minPrice || ''}
            onChange={(e) => handlePriceChange('minPrice', e.target.value)}
            min={0}
            step={0.01}
          />

          <Input
            type="number"
            label="Max Price"
            placeholder="999.00"
            value={filters.maxPrice || ''}
            onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
            min={0}
            step={0.01}
          />
        </div>
      )}
    </div>
  );
};
