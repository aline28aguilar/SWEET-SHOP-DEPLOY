import { Link } from 'react-router-dom';
import { FiShoppingBag, FiStar, FiHeart } from 'react-icons/fi';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components';

export const Home = () => {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="page-container pt-12 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-medium mb-6">
            <FiStar className="w-4 h-4 mr-2" />
            Premium Quality Sweets
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
            <span className="text-gradient">Sweet Shop</span>
            <br />
            <span className="text-gray-800">Management System</span>
          </h1>

          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Discover our delicious collection of handcrafted sweets. From rich chocolates 
            to delightful pastries, we have something for every sweet tooth! 🍬
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {isAuthenticated ? (
              <Link to="/dashboard">
                <Button size="lg" leftIcon={<FiShoppingBag className="w-5 h-5" />}>
                  Go to Shop
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/register">
                  <Button size="lg" leftIcon={<FiHeart className="w-5 h-5" />}>
                    Get Started Free
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="secondary" size="lg">
                    Sign In
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white/50 py-20">
        <div className="page-container">
          <h2 className="text-3xl font-display font-bold text-center mb-12">
            Why Choose <span className="text-gradient">Sweet Shop</span>?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center">
              <span className="text-5xl mb-4 block">🍫</span>
              <h3 className="text-xl font-display font-semibold mb-2">Premium Quality</h3>
              <p className="text-gray-600">
                All our sweets are made with the finest ingredients and crafted with love.
              </p>
            </div>

            <div className="card text-center">
              <span className="text-5xl mb-4 block">🚀</span>
              <h3 className="text-xl font-display font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Quick and reliable delivery right to your doorstep.
              </p>
            </div>

            <div className="card text-center">
              <span className="text-5xl mb-4 block">💝</span>
              <h3 className="text-xl font-display font-semibold mb-2">Perfect Gifts</h3>
              <p className="text-gray-600">
                Find the perfect sweet treats for any occasion or celebration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-20">
        <div className="page-container">
          <h2 className="text-3xl font-display font-bold text-center mb-12">
            Our <span className="text-gradient">Categories</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {[
              { emoji: '🍫', name: 'Chocolate' },
              { emoji: '🍬', name: 'Candy' },
              { emoji: '🎂', name: 'Cake' },
              { emoji: '🍪', name: 'Cookie' },
              { emoji: '🍦', name: 'Ice Cream' },
              { emoji: '🥐', name: 'Pastry' },
              { emoji: '🍭', name: 'Other' },
            ].map((category) => (
              <div
                key={category.name}
                className="bg-white rounded-2xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer"
              >
                <span className="text-4xl block mb-2">{category.emoji}</span>
                <span className="text-sm font-medium text-gray-600">{category.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-pink-500 to-purple-600 py-20">
        <div className="page-container text-center text-white">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Ready to Satisfy Your Sweet Cravings?
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of happy customers who trust Sweet Shop for their sweet treats.
          </p>
          {!isAuthenticated && (
            <Link to="/register">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-purple-600 hover:bg-gray-100"
              >
                Create Free Account
              </Button>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};
