import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import MainLayout from '../../Layouts/MainLayout';

function Cgv() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-emerald-50 to-white py-10 sm:py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-emerald-600 mb-4 sm:mb-6 transition-colors text-sm sm:text-base">
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            Retour à l'accueil
          </Link>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            Conditions Générales de Vente
          </h1>
          <p className="mt-2 text-sm sm:text-base text-gray-600">Dernière mise à jour : Mars 2024</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        <div className="bg-white rounded-xl shadow-sm p-5 sm:p-6 md:p-8 prose prose-sm sm:prose-base max-w-none prose-emerald">
          <h2>Article 1 – Objet</h2>
          <p>Les présentes conditions générales de vente régissent les ventes de produits effectuées par la société Tilleul & Safran, SARL au capital de 10 000 $ CA, immatriculée au RCS de Paris.</p>

          <h2>Article 2 – Produits</h2>
          <p>Les produits proposés à la vente sont ceux figurant sur le site tilleulsafran.fr, dans la limite des stocks disponibles. Chaque produit est accompagné d'un descriptif détaillé établi par le vendeur.</p>

          <h2>Article 3 – Prix</h2>
          <p>Les prix sont indiqués en dollars canadiens (CAD), toutes taxes comprises (TTC). Tilleul & Safran se réserve le droit de modifier ses prix à tout moment, les produits étant facturés sur la base des tarifs en vigueur au moment de la validation de la commande.</p>

          <h2>Article 4 – Commandes</h2>
          <p>Le client passe commande sur le site internet tilleulsafran.fr. La vente est considérée comme conclue à la date de confirmation de la commande par le vendeur, après vérification de la disponibilité des produits et réception du paiement intégral.</p>

          <h2>Article 5 – Paiement</h2>
          <p>Le paiement est exigible immédiatement à la commande. Le client peut effectuer le règlement par carte bancaire via notre système de paiement sécurisé. Les données de paiement sont cryptées et ne transitent pas par nos serveurs.</p>

          <h2>Article 6 – Livraison</h2>
          <p>Les produits sont livrés à l'adresse indiquée par le client lors de la commande. La livraison est offerte lorsque le sous-total de la commande atteint au moins 50 $ CAD, conformément aux modalités affichées au panier. Les délais de livraison indicatifs sont de 3 à 5 jours ouvrés pour la livraison standard et 1 à 2 jours pour la livraison express.</p>

          <h2>Article 7 – Droit de rétractation</h2>
          <p>Conformément à la législation en vigueur, le client dispose d'un délai de 14 jours à compter de la réception des produits pour exercer son droit de rétractation, sans avoir à justifier de motifs ni à payer de pénalité. Les frais de retour sont à la charge du client.</p>

          <h2>Article 8 – Garanties</h2>
          <p>Tous les produits bénéficient de la garantie légale de conformité et de la garantie contre les vices cachés. En cas de non-conformité d'un produit vendu, il pourra être retourné au vendeur qui le reprendra, l'échangera ou le remboursera.</p>

          <h2>Article 9 – Données personnelles</h2>
          <p>Les informations collectées lors de la commande font l'objet d'un traitement informatique destiné à la gestion des commandes. Conformément au RGPD, le client dispose d'un droit d'accès, de rectification et de suppression de ses données personnelles.</p>

          <h2>Article 10 – Litiges</h2>
          <p>Les présentes conditions générales de vente sont soumises au droit français. En cas de litige, une solution amiable sera recherchée avant toute action judiciaire. À défaut, les tribunaux compétents seront ceux de Paris.</p>
        </div>
      </div>
    </div>
  );
}

Cgv.layout = (page: React.ReactNode) => <MainLayout>{page}</MainLayout>;

export default Cgv;
