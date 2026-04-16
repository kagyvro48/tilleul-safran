import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import MainLayout from '../../Layouts/MainLayout';

function Privacy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-emerald-50 to-white py-10 sm:py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-emerald-600 mb-4 sm:mb-6 transition-colors text-sm sm:text-base">
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            Retour à l'accueil
          </Link>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            Politique de Confidentialité
          </h1>
          <p className="mt-2 text-sm sm:text-base text-gray-600">Dernière mise à jour : Mars 2024</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        <div className="bg-white rounded-xl shadow-sm p-5 sm:p-6 md:p-8 prose prose-sm sm:prose-base max-w-none prose-emerald">
          <h2>1. Collecte des données</h2>
          <p>Nous collectons les données personnelles que vous nous fournissez lors de la création de votre compte, de la passation d'une commande ou de l'inscription à notre newsletter. Ces données incluent : nom, prénom, adresse email, adresse postale, numéro de téléphone.</p>

          <h2>2. Utilisation des données</h2>
          <p>Vos données personnelles sont utilisées pour :</p>
          <ul>
            <li>Traiter et livrer vos commandes</li>
            <li>Gérer votre compte client</li>
            <li>Vous envoyer des communications marketing (avec votre consentement)</li>
            <li>Améliorer nos services et votre expérience utilisateur</li>
            <li>Respecter nos obligations légales</li>
          </ul>

          <h2>3. Protection des données</h2>
          <p>Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles appropriées pour protéger vos données personnelles contre tout accès non autorisé, modification, divulgation ou destruction. Les paiements sont traités via des protocoles sécurisés (SSL/TLS).</p>

          <h2>4. Cookies</h2>
          <p>Notre site utilise des cookies pour améliorer votre expérience de navigation. Vous pouvez configurer votre navigateur pour refuser les cookies, mais cela pourrait affecter certaines fonctionnalités du site.</p>
          <p>Types de cookies utilisés :</p>
          <ul>
            <li><strong>Cookies essentiels :</strong> nécessaires au fonctionnement du site</li>
            <li><strong>Cookies analytiques :</strong> pour comprendre l'utilisation du site</li>
            <li><strong>Cookies de préférence :</strong> pour mémoriser vos choix</li>
          </ul>

          <h2>5. Partage des données</h2>
          <p>Nous ne vendons ni ne louons vos données personnelles à des tiers. Nous pouvons partager vos données avec nos partenaires de confiance uniquement pour le traitement des commandes (livraison, paiement) et dans le respect strict de cette politique.</p>

          <h2>6. Vos droits</h2>
          <p>Conformément au RGPD, vous disposez des droits suivants :</p>
          <ul>
            <li><strong>Droit d'accès :</strong> obtenir une copie de vos données</li>
            <li><strong>Droit de rectification :</strong> corriger vos données</li>
            <li><strong>Droit à l'effacement :</strong> supprimer vos données</li>
            <li><strong>Droit à la portabilité :</strong> recevoir vos données dans un format structuré</li>
            <li><strong>Droit d'opposition :</strong> vous opposer au traitement de vos données</li>
          </ul>
          <p>Pour exercer ces droits, contactez-nous à : <a href="mailto:privacy@tilleulsafran.fr">privacy@tilleulsafran.fr</a></p>

          <h2>7. Conservation des données</h2>
          <p>Vos données sont conservées pendant la durée nécessaire aux finalités pour lesquelles elles ont été collectées, et dans le respect des obligations légales de conservation.</p>

          <h2>8. Contact</h2>
          <p>Pour toute question relative à cette politique de confidentialité, vous pouvez nous contacter à l'adresse : privacy@tilleulsafran.fr ou par courrier à : Tilleul & Safran, 123 Rue de la Santé, 75013 Paris.</p>
        </div>
      </div>
    </div>
  );
}

Privacy.layout = (page: React.ReactNode) => <MainLayout>{page}</MainLayout>;

export default Privacy;
