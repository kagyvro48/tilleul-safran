import { useState, useMemo, useEffect } from 'react';
import { Link, router } from '@inertiajs/react';
import { SlidersHorizontal, X, Sparkles } from 'lucide-react';
import { Product, Category } from '../../types';
import { ProductCard } from '../../Components/ui/ProductCard';
import { Button } from '../../Components/ui/Button';
import { Badge } from '../../Components/ui/Badge';
import { useCart } from '../../context/CartContext';
import MainLayout from '../../Layouts/MainLayout';
import { formatCad } from '../../lib/currency';

interface Props {
  categories: Category[];
  products: Product[];
  categorie?: string;
  collection?: string;
  /** Nom affiché de la collection (résolu en base, même sans produits) */
  collectionName?: string | null;
  priceMax: number;
}

function ProductsIndex({ categories, products, categorie, collection, collectionName, priceMax }: Props) {
  const { addToCart } = useCart();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(() =>
    categorie ? [categorie] : []
  );
  const [sortBy, setSortBy] = useState<string>('featured');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, priceMax]);
  const [onlyInStock, setOnlyInStock] = useState(false);

  useEffect(() => {
    setPriceRange(([min]) => [min, priceMax]);
  }, [priceMax]);

  useEffect(() => {
    if (categorie) {
      setSelectedCategories([categorie]);
    }
  }, [categorie]);

  const handleViewProduct = (product: Product) => {
    router.visit(`/produits/${product.slug}`);
  };

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...products];

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) => selectedCategories.includes(p.category));
    }

    if (collection) {
      filtered = filtered.filter((p) => (p.collectionSlug ?? '') === collection);
    }

    if (onlyInStock) {
      filtered = filtered.filter((p) => p.inStock);
    }

    filtered = filtered.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name':
          return a.name.localeCompare(b.name, 'fr');
        case 'rating':
          return b.rating - a.rating;
        default:
          if (a.isFeatured && !b.isFeatured) return -1;
          if (!a.isFeatured && b.isFeatured) return 1;
          return 0;
      }
    });

    return sorted;
  }, [products, selectedCategories, collection, sortBy, priceRange, onlyInStock]);

  const toggleCategory = (categorySlug: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categorySlug) ? prev.filter((c) => c !== categorySlug) : [...prev, categorySlug]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setPriceRange([0, priceMax]);
    setOnlyInStock(false);
    setSortBy('featured');
    router.get('/produits', {}, { preserveScroll: true });
  };

  const activeFiltersCount =
    selectedCategories.length + (onlyInStock ? 1 : 0) + (collection ? 1 : 0);

  const titleName = categorie
    ? categories.find((c) => c.slug === categorie)?.name
    : null;

  const collectionLabelFromProducts =
    collection && products.find((p) => p.collectionSlug === collection)?.collectionName;
  const displayCollectionName = collectionName ?? collectionLabelFromProducts ?? null;

  const pageHeading =
    titleName && displayCollectionName
      ? `${titleName} — ${displayCollectionName}`
      : titleName || displayCollectionName || 'Tous nos produits';

  return (
    <div className="min-h-screen bg-[#f8faf8]">
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-amber-50/40 border-b border-emerald-100/60">
        <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-emerald-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 relative">
          <div className="flex items-start gap-3 mb-2">
            <div className="p-2 rounded-xl bg-white/80 shadow-sm border border-emerald-100/80 shrink-0">
              <Sparkles className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                {pageHeading}
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-gray-600 mt-1 sm:mt-2">
                <span className="font-medium text-emerald-800 tabular-nums">{filteredAndSortedProducts.length}</span>{' '}
                produit{filteredAndSortedProducts.length > 1 ? 's' : ''} — prix en dollars canadiens (CAD)
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 md:py-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 sm:mb-6">
          <Button
            variant="outline"
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="lg:hidden flex items-center justify-center gap-2 w-full sm:w-auto rounded-xl border-gray-200"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filtres
            {activeFiltersCount > 0 && <Badge variant="success">{activeFiltersCount}</Badge>}
          </Button>

          <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto sm:ml-auto">
            <label htmlFor="sort-produits" className="text-sm text-gray-600 whitespace-nowrap hidden sm:block">
              Trier par
            </label>
            <select
              id="sort-produits"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 sm:flex-none min-w-0 px-3 sm:px-4 py-2.5 border border-gray-200 rounded-xl bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-400 text-sm"
            >
              <option value="featured">Recommandés</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
              <option value="name">Nom A-Z</option>
              <option value="rating">Meilleures notes</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-5 sm:gap-6 lg:gap-8">
          <aside
            className={`lg:w-72 xl:w-80 flex-shrink-0 ${filtersOpen ? 'block' : 'hidden lg:block'}`}
          >
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100/80 p-5 sm:p-6 lg:sticky lg:top-28">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-lg text-gray-900">Filtres</h3>
                {activeFiltersCount > 0 && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                  >
                    Réinitialiser
                  </button>
                )}
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3 text-sm uppercase tracking-wide text-gray-500">
                    Catégories
                  </h4>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <label
                        key={category.id}
                        className="flex items-center gap-3 cursor-pointer group rounded-lg px-2 py-1.5 -mx-2 hover:bg-emerald-50/60 transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category.slug)}
                          onChange={() => toggleCategory(category.slug)}
                          className="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                        />
                        <span className="text-sm text-gray-700 group-hover:text-emerald-800 flex-1">
                          {category.name}
                        </span>
                        <span className="text-xs text-gray-400 tabular-nums">({category.productCount})</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                  <h4 className="font-medium text-gray-900 mb-3 text-sm uppercase tracking-wide text-gray-500">
                    Prix (CAD)
                  </h4>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min={0}
                      max={priceMax}
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value, 10)])}
                      className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-emerald-600"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span className="tabular-nums">{formatCad(0)}</span>
                      <span className="font-medium text-emerald-700 tabular-nums">{formatCad(priceRange[1])}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                  <h4 className="font-medium text-gray-900 mb-3 text-sm uppercase tracking-wide text-gray-500">
                    Disponibilité
                  </h4>
                  <label className="flex items-center gap-3 cursor-pointer group rounded-lg px-2 py-1.5 -mx-2 hover:bg-emerald-50/60 transition-colors">
                    <input
                      type="checkbox"
                      checked={onlyInStock}
                      onChange={(e) => setOnlyInStock(e.target.checked)}
                      className="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                    />
                    <span className="text-sm text-gray-700 group-hover:text-emerald-800">En stock uniquement</span>
                  </label>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="lg:hidden mt-6 w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 text-gray-800 rounded-xl hover:bg-gray-200 transition-colors font-medium"
              >
                <X className="w-4 h-4" />
                Fermer les filtres
              </button>
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            {filteredAndSortedProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                    onViewDetails={handleViewProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12 md:p-16 text-center">
                <div className="max-w-md mx-auto space-y-4">
                  <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto">
                    <SlidersHorizontal className="w-8 h-8 text-emerald-500" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-gray-900">Aucun produit trouvé</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Ajustez les filtres ou{' '}
                    <Link href="/produits" className="text-emerald-600 font-medium hover:underline">
                      voyez tout le catalogue
                    </Link>
                    .
                  </p>
                  <Button onClick={clearFilters} variant="outline" className="rounded-xl">
                    Réinitialiser les filtres
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

ProductsIndex.layout = (page: React.ReactNode) => <MainLayout>{page}</MainLayout>;

export default ProductsIndex;
