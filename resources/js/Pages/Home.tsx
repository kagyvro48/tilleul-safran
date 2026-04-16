import { useState, useEffect, useCallback } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowRight, Sparkles, Shield, Truck, Award, ChevronLeft, ChevronRight as ChevronRightIcon } from 'lucide-react';
import { Product, Category } from '../types';
import { Button } from '../Components/ui/Button';
import { ProductCard } from '../Components/ui/ProductCard';
import { useCart } from '../context/CartContext';
import MainLayout from '../Layouts/MainLayout';
import { formatCad, FREE_SHIPPING_THRESHOLD_CAD } from '../lib/currency';

interface SlideData {
  id: number;
  title: string;
  subtitle: string | null;
  description: string | null;
  image: string;
  button_text: string | null;
  button_link: string | null;
  badge_text: string | null;
  bg_gradient: string;
}

const defaultSlides: SlideData[] = [
  {
    id: 1,
    title: "Thés d'Exception & Bien-être Naturel",
    subtitle: 'Nouveauté : Collection Automne',
    description: 'Découvrez notre sélection de thés premium et compléments alimentaires soigneusement choisis pour votre bien-être quotidien.',
    image: 'https://images.pexels.com/photos/1793035/pexels-photo-1793035.jpeg?auto=compress&cs=tinysrgb&w=800',
    button_text: 'Découvrir nos produits',
    button_link: '/produits',
    badge_text: 'Nouveauté : Collection Automne',
    bg_gradient: 'from-emerald-50 via-white to-amber-50',
  },
  {
    id: 2,
    title: 'Compléments Alimentaires Naturels',
    subtitle: 'Renforcez votre immunité',
    description: 'Oméga-3, vitamines, probiotiques... Des compléments 100% naturels pour booster votre santé au quotidien.',
    image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=800',
    button_text: 'Voir les compléments',
    button_link: '/produits?categorie=accessoires',
    badge_text: 'Santé & Vitalité',
    bg_gradient: 'from-amber-50 via-white to-emerald-50',
  },
  {
    id: 3,
    title: 'Infusions & Tisanes Relaxantes',
    subtitle: 'Offre spéciale -20%',
    description: 'Camomille, verveine, tilleul... Nos infusions artisanales pour des moments de détente absolue.',
    image: 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=800',
    button_text: 'Découvrir les infusions',
    button_link: '/produits?categorie=tisanes',
    badge_text: 'Promo : -20% cette semaine',
    bg_gradient: 'from-purple-50 via-white to-pink-50',
  },
];

interface HomePageProps {
  slides?: SlideData[];
  featuredProducts?: Product[];
  homeCategories?: Category[];
}

