import { useState, useRef, useEffect, type CSSProperties } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { ShoppingCart, Menu, X, Search, Leaf, ChevronDown } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import type { Branding, ShopNavCategory, ShopTheme } from '../../types';

interface PageProps {
  shopNav?: ShopNavCategory[];
  theme?: ShopTheme | null;
  branding?: Branding | null;
}

interface HeaderProps {
  onCartOpen: () => void;
}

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

export function Header({ onCartOpen }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [boutiqueOpen, setBoutiqueOpen] = useState(false);
  const boutiqueRef = useRef<HTMLDivElement>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { cart } = useCart();
  const { shopNav = [], theme: themeProp, branding: brandingProp } = usePage().props as unknown as PageProps;
  const theme = { ...defaultTheme, ...themeProp };
  const branding = { ...defaultBranding, ...brandingProp };

  useEffect(() => {
    if (!boutiqueOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (boutiqueRef.current && !boutiqueRef.current.contains(e.target as Node)) {
        setBoutiqueOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBoutiqueOpen(false);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [boutiqueOpen]);

  const clearLeaveTimer = () => {
    if (leaveTimer.current) {
      clearTimeout(leaveTimer.current);
      leaveTimer.current = null;
    }
  };

  const scheduleCloseBoutique = () => {
    clearLeaveTimer();
    leaveTimer.current = setTimeout(() => setBoutiqueOpen(false), 200);
  };

  const openBoutique = () => {
    clearLeaveTimer();
    setBoutiqueOpen(true);
  };

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md shadow-sm"
      style={
        {
          backgroundColor: `color-mix(in srgb, ${theme.headerBg} 93%, transparent)`,
          borderBottom: `1px solid ${theme.headerBorder}`,
          color: theme.headerText,
          ['--ts-accent' as string]: theme.accent,
          ['--ts-accent-hover' as string]: theme.accentHover,
        } as CSSProperties
      }
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[auto_1fr_auto] lg:grid-cols-[minmax(0,auto)_minmax(0,1fr)_auto] items-center gap-2 sm:gap-4 h-14 sm:h-16">
          {/* Mobile menu */}
          <button
            type="button"
            className="lg:hidden p-2 -ml-1 rounded-xl transition-colors shrink-0"
            style={{ color: theme.headerText }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = `${theme.accent}18`;
              e.currentTarget.style.color = theme.accent;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '';
              e.currentTarget.style.color = theme.headerText;
            }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo — seul lien « accueil » (plus de doublon avec un texte par-dessus) */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 sm:gap-2.5 group min-w-0 shrink-0 relative z-10 justify-self-center lg:justify-self-start"
            style={{ backgroundColor: theme.headerBg }}
            aria-label={`${branding.siteName} — Accueil`}
          >
            {branding.logoUrl ? (
              <div className="flex flex-col gap-0.5 min-w-0 max-w-[min(14rem,50vw)] sm:max-w-[16rem]">
                <img
                  src={branding.logoUrl}
                  alt={branding.siteName}
                  className="h-8 sm:h-10 w-auto object-contain object-left"
                  decoding="async"
                />
                <p className="text-[10px] sm:text-xs truncate opacity-70 hidden sm:block">{branding.siteTagline}</p>
              </div>
            ) : (
              <>
                <div
                  className="p-1.5 sm:p-2 rounded-xl shadow-sm transition-all group-hover:shadow-md shrink-0"
                  style={{
                    background: `linear-gradient(to bottom right, ${theme.accent}, ${theme.accentHover})`,
                  }}
                >
                  <Leaf className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                </div>
                <div className="min-w-0 hidden sm:block text-left">
                  <span
                    className="text-base sm:text-xl md:text-2xl font-bold block truncate"
                    style={{
                      background: `linear-gradient(to right, ${theme.accent}, #d97706)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {branding.siteName}
                  </span>
                  <p className="text-[10px] sm:text-xs truncate opacity-70">{branding.siteTagline}</p>
                </div>
              </>
            )}
          </Link>

          {/* Desktop navigation — compact : Produits + Boutique (méga-menu) */}
          <nav
            className="hidden lg:flex items-center justify-center gap-1 min-w-0 px-2"
            aria-label="Navigation principale"
          >
            <Link
              href="/produits"
              className="px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
              style={{ color: theme.headerText }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = theme.accent;
                e.currentTarget.style.backgroundColor = `${theme.accent}14`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = theme.headerText;
                e.currentTarget.style.backgroundColor = '';
              }}
            >
              Tous les produits
            </Link>

            <div
              ref={boutiqueRef}
              className="relative shrink-0"
              onMouseEnter={openBoutique}
              onMouseLeave={scheduleCloseBoutique}
            >
              <button
                type="button"
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
                style={{ color: boutiqueOpen ? theme.accent : theme.headerText, backgroundColor: boutiqueOpen ? `${theme.accent}14` : undefined }}
                aria-expanded={boutiqueOpen}
                aria-haspopup="true"
                onClick={(e) => {
                  e.stopPropagation();
                  setBoutiqueOpen((o) => !o);
                }}
              >
                Boutique
                <ChevronDown className={`w-4 h-4 transition-transform ${boutiqueOpen ? 'rotate-180' : ''}`} />
              </button>

              {boutiqueOpen && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[min(calc(100vw-2rem),56rem)] z-[60]"
                  onMouseEnter={openBoutique}
                  onMouseLeave={scheduleCloseBoutique}
                >
                  <div
                    className="rounded-2xl border shadow-2xl p-5 sm:p-6 grid sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 max-h-[min(70vh,28rem)] overflow-y-auto overscroll-contain"
                    style={{ backgroundColor: theme.headerBg, borderColor: theme.headerBorder }}
                  >
                    {shopNav.map((cat) => (
                      <div key={cat.id} className="min-w-0">
                        <Link
                          href={`/produits?categorie=${encodeURIComponent(cat.slug)}`}
                          className="font-semibold text-sm sm:text-base block mb-2 hover:underline"
                          style={{ color: theme.headerText }}
                          onClick={() => setBoutiqueOpen(false)}
                        >
                          {cat.name}
                          <span className="block text-xs font-normal opacity-60 mt-0.5">Voir toute la catégorie</span>
                        </Link>
                        <ul className="space-y-0.5 border-l-2 pl-3" style={{ borderColor: `${theme.accent}55` }}>
                          {cat.collections.length === 0 ? (
                            <li className="text-xs opacity-50">Collections à venir</li>
                          ) : (
                            cat.collections.map((col) => (
                              <li key={col.id}>
                                <Link
                                  href={`/produits?categorie=${encodeURIComponent(cat.slug)}&collection=${encodeURIComponent(col.slug)}`}
                                  className="text-sm py-1 block rounded-r-md transition-colors hover:bg-black/[0.03]"
                                  style={{ color: theme.headerText }}
                                  onMouseEnter={(e) => {
                                    e.currentTarget.style.color = theme.accent;
                                  }}
                                  onMouseLeave={(e) => {
                                    e.currentTarget.style.color = theme.headerText;
                                  }}
                                  onClick={() => setBoutiqueOpen(false)}
                                >
                                  {col.name}
                                </Link>
                              </li>
                            ))
                          )}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Actions */}
          <div className="flex items-center justify-end gap-0.5 sm:gap-2 md:gap-3 shrink-0">
            <Link
              href="/recherche"
              className="p-2 rounded-xl transition-colors"
              style={{ color: theme.headerText }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = `${theme.headerText}12`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '';
              }}
              aria-label="Recherche"
            >
              <Search className="w-5 h-5" />
            </Link>

            <button
              type="button"
              onClick={onCartOpen}
              className="relative p-2 rounded-xl transition-colors"
              style={{ color: theme.headerText }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = `${theme.headerText}12`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '';
              }}
              aria-label="Panier"
            >
              <ShoppingCart className="w-5 h-5" />
              {cart.itemCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 text-white text-[10px] sm:text-xs font-bold rounded-full min-w-[1.125rem] h-[1.125rem] sm:min-w-5 sm:h-5 flex items-center justify-center px-0.5"
                  style={{ backgroundColor: theme.accent }}
                >
                  {cart.itemCount > 99 ? '99+' : cart.itemCount}
                </span>
              )}
            </button>

            <Link
              href="/connexion"
              className="hidden lg:inline-flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors"
              style={{ color: theme.headerText }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = theme.accent;
                e.currentTarget.style.backgroundColor = `${theme.accent}14`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = theme.headerText;
                e.currentTarget.style.backgroundColor = '';
              }}
            >
              Connexion
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile drawer — accordéons par catégorie */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden border-t overflow-y-auto overscroll-contain shadow-lg max-h-[min(72vh,calc(100dvh-3.5rem))]"
          style={{ borderColor: theme.headerBorder, backgroundColor: theme.headerBg }}
        >
          <nav className="px-2 py-2 pb-4" aria-label="Menu mobile">
            <Link
              href="/produits"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors"
              style={{ color: theme.headerText }}
            >
              Tous les produits
            </Link>

            <p className="px-3 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-wider opacity-50">Catégories</p>
            <div className="rounded-xl border overflow-hidden" style={{ borderColor: theme.headerBorder }}>
              {shopNav.map((cat) => {
                const open = mobileExpanded === cat.slug;
                return (
                  <div key={cat.id} className="border-b last:border-b-0" style={{ borderColor: theme.headerBorder }}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm font-medium transition-colors"
                      style={{ color: theme.headerText, backgroundColor: open ? `${theme.accent}0d` : undefined }}
                      onClick={() => setMobileExpanded((s) => (s === cat.slug ? null : cat.slug))}
                      aria-expanded={open}
                    >
                      <span className="truncate">{cat.name}</span>
                      <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    {open && (
                      <div className="px-2 pb-2 space-y-0.5">
                        <Link
                          href={`/produits?categorie=${encodeURIComponent(cat.slug)}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block px-3 py-1.5 text-sm rounded-lg font-medium"
                          style={{ color: theme.accent }}
                        >
                          Toute la catégorie « {cat.name} »
                        </Link>
                        {cat.collections.map((col) => (
                          <Link
                            key={col.id}
                            href={`/produits?categorie=${encodeURIComponent(cat.slug)}&collection=${encodeURIComponent(col.slug)}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-3 py-1.5 text-sm rounded-lg opacity-85 hover:opacity-100 transition-opacity"
                            style={{ color: theme.headerText }}
                          >
                            {col.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <Link
              href="/connexion"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center mt-3 mx-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-95"
              style={{ backgroundColor: theme.accent }}
            >
              Connexion
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
