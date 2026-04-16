import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { Button } from '../Components/ui/Button';
import { Badge } from '../Components/ui/Badge';
import { useCart } from '../context/CartContext';
import MainLayout from '../Layouts/MainLayout';
import { products } from '../data/products';
import { formatCad } from '../lib/currency';

function Wishlist() {
  const { addToCart } = useCart();
  // Demo: show first 3 products as wishlist items
  const [wishlistItems, setWishlistItems] = useState<Product[]>(products.slice(0, 3));

  const removeFromWishlist = (productId: string) => {
    setWishlistItems((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleAddToCartAndRemove = (product: Product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-emerald-50 to-white py-10 sm:py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Ma Liste de Souhaits
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            {wishlistItems.length} article{wishlistItems.length !== 1 ? 's' : ''} sauvegardé{wishlistItems.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        {wishlistItems.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-8 sm:p-12 text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
              Votre liste de souhaits est vide
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mb-6 max-w-md mx-auto">
              Parcourez nos produits et ajoutez vos favoris à votre liste de souhaits
            </p>
            <Link href="/produits">
              <Button className="inline-flex items-center gap-2">
                Découvrir nos produits
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {wishlistItems.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-sm p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center"
              >
                <Link
                  href={`/produits/${product.slug}`}
                  className="w-full sm:w-24 md:w-28 aspect-square sm:aspect-square rounded-lg overflow-hidden flex-shrink-0"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </Link>

                <div className="flex-1 min-w-0 w-full">
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {(product.tags ?? []).slice(0, 3).map((tag) => (
                      <Badge key={tag} variant={tag === 'Bio' ? 'success' : 'default'}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Link href={`/produits/${product.slug}`}>
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 hover:text-emerald-600 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-xs sm:text-sm text-gray-600 line-clamp-2 mt-1">
                    {product.description}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-lg sm:text-xl font-bold text-gray-900 tabular-nums">
                      {formatCad(product.price)}
                    </span>
                    {product.originalPrice != null && product.originalPrice > 0 && (
                      <span className="text-sm text-gray-400 line-through tabular-nums">
                        {formatCad(product.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
                  <Button
                    size="sm"
                    onClick={() => handleAddToCartAndRemove(product)}
                    disabled={!product.inStock}
                    fullWidth
                    className="flex items-center justify-center gap-2 text-xs sm:text-sm"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Ajouter au panier</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => removeFromWishlist(product.id)}
                    fullWidth
                    className="flex items-center justify-center gap-2 text-xs sm:text-sm text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Retirer</span>
                  </Button>
                </div>
              </div>
            ))}

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4">
              <Link href="/produits">
                <Button variant="outline" className="inline-flex items-center gap-2 text-sm">
                  <ArrowRight className="w-4 h-4 rotate-180" />
                  Continuer mes achats
                </Button>
              </Link>
              <Button
                onClick={() => {
                  wishlistItems.forEach((p) => addToCart(p));
                  setWishlistItems([]);
                }}
                className="inline-flex items-center gap-2 text-sm"
              >
                <ShoppingCart className="w-4 h-4" />
                Tout ajouter au panier
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

Wishlist.layout = (page: React.ReactNode) => <MainLayout>{page}</MainLayout>;

export default Wishlist;
