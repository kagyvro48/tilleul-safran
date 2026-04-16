import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '../../types';
import { formatCad } from '../../lib/currency';
import { Button } from './Button';
import { Badge } from './Badge';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-lg sm:rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer">
      <div className="relative overflow-hidden aspect-square" onClick={() => onViewDetails(product)}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {discount > 0 && (
          <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
            <Badge variant="warning" size="sm">-{discount}%</Badge>
          </div>
        )}
        {(product.tags ?? []).includes('Bio') && (
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3">
            <Badge variant="success" size="sm">Bio</Badge>
          </div>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold text-gray-900">
              Rupture de stock
            </span>
          </div>
        )}
      </div>

      <div className="p-3 sm:p-4 md:p-5">
        <div className="flex items-center gap-1 mb-1 sm:mb-2">
          <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
          <span className="text-xs sm:text-sm font-medium text-gray-900">{product.rating}</span>
          <span className="text-xs sm:text-sm text-gray-500">({product.reviewCount})</span>
        </div>

        <h3
          className="font-semibold text-sm sm:text-base md:text-lg text-gray-900 mb-1 sm:mb-2 line-clamp-1 sm:line-clamp-2 group-hover:text-emerald-600 transition-colors"
          onClick={() => onViewDetails(product)}
        >
          {product.name}
        </h3>

        <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-4 line-clamp-2 hidden sm:block">{product.description}</p>

        <div className="flex flex-wrap gap-1 mb-2 sm:mb-4 hidden sm:flex">
          {(product.tags ?? []).slice(0, 3).map(tag => (
            <Badge key={tag} variant="default">{tag}</Badge>
          ))}
        </div>

        <div className="flex items-center justify-between gap-1">
          <div className="flex flex-col sm:flex-row sm:items-center gap-0 sm:gap-2">
            <span className="text-base sm:text-lg md:text-2xl font-bold text-gray-900 tabular-nums">{formatCad(product.price)}</span>
            {product.originalPrice != null && product.originalPrice > 0 && (
              <span className="text-[10px] sm:text-sm text-gray-400 line-through tabular-nums">
                {formatCad(product.originalPrice)}
              </span>
            )}
          </div>

          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            disabled={!product.inStock}
            className="flex items-center gap-1 sm:gap-2 !px-2 sm:!px-3"
          >
            <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden md:inline text-xs sm:text-sm">Ajouter</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
