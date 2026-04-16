import { Link, usePage } from '@inertiajs/react';
import { Leaf, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import type { Branding, ShopNavCategory, ShopTheme } from '../../types';

const defaultBranding: Branding = {
  logoUrl: null,
  siteName: 'TILLEUL & SAFRAN',
  siteTagline: 'Thés & Bien-être',
};

const defaultTheme: ShopTheme = {
  headerBg: '#ffffff',
  headerText: '#374151',
  headerBorder: '#f3f4f6',
  accent: '#059669',
  accentHover: '#047857',
  footerBg: '#111827',
  footerText: '#d1d5db',
  footerHeading: '#ffffff',
};

interface PageProps {
  shopNav?: ShopNavCategory[];
  theme?: ShopTheme | null;
  branding?: Branding | null;
}

export function Footer() {
  const { shopNav = [], theme: themeProp, branding: brandingProp } = usePage().props as unknown as PageProps;
  const theme = { ...defaultTheme, ...themeProp };
  const branding = { ...defaultBranding, ...brandingProp };

  const navCategories = shopNav.slice(0, 10);

  return (
    <footer style={{ backgroundColor: theme.footerBg, color: theme.footerText }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-12">
          <div>
            <div className="flex items-start gap-2 mb-4">
              {branding.logoUrl ? (
                <div className="space-y-1 min-w-0">
                  <img
                    src={branding.logoUrl}
                    alt={branding.siteName}
                    className="h-10 sm:h-12 w-auto max-w-[200px] object-contain object-left"
                    decoding="async"
                  />
                  <p className="text-xs opacity-70">{branding.siteTagline}</p>
                </div>
              ) : (
                <>
                  <div
                    className="p-2 rounded-lg shadow-sm shrink-0"
                    style={{
                      background: `linear-gradient(to bottom right, ${theme.accent}, ${theme.accentHover})`,
                    }}
                  >
                    <Leaf className="w-6 h-6 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold" style={{ color: theme.footerHeading }}>
                      {branding.siteName}
                    </h3>
                    <p className="text-xs opacity-70">{branding.siteTagline}</p>
                  </div>
                </>
              )}
            </div>
            <p className="text-sm opacity-80 mb-4 max-w-xs">
              Votre destination pour des thés premium et des compléments alimentaires naturels de qualité supérieure.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 rounded-lg transition-colors opacity-90 hover:opacity-100"
                style={{ backgroundColor: `${theme.footerHeading}14` }}
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" style={{ color: theme.footerText }} />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg transition-colors opacity-90 hover:opacity-100"
                style={{ backgroundColor: `${theme.footerHeading}14` }}
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" style={{ color: theme.footerText }} />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg transition-colors opacity-90 hover:opacity-100"
                style={{ backgroundColor: `${theme.footerHeading}14` }}
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" style={{ color: theme.footerText }} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4" style={{ color: theme.footerHeading }}>
              Navigation
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm transition-colors hover:opacity-100 opacity-90" style={{ color: theme.footerText }}>
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/produits" className="text-sm transition-colors hover:opacity-100 opacity-90" style={{ color: theme.footerText }}>
                  Produits
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="text-sm transition-colors hover:opacity-100 opacity-90" style={{ color: theme.footerText }}>
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm transition-colors hover:opacity-100 opacity-90" style={{ color: theme.footerText }}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4" style={{ color: theme.footerHeading }}>
              Catégories
            </h4>
            <ul className="space-y-1.5">
              {navCategories.length === 0 ? (
                <li className="text-sm opacity-60">Bientôt disponible</li>
              ) : (
                navCategories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/produits?categorie=${encodeURIComponent(cat.slug)}`}
                      className="text-sm transition-colors inline-block py-0.5"
                      style={{ color: theme.footerText }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = theme.accent;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = theme.footerText;
                      }}
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))
              )}
              {shopNav.length > 10 && (
                <li>
                  <Link
                    href="/produits"
                    className="text-sm font-medium pt-1 inline-block"
                    style={{ color: theme.accent }}
                  >
                    Tout le catalogue →
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4" style={{ color: theme.footerHeading }}>
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: theme.accent }} />
                <span className="text-sm opacity-90">123 Rue de la Santé, 75013 Paris, France</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" style={{ color: theme.accent }} />
                <span className="text-sm opacity-90">+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0" style={{ color: theme.accent }} />
                <span className="text-sm opacity-90">contact@tilleulsafran.fr</span>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="border-t mt-8 sm:mt-12 pt-6 sm:pt-8"
          style={{ borderColor: `${theme.footerHeading}22` }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-sm opacity-70">© 2024 Tilleul & Safran. Tous droits réservés.</p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <Link
                href="/mentions-legales"
                className="text-xs sm:text-sm opacity-80 transition-colors"
                style={{ color: theme.footerText }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = theme.accent;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = theme.footerText;
                }}
              >
                Mentions légales
              </Link>
              <Link
                href="/politique-confidentialite"
                className="text-xs sm:text-sm opacity-80 transition-colors"
                style={{ color: theme.footerText }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = theme.accent;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = theme.footerText;
                }}
              >
                Confidentialité
              </Link>
              <Link
                href="/cgv"
                className="text-xs sm:text-sm opacity-80 transition-colors"
                style={{ color: theme.footerText }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = theme.accent;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = theme.footerText;
                }}
              >
                CGV
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
