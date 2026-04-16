import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import {
  Star,
  Check,
  ShoppingCart,
  Heart,
  Share2,
  Minus,
  Plus,
  ArrowLeft,
  Package,
  Shield,
  Truck,
} from 'lucide-react';
import { Product } from '../../types';
import { Button } from '../../Components/ui/Button';
import { Badge } from '../../Components/ui/Badge';
import { useCart } from '../../context/CartContext';
import MainLayout from '../../Layouts/MainLayout';
import { formatCad } from '../../lib/currency';

interface Props {
  product: Product | null;
  relatedProducts: Product[];
}

function ProductShow({ product, relatedProducts }: Props) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedImage(product.image || '');
      setQuantity(1);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f8faf8] flex items-center justify-center px-4">
        <div className="text-center space-y-4 max-w-md">
          <h1 className="text-2xl font-bold text-gray-900">Produit non trouvé</h1>
          <p className="text-gray-600">Ce produit n’existe pas ou n’est plus disponible.</p>
          <Link href="/produits">
            <Button variant="outline" className="rounded-xl">
              Retour aux produits
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const tags = product.tags ?? [];
  const images = product.images?.length ? product.images : product.image ? [product.image] : [];

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const discount =
    product.originalPrice != null && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  return (
    <div className="min-h-screen bg-[#f8faf8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:py-10">
        <Link
          href="/produits"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-emerald-600 mb-6 sm:mb-8 transition-colors text-sm sm:text-base font-medium"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          Retour aux produits
        </Link>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 mb-12 sm:mb-16">
          <div className="space-y-3 sm:space-y-4">
            <div className="aspect-square bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <img
                src={selectedImage || product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 sm:gap-3">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setSelectedImage(image)}
                    className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === image ? 'border-emerald-600 ring-2 ring-emerald-500/20' : 'border-transparent'
                    }`}
                  >
                    <img
                      src={image}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-5 sm:space-y-6">
            <div>
              {(product.typeName || product.collectionName) && (
                <p className="text-sm text-emerald-700 font-medium mb-2">
                  {[product.typeName, product.collectionName].filter(Boolean).join(' · ')}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-3">
                {tags.map((tag) => (
                  <Badge key={tag} variant={tag === 'Bio' ? 'success' : 'default'}>
                    {tag}
                  </Badge>
                ))}
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 tracking-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-2 sm:gap-3 mb-4">
                <div className="flex items-center gap-0.5 sm:gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 sm:w-5 sm:h-5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs sm:text-sm text-gray-600">
                  {product.rating} ({product.reviewCount} avis)
                </span>
              </div>

              <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="border-y border-gray-200 py-5 sm:py-6">
              <div className="flex flex-wrap items-baseline gap-2 sm:gap-3 mb-2">
                <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tabular-nums">
                  {formatCad(product.price)}
                </span>
                {product.originalPrice != null && product.originalPrice > product.price && (
                  <>
                    <span className="text-base sm:text-xl text-gray-400 line-through tabular-nums">
                      {formatCad(product.originalPrice)}
                    </span>
                    {discount > 0 && (
                      <Badge variant="warning" size="sm">
                        -{discount}%
                      </Badge>
                    )}
                  </>
                )}
              </div>
              {product.weight && <p className="text-sm text-gray-600">Poids : {product.weight}</p>}
              <p className="text-xs text-gray-500 mt-2">Tous les prix sont en dollars canadiens (CAD), taxes en sus si applicables.</p>
            </div>

            {product.inStock ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <span className="text-sm font-medium text-gray-700">Quantité</span>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center font-semibold text-lg tabular-nums">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <Button
                    size="lg"
                    onClick={handleAddToCart}
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Ajouter au panier
                  </Button>
                  <button
                    type="button"
                    className="w-12 h-12 rounded-xl border-2 border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors shrink-0"
                    aria-label="Favoris"
                  >
                    <Heart className="w-5 h-5 text-gray-600" />
                  </button>
                  <button
                    type="button"
                    className="w-12 h-12 rounded-xl border-2 border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors shrink-0"
                    aria-label="Partager"
                  >
                    <Share2 className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 text-center">
                <p className="font-semibold text-gray-900 mb-2">Produit temporairement indisponible</p>
                <Button variant="outline" fullWidth className="rounded-xl">
                  Me prévenir
                </Button>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-2">
              <div className="text-center space-y-2 p-3 rounded-xl bg-white border border-gray-100">
                <Truck className="w-6 h-6 text-emerald-600 mx-auto" />
                <p className="text-[10px] sm:text-xs text-gray-600 font-medium leading-tight">Livraison au Canada</p>
              </div>
              <div className="text-center space-y-2 p-3 rounded-xl bg-white border border-gray-100">
                <Shield className="w-6 h-6 text-emerald-600 mx-auto" />
                <p className="text-[10px] sm:text-xs text-gray-600 font-medium leading-tight">Paiement sécurisé</p>
              </div>
              <div className="text-center space-y-2 p-3 rounded-xl bg-white border border-gray-100">
                <Package className="w-6 h-6 text-emerald-600 mx-auto" />
                <p className="text-[10px] sm:text-xs text-gray-600 font-medium leading-tight">Qualité</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-12 sm:mb-16">
          {product.benefits && product.benefits.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-5">Bienfaits</h2>
              <ul className="space-y-3">
                {product.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-emerald-600" />
                    </div>
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.ingredients && product.ingredients.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-5">Composition</h2>
              <ul className="space-y-3">
                {product.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-amber-600" />
                    </div>
                    <span className="text-gray-700">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">
              Dans la même catégorie
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {relatedProducts.slice(0, 4).map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  href={`/produits/${relatedProduct.slug}`}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3 sm:p-4">
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                      {relatedProduct.name}
                    </h3>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm sm:text-lg font-bold text-gray-900 tabular-nums">
                        {formatCad(relatedProduct.price)}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
                        <span className="text-xs sm:text-sm font-medium tabular-nums">{relatedProduct.rating}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

ProductShow.layout = (page: React.ReactNode) => <MainLayout>{page}</MainLayout>;

export default ProductShow;
