import { LoadingSpinner } from './LoadingSpinner';

export const PageLoader = () => (
  <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
    <div className="text-center">
      <LoadingSpinner size="lg" />
      <p className="mt-4 text-gray-500">Loading...</p>
    </div>
  </div>
);
