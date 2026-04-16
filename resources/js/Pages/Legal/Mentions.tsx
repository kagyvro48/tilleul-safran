import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import MainLayout from '../../Layouts/MainLayout';

function Mentions() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-emerald-50 to-white py-10 sm:py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-emerald-600 mb-4 sm:mb-6 transition-colors text-sm sm:text-base">
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            Retour à l'accueil
          </Link>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            Mentions Légales
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        <div className="bg-white rounded-xl shadow-sm p-5 sm:p-6 md:p-8 prose prose-sm sm:prose-base max-w-none prose-emerald">
          <h2>Éditeur du site</h2>
          <p>
            <strong>Tilleul & Safran SARL</strong><br />
            Capital social : 10 000 $ CA<br />
            RCS Paris : XXX XXX XXX<br />
            Siège social : 123 Rue de la Santé, 75013 Paris, France<br />
            Téléphone : +33 1 23 45 67 89<br />
            Email : contact@tilleulsafran.fr<br />
            Directeur de la publication : Marie Dubois
          </p>

          <h2>Hébergement</h2>
          <p>
            Le site tilleulsafran.fr est hébergé par :<br />
            <strong>OVH SAS</strong><br />
            2 rue Kellermann, 59100 Roubaix, France<br />
            Téléphone : 1007
          </p>

          <h2>Propriété intellectuelle</h2>
          <p>L'ensemble du contenu de ce site (textes, images, logos, icônes, sons, logiciels, etc.) est la propriété exclusive de Tilleul & Safran ou de ses partenaires. Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site est interdite, sauf autorisation écrite préalable.</p>

          <h2>Limitation de responsabilité</h2>
          <p>Les informations contenues sur ce site sont aussi précises que possible et le site est périodiquement remis à jour, mais peut toutefois contenir des inexactitudes, des omissions ou des lacunes. Tilleul & Safran ne pourra être tenue responsable des dommages directs ou indirects résultant de l'accès ou de l'utilisation du site.</p>

          <h2>Liens hypertextes</h2>
          <p>Le site peut contenir des liens vers d'autres sites internet. Tilleul & Safran n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu.</p>

          <h2>Droit applicable</h2>
          <p>Les présentes mentions légales sont régies par le droit français. En cas de litige, les tribunaux français seront seuls compétents.</p>

          <h2>Crédits</h2>
          <p>
            Design et développement : Tilleul & Safran<br />
            Photographies : Pexels (licence libre)<br />
            Icônes : Lucide Icons (MIT License)
          </p>
        </div>
      </div>
    </div>
  );
}

Mentions.layout = (page: React.ReactNode) => <MainLayout>{page}</MainLayout>;

export default Mentions;