function HomePage({ slides: propSlides, featuredProducts: propFeatured = [], homeCategories = [] }: HomePageProps) {
  const { addToCart } = useCart();
  const featuredProducts = propFeatured.length > 0 ? propFeatured.slice(0, 8) : [];
  const slides = propSlides && propSlides.length > 0 ? propSlides : defaultSlides;
  const categoryTiles = homeCategories.length > 0 ? homeCategories : [];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (!isAutoPlaying || slides.length <= 1) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, nextSlide, slides.length]);

  const handleViewProduct = (product: Product) => {
    window.location.href = `/produits/${product.slug}`;
  };

  const slide = slides[currentSlide];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Slideshow */}
      <section
        className={`relative bg-gradient-to-br ${slide.bg_gradient} overflow-hidden transition-colors duration-700`}
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzEwYjk4MSIgc3Ryb2tlLXdpZHRoPSIuNSIgb3BhY2l0eT0iLjEiLz48L2c+PC9zdmc+')] opacity-40"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 md:py-24 relative">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-10 md:gap-12 items-center">
            <div className="space-y-4 sm:space-y-6 md:space-y-8">
              {slide.badge_text && (
                <div className="inline-flex items-center gap-2 bg-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />
                  <span className="text-xs sm:text-sm font-medium text-gray-700">{slide.badge_text}</span>
                </div>
              )}

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                {slide.title}
              </h1>

              {slide.description && (
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed">
                  {slide.description}
                </p>
              )}

              {slide.button_text && slide.button_link && (
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link href={slide.button_link}>
                    <Button size="lg" className="w-full sm:w-auto flex items-center justify-center gap-2">
                      {slide.button_text}
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </Button>
                  </Link>
                </div>
              )}
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  key={slide.id}
                  src={slide.image}
                  alt={slide.title}
                  className="rounded-xl sm:rounded-2xl shadow-2xl w-full aspect-[4/3] sm:aspect-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 sm:w-72 h-48 sm:h-72 bg-emerald-200 rounded-full blur-3xl opacity-30"></div>
              <div className="absolute -top-6 -right-6 w-48 sm:w-72 h-48 sm:h-72 bg-amber-200 rounded-full blur-3xl opacity-30"></div>
            </div>
          </div>

          {/* Slide controls */}
          {slides.length > 1 && (
            <>
              {/* Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-white/80 hover:bg-white rounded-full shadow-md flex items-center justify-center transition-colors z-10"
                aria-label="Slide précédent"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-white/80 hover:bg-white rounded-full shadow-md flex items-center justify-center transition-colors z-10"
                aria-label="Slide suivant"
              >
                <ChevronRightIcon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
              </button>

              {/* Dots */}
              <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? 'w-8 h-2.5 sm:w-10 sm:h-3 bg-emerald-600'
                        : 'w-2.5 h-2.5 sm:w-3 sm:h-3 bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Aller au slide ${index + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="py-8 sm:py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            <div className="text-center space-y-2 sm:space-y-3">
              <div className="inline-flex p-3 sm:p-4 bg-emerald-50 rounded-xl">
                <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600" />
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-gray-900">100% Naturel</h3>
              <p className="text-xs sm:text-sm text-gray-600">Produits bio certifiés</p>
            </div>

            <div className="text-center space-y-2 sm:space-y-3">
              <div className="inline-flex p-3 sm:p-4 bg-emerald-50 rounded-xl">
                <Truck className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600" />
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-gray-900">Livraison Rapide</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Gratuite dès {formatCad(FREE_SHIPPING_THRESHOLD_CAD)}
              </p>
            </div>

            <div className="text-center space-y-2 sm:space-y-3">
              <div className="inline-flex p-3 sm:p-4 bg-emerald-50 rounded-xl">
                <Award className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600" />
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-gray-900">Qualité Premium</h3>
              <p className="text-xs sm:text-sm text-gray-600">Sélection rigoureuse</p>
            </div>

            <div className="text-center space-y-2 sm:space-y-3">
              <div className="inline-flex p-3 sm:p-4 bg-emerald-50 rounded-xl">
                <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600" />
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-gray-900">Expertise</h3>
              <p className="text-xs sm:text-sm text-gray-600">Conseil personnalisé</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Explorez nos Catégories
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Des produits soigneusement sélectionnés pour votre bien-être
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {categoryTiles.length === 0 && (
              <div className="col-span-full text-center py-10 text-gray-500 text-sm">
                Les catégories seront affichées dès qu’elles sont configurées dans l’administration.
              </div>
            )}
            {categoryTiles.map((category) => (
              <Link
                key={category.id}
                href={`/produits?categorie=${category.slug}`}
                className="group relative bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100/80 transition-all duration-300 cursor-pointer"
              >
                <div className="aspect-square overflow-hidden bg-gray-100">
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">Image à venir</div>
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex flex-col justify-end p-3 sm:p-4 md:p-6">
                  <h3 className="text-sm sm:text-base md:text-xl font-bold text-white mb-0.5 sm:mb-1">{category.name}</h3>
                  <p className="text-xs sm:text-sm text-gray-200 mb-1 sm:mb-3">
                    {category.productCount} produit{category.productCount > 1 ? 's' : ''}
                  </p>
                  <div className="flex items-center gap-2 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-medium">Découvrir</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-6 sm:mb-8 md:mb-12">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
                Produits Phares
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-600">
                Nos meilleures ventes du moment
              </p>
            </div>
            <Link href="/produits">
              <Button variant="outline" className="hidden md:flex items-center gap-2">
                Voir tout
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {featuredProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                {featuredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                    onViewDetails={handleViewProduct}
                  />
                ))}
              </div>
              <div className="mt-8 text-center md:hidden">
                <Link href="/produits">
                  <Button variant="outline" fullWidth className="flex items-center justify-center gap-2 rounded-xl">
                    Voir tous les produits
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12 px-4 rounded-2xl bg-gray-50 border border-dashed border-gray-200">
              <p className="text-gray-600 mb-4">Les produits mis en avant apparaîtront ici.</p>
              <Link href="/produits">
                <Button className="rounded-xl">Voir le catalogue</Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="py-10 sm:py-12 md:py-20 bg-gradient-to-br from-emerald-600 to-emerald-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 sm:space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              Newsletter
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-emerald-100">
              Inscrivez-vous pour recevoir nos offres exclusives et conseils bien-être
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg text-gray-900 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Button variant="secondary" size="lg">
                S'inscrire
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

HomePage.layout = (page: React.ReactNode) => <MainLayout>{page}</MainLayout>;

export default HomePage;
