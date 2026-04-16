import { useState, useMemo } from 'react';
import { Search as SearchIcon, X, SlidersHorizontal } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from '../Components/ui/ProductCard';
import { useCart } from '../context/CartContext';
import MainLayout from '../Layouts/MainLayout';
import { products } from '../data/products';

function Search() {
  const { addToCart } = useCart();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q)
    );
  }, [query]);

  const handleViewProduct = (product: Product) => {
    window.location.href = `/produits/${product.slug}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-emerald-50 to-white py-10 sm:py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
            Rechercher un produit
          </h1>
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Thé vert, camomille, oméga-3..."
              autoFocus
              className="w-full pl-12 sm:pl-14 pr-12 py-3 sm:py-4 text-base sm:text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent shadow-sm"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            )}
          </div>
          {query.trim() && (
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-600">
              {results.length} résultat{results.length !== 1 ? 's' : ''} pour « <span className="font-semibold">{query}</span> »
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        {!query.trim() ? (
          <div className="text-center py-12 sm:py-16">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <SearchIcon className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
              Que recherchez-vous ?
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-md mx-auto">
              Tapez un mot-clé pour trouver des thés, infusions ou compléments alimentaires
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-4 sm:mt-6">
              {['Thé vert', 'Matcha', 'Infusion', 'Oméga-3', 'Vitamine', 'Bio'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white border border-gray-200 rounded-full text-xs sm:text-sm text-gray-700 hover:border-emerald-400 hover:text-emerald-600 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {results.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                onViewDetails={handleViewProduct}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 sm:py-16">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <SlidersHorizontal className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
              Aucun résultat
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-md mx-auto">
              Aucun produit ne correspond à votre recherche. Essayez avec d'autres mots-clés.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

Search.layout = (page: React.ReactNode) => <MainLayout>{page}</MainLayout>;

export default Search;
