import { Link } from 'react-router-dom';
import { Button } from '../components';

export const NotFound = () => {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="text-center">
        <span className="text-8xl mb-6 block">🍬</span>
        <h1 className="text-6xl font-display font-bold text-gray-800 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-8">
          Oops! This sweet treat doesn't exist.
        </p>
        <Link to="/">
          <Button size="lg">Go Back Home</Button>
        </Link>
      </div>
    </div>
  );
};
