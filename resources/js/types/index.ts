export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number | null;
  /** Slug de la catégorie / type (table categories) — filtres / URLs */
  category: string;
  /** Slug de la collection (table collections) */
  collectionSlug?: string;
  typeName?: string;
  collectionName?: string;
  image: string;
  images: string[];
  inStock: boolean;
  rating: number;
  reviewCount: number;
  tags: string[];
  benefits?: string[];
  ingredients?: string[];
  weight?: string;
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

export interface ShopNavCollection {
  id: string;
  name: string;
  slug: string;
}

export interface ShopNavCategory {
  id: string;
  name: string;
  slug: string;
  collections: ShopNavCollection[];
}

/** Logo + textes boutique (paramètres généraux) */
export interface Branding {
  logoUrl: string | null;
  siteName: string;
  siteTagline: string;
}

/** Thème vitrine (admin → paramètres → apparence) */
export interface ShopTheme {
  headerBg: string;
  headerText: string;
  headerBorder: string;
  accent: string;
  accentHover: string;
  footerBg: string;
  footerText: string;
  footerHeading: string;
}
