import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiMinus, FiPlus } from 'react-icons/fi';
import { Sweet } from '../../types';
import { CategoryBadge, Button } from '../ui';
import { usePurchaseSweet } from '../../hooks/useSweets';
import { useAuthStore } from '../../store/authStore';

interface SweetCardProps {
  sweet: Sweet;
}

export const SweetCard = ({ sweet }: SweetCardProps) => {
  const [quantity, setQuantity] = useState(1);
  const purchaseMutation = usePurchaseSweet();
  const { isAuthenticated } = useAuthStore();

  const isOutOfStock = sweet.quantity === 0;
  const maxQuantity = Math.min(sweet.quantity, 10);

  const handlePurchase = () => {
    purchaseMutation.mutate({ id: sweet.id, quantity });
    setQuantity(1);
  };

  const incrementQuantity = () => {
    if (quantity < maxQuantity) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  // Map sweet names to actual image filenames
  const imageMap: Record<string, string> = {
    'Apple Strudel': '/sweets/Apple-Strudel.webp.jpg',
    'Belgian Dark Chocolate Truffle': '/sweets/Belgian-Dark- Chocolate -Truffle.webp.jpg',
    'Caramel Toffee': '/sweets/Caramel-Toffee.webp.jpg',
    'Chocolate Chip Cookie': '/sweets/Chocolate-Chip- Cookie.webp.jpg',
    'Chocolate Lava Cake': '/sweets/Chocolate-Lava- Cake.webp.png',
    'Cotton Candy Bag': '/sweets/Cotton-Candy-bag.webp.png',
    'Cream Puff': '/sweets/Cream-Puff.webp.jpg',
    'Double Fudge Brownie': '/sweets/Double-Fudge- Brownie.webp.jpg',
    'French Croissant': '/sweets/French-Croissant.webp.jpg',
    'Honey Dipper Stick': '/sweets/Honey-Dipper-Stick.webp.jpg',
    'Milk Chocolate Bar': '/sweets/Milk-Chocolate- Bar.webp.png',
    'Mint Chocolate Chip': '/sweets/Mint-Chocolate- Chip.webp.jpg',
    'Mint Chocolate Chip Ice Cream': '/sweets/Mint-Chocolate- Chip-Ice-Cream.webp.jpg',
    'Oatmeal Raisin Cookie': '/sweets/Oatmeal-Raisin- Cookie.webp.png',
    'Rainbow Lollipop': '/sweets/Rainbow-lollipop.webp.jpg',
    'Red Velvet Cupcake': '/sweets/red-velvet-cupcake.webp.jpg',
    'Sour Gummy Bears': '/sweets/Sour-Gummy-Bears.webp.jpg',
    'Strawberry Sorbet': '/sweets/Strawberry-Sorbet.webp.jpg',
    'Vanilla Bean Cheesecake': '/sweets/Vanilla-Bean- Cheesecake.webp.jpg',
    'Vanilla Bean Ice Cream': '/sweets/Vanilla-Bean-Ice- Cream.webp.jpg',
    'White Chocolate Raspberry': '/sweets/White-Chocolate- Raspberry.webp.jpg',
  };

  const getImageUrl = () => {
    if (sweet.imageUrl) return sweet.imageUrl;
    return imageMap[sweet.name] || undefined;
  };

  const [imgError, setImgError] = useState(false);
  const imageUrl = getImageUrl();

  return (
    <div className="sweet-card group overflow-hidden">
      {/* Product Image */}
      {!imgError && (
        <div className="relative -mx-6 -mt-6 mb-4 h-48 overflow-hidden bg-gradient-to-br from-pink-100 to-purple-100">
          <img
            src={getImageUrl()}
            alt={sweet.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImgError(true)}
          />
        </div>
      )}

      {/* Out of Stock Badge */}
      {isOutOfStock && (
        <div className={`absolute ${imgError ? 'top-3' : 'top-3'} right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10`}>
          Out of Stock
        </div>
      )}

      {/* Category Badge */}
      <div className="mb-4">
        <CategoryBadge category={sweet.category} size="sm" />
      </div>

      {/* Sweet Name */}
      <h3 className="text-lg font-display font-semibold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors">
        {sweet.name}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
        {sweet.description}
      </p>

      {/* Price */}
      <p className="text-2xl font-bold text-gradient mb-3">
        ₹{sweet.price.toFixed(0)}
      </p>

      {/* Stock Status */}
      <div className="flex items-center justify-between mb-4">
        <span className={`text-sm font-medium ${isOutOfStock ? 'text-red-500' : 'text-green-600'}`}>
          {isOutOfStock ? '❌ Out of stock' : `${sweet.quantity} in stock`}
        </span>
      </div>

      {/* Not authenticated - show login prompt */}
      {!isAuthenticated && (
        <Link to="/login">
          <Button variant="secondary" className="w-full">
            Login to Purchase
          </Button>
        </Link>
      )}

      {/* Authenticated and in stock - show purchase controls */}
      {isAuthenticated && !isOutOfStock && (
        <div className="space-y-3">
          <div className="flex items-center justify-center space-x-3">
            <button
              onClick={decrementQuantity}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <FiMinus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center font-semibold">{quantity}</span>
            <button
              onClick={incrementQuantity}
              disabled={quantity >= maxQuantity}
              aria-label="Increase quantity"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <FiPlus className="w-4 h-4" />
            </button>
          </div>

          <Button
            onClick={handlePurchase}
            disabled={isOutOfStock || purchaseMutation.isPending}
            isLoading={purchaseMutation.isPending}
            leftIcon={<FiShoppingCart className="w-4 h-4" />}
            className="w-full"
          >
            Buy Now
          </Button>
        </div>
      )}

      {/* Authenticated but out of stock */}
      {isAuthenticated && isOutOfStock && (
        <Button disabled className="w-full opacity-50 cursor-not-allowed">
          Out of Stock
        </Button>
      )}
    </div>
  );
};
