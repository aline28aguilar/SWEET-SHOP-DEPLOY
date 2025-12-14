import { Category } from '../../types';

interface CategoryBadgeProps {
  category: Category;
  size?: 'sm' | 'md';
}

const categoryStyles: Record<Category, { bg: string; text: string; emoji: string }> = {
  CHOCOLATE: { bg: 'bg-amber-100', text: 'text-amber-800', emoji: '🍫' },
  CANDY: { bg: 'bg-pink-100', text: 'text-pink-800', emoji: '🍬' },
  CAKE: { bg: 'bg-rose-100', text: 'text-rose-800', emoji: '🎂' },
  COOKIE: { bg: 'bg-yellow-100', text: 'text-yellow-800', emoji: '🍪' },
  ICE_CREAM: { bg: 'bg-cyan-100', text: 'text-cyan-800', emoji: '🍦' },
  PASTRY: { bg: 'bg-orange-100', text: 'text-orange-800', emoji: '🥐' },
  OTHER: { bg: 'bg-gray-100', text: 'text-gray-800', emoji: '🍭' },
};

export const CategoryBadge = ({ category, size = 'md' }: CategoryBadgeProps) => {
  const style = categoryStyles[category];
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm';

  return (
    <span
      className={`inline-flex items-center space-x-1 rounded-full font-medium ${style.bg} ${style.text} ${sizeClasses}`}
    >
      <span>{style.emoji}</span>
      <span>{category.replace('_', ' ')}</span>
    </span>
  );
};
