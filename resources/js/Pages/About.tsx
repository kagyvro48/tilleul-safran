import { Link } from '@inertiajs/react';
import { Leaf, Heart, Award, Users, Globe, ArrowRight, Shield, Truck } from 'lucide-react';
import { Button } from '../Components/ui/Button';
import MainLayout from '../Layouts/MainLayout';

function About() {
  const values = [
    {
      icon: Leaf,
      title: 'Naturalité',
      description: 'Nous sélectionnons uniquement des produits 100% naturels, sans additifs ni conservateurs artificiels.',
    },
    {
      icon: Heart,
      title: 'Bien-être',
      description: 'Chaque produit est choisi pour ses bienfaits reconnus sur la santé et le bien-être quotidien.',
    },
    {
      icon: Award,
      title: 'Qualité',
      description: 'Nos thés proviennent des meilleurs jardins du monde, nos compléments sont certifiés et testés.',
    },
    {
      icon: Globe,
      title: 'Responsabilité',
      description: 'Commerce équitable, emballages recyclables et respect de l\'environnement à chaque étape.',
    },
  ];

  const stats = [
    { value: '50+', label: 'Produits premium' },
    { value: '10K+', label: 'Clients satisfaits' },
    { value: '15+', label: 'Pays d\'origine' },
    { value: '100%', label: 'Naturel & Bio' },
  ];

  const team = [
    {
      name: 'Marie Dubois',
      role: 'Fondatrice & Experte en thés',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Passionnée par les thés depuis 15 ans, Marie parcourt le monde pour dénicher les meilleurs crus.',
    },
    {
      name: 'Thomas Martin',
      role: 'Naturopathe & Co-fondateur',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Naturopathe certifié, Thomas assure la qualité et l\'efficacité de nos compléments alimentaires.',
    },
    {
      name: 'Sophie Laurent',
      role: 'Responsable Qualité',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Sophie veille à ce que chaque produit respecte nos standards exigeants de qualité et de traçabilité.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-emerald-600 to-emerald-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxIiBvcGFjaXR5PSIuMyIvPjwvZz48L3N2Zz4=')]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-28 relative">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6">
              Notre Histoire,{' '}
              <span className="text-amber-300">Votre Bien-être</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-emerald-100 leading-relaxed mb-6 sm:mb-8">
              Depuis notre création, Tilleul & Safran s'engage à vous offrir le meilleur de la nature.
              Des thés d'exception aux compléments alimentaires soigneusement formulés, chaque produit
              est une promesse de qualité et de bien-être.
            </p>
            <Link href="/produits">
              <Button size="lg" variant="secondary" className="inline-flex items-center gap-2">
                Découvrir nos produits
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 sm:py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-600 mb-1 sm:mb-2">{stat.value}</p>
                <p className="text-xs sm:text-sm md:text-base text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                Une passion née du voyage
              </h2>
              <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                <p>
                  Tout a commencé lors d'un voyage au Japon, où notre fondatrice Marie a découvert
                  l'art ancestral de la cérémonie du thé. Fascinée par la richesse des saveurs et
                  les bienfaits millénaires de ces infusions, elle a décidé de partager cette passion.
                </p>
                <p>
                  Avec Thomas, naturopathe passionné, ils ont fondé Tilleul & Safran avec une vision
                  claire : rendre accessible les meilleurs produits naturels du monde, en alliant
                  tradition et exigence scientifique.
                </p>
                <p>
                  Aujourd'hui, notre équipe parcourt le monde pour sélectionner les thés les plus fins
                  et formuler des compléments alimentaires efficaces et naturels.
                </p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="https://images.pexels.com/photos/1793035/pexels-photo-1793035.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Notre histoire"
                className="rounded-2xl shadow-lg w-full h-64 sm:h-80 md:h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Nos Valeurs
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Des principes qui guident chacune de nos actions et de nos choix
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center p-4 sm:p-6 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="inline-flex p-3 sm:p-4 bg-emerald-50 rounded-xl mb-3 sm:mb-4">
                  <value.icon className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Notre Équipe
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Des passionnés dévoués à votre bien-être
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {team.map((member) => (
              <div key={member.name} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-xs sm:text-sm text-emerald-600 font-medium mb-2 sm:mb-3">{member.role}</p>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-emerald-50 to-amber-50 rounded-2xl p-6 sm:p-8 md:p-12">
            <div className="text-center mb-8 sm:mb-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                Nos Engagements
              </h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
              <div className="flex flex-col items-center text-center space-y-2 sm:space-y-3">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Truck className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-600" />
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-900">Livraison offerte dès 50 $ CAD</h3>
                <p className="text-xs sm:text-sm text-gray-600">Livraison rapide et soignée partout en France</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-2 sm:space-y-3">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Shield className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-600" />
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-900">Satisfait ou remboursé</h3>
                <p className="text-xs sm:text-sm text-gray-600">30 jours pour changer d'avis, sans condition</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-2 sm:space-y-3">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Users className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-600" />
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-900">Service client réactif</h3>
                <p className="text-xs sm:text-sm text-gray-600">Une équipe à l'écoute du lundi au samedi</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-emerald-600 to-emerald-700 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 sm:space-y-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Prêt à découvrir nos produits ?</h2>
          <p className="text-sm sm:text-base md:text-lg text-emerald-100">
            Explorez notre collection et trouvez les produits qui vous conviennent
          </p>
          <Link href="/produits">
            <Button size="lg" variant="secondary" className="inline-flex items-center gap-2">
              Voir la boutique
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

About.layout = (page: React.ReactNode) => <MainLayout>{page}</MainLayout>;

export default About;
