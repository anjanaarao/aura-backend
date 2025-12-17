import { RecommendationItem } from '../types';
import { ShoppingCart } from 'lucide-react';

interface RecommendationCardProps {
  item: RecommendationItem;
  onAddToCart?: (item: RecommendationItem) => void;
  onViewDetails?: (item: RecommendationItem) => void;
}

export default function RecommendationCard({ 
  item, 
  onAddToCart, 
  onViewDetails 
}: RecommendationCardProps) {
  return (
    <div className="bg-dark-card rounded-xl p-6 border border-dark-border hover:border-dark-text/30 hover:bg-dark-cardHover transition-all duration-300 animate-fade-in group">
      <div className="space-y-4">
        {/* Product Info */}
        <div>
          <h4 className="font-bold text-dark-text text-lg mb-1 group-hover:text-aura-yellow transition-colors">
            {item.name}
          </h4>
          <p className="text-xs text-dark-textMuted uppercase tracking-wide">SKU: {item.sku}</p>
        </div>
        
        {/* Price and Stock */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-aura-yellow">₹{item.price.toLocaleString()}</p>
            <div className="mt-2">
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
                  item.in_stock
                    ? 'bg-green-500/20 text-green-400 border border-green-500/40'
                    : 'bg-red-500/20 text-red-400 border border-red-500/40'
                }`}
              >
                {item.in_stock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        {onAddToCart && (
          <button
            onClick={() => onAddToCart(item)}
            disabled={!item.in_stock}
            className={`
              w-full flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-semibold
              transition-all duration-200
              ${item.in_stock
                ? 'bg-aura-yellow hover:bg-aura-yellowDark text-black shadow-lg hover:shadow-xl transform hover:scale-105'
                : 'bg-dark-cardHover text-dark-textMuted cursor-not-allowed border border-dark-border'
              }
            `}
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}
