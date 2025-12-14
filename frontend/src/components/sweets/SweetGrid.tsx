import { Sweet } from '../../types';
import { SweetCard } from './SweetCard';
import { PageLoader } from '../ui';

interface SweetGridProps {
  sweets: Sweet[];
  isLoading?: boolean;
}

export const SweetGrid = ({ sweets, isLoading }: SweetGridProps) => {
  if (isLoading) {
    return <PageLoader />;
  }

  if (sweets.length === 0) {
    return (
      <div className="text-center py-16">
        <span className="text-6xl mb-4 block">🍬</span>
        <h3 className="text-xl font-display font-semibold text-gray-600 mb-2">
          No sweets found
        </h3>
        <p className="text-gray-500">
          Try adjusting your search or filters
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {sweets.map((sweet) => (
        <SweetCard key={sweet.id} sweet={sweet} />
      ))}
    </div>
  );
};
