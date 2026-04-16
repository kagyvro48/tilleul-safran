import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Thé Vert Sencha Premium',
    slug: 'the-vert-sencha-premium',
    description: 'Un thé vert japonais délicat aux notes végétales et marines. Riche en antioxydants, il offre une expérience gustative raffinée.',
    price: 18.90,
    originalPrice: 24.90,
    category: 'thes-verts',
    image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1484808/pexels-photo-1484808.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    inStock: true,
    rating: 4.8,
    reviewCount: 124,
    tags: ['Bio', 'Antioxydant', 'Japonais'],
    benefits: ['Riche en antioxydants', 'Favorise la concentration', 'Stimule le métabolisme'],
    ingredients: ['Thé vert Sencha 100%'],
    weight: '100g'
  },
  {
    id: '2',
    name: 'Thé Noir Earl Grey',
    slug: 'the-noir-earl-grey',
    description: 'Le classique intemporel parfumé à la bergamote. Un équilibre parfait entre force et délicatesse.',
    price: 16.50,
    category: 'thes-noirs',
    image: 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    inStock: true,
    rating: 4.9,
    reviewCount: 203,
    tags: ['Classique', 'Bergamote', 'Raffiné'],
    benefits: ['Énergisant', 'Améliore la digestion', 'Riche en théine'],
    ingredients: ['Thé noir', 'Huile essentielle de bergamote'],
    weight: '100g'
  },
  {
    id: '3',
    name: 'Infusion Tilleul & Safran',
    slug: 'infusion-tilleul-safran',
    description: 'Notre mélange signature associant la douceur du tilleul aux notes précieuses du safran.',
    price: 22.90,
    category: 'tisanes-infusions',
    image: 'https://images.pexels.com/photos/1793035/pexels-photo-1793035.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1793035/pexels-photo-1793035.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    inStock: true,
    rating: 5.0,
    reviewCount: 89,
    tags: ['Signature', 'Bio', 'Relaxant', 'Premium'],
    benefits: ['Favorise le sommeil', 'Réduit le stress', 'Propriétés antioxydantes'],
    ingredients: ['Fleurs de tilleul', 'Safran', 'Miel de lavande'],
    weight: '50g'
  },
  {
    id: '4',
    name: 'Oméga-3 Premium',
    slug: 'omega-3-premium',
    description: 'Complément alimentaire riche en acides gras essentiels pour la santé cardiovasculaire.',
    price: 29.90,
    category: 'complements-alimentaires',
    image: 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    inStock: true,
    rating: 4.7,
    reviewCount: 156,
    tags: ['Santé', 'Cardiovasculaire', 'EPA-DHA'],
    benefits: ['Santé cardiovasculaire', 'Fonction cérébrale', 'Anti-inflammatoire'],
    ingredients: ['Huile de poisson', 'Vitamine E'],
    weight: '60 capsules'
  },
  {
    id: '5',
    name: 'Thé Vert Matcha',
    slug: 'the-vert-matcha',
    description: 'Poudre de thé vert cérémonial du Japon. Riche en L-théanine et antioxydants.',
    price: 34.90,
    category: 'thes-verts',
    image: 'https://images.pexels.com/photos/4021971/pexels-photo-4021971.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/4021971/pexels-photo-4021971.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    inStock: true,
    rating: 4.9,
    reviewCount: 178,
    tags: ['Bio', 'Cérémonial', 'Japonais', 'Premium'],
    benefits: ['Énergie durable', 'Concentration', 'Détoxifiant'],
    ingredients: ['Poudre de thé vert Matcha 100%'],
    weight: '30g'
  },
  {
    id: '6',
    name: 'Tisane Camomille',
    slug: 'tisane-camomille',
    description: 'Fleurs de camomille bio pour des moments de détente absolue.',
    price: 12.90,
    category: 'tisanes-infusions',
    image: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    inStock: true,
    rating: 4.6,
    reviewCount: 92,
    tags: ['Bio', 'Relaxant', 'Naturel'],
    benefits: ['Améliore le sommeil', 'Calme le système nerveux', 'Propriétés digestives'],
    ingredients: ['Fleurs de camomille 100%'],
    weight: '50g'
  },
  {
    id: '7',
    name: 'Vitamine D3 + K2',
    slug: 'vitamine-d3-k2',
    description: 'Synergie parfaite pour la santé osseuse et le système immunitaire.',
    price: 24.90,
    category: 'complements-alimentaires',
    image: 'https://images.pexels.com/photos/3683041/pexels-photo-3683041.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/3683041/pexels-photo-3683041.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    inStock: true,
    rating: 4.8,
    reviewCount: 143,
    tags: ['Immunité', 'Os', 'Vitamine'],
    benefits: ['Renforce les os', 'Soutien immunitaire', 'Santé cardiovasculaire'],
    ingredients: ['Vitamine D3', 'Vitamine K2', 'Huile MCT'],
    weight: '60 capsules'
  },
  {
    id: '8',
    name: 'Thé Noir Darjeeling',
    slug: 'the-noir-darjeeling',
    description: 'Le champagne des thés, cultivé dans les hauteurs de l\'Himalaya.',
    price: 21.50,
    category: 'thes-noirs',
    image: 'https://images.pexels.com/photos/1893647/pexels-photo-1893647.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1893647/pexels-photo-1893647.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    inStock: true,
    rating: 4.7,
    reviewCount: 87,
    tags: ['Premium', 'Himalaya', 'Délicat'],
    benefits: ['Énergisant naturel', 'Riche en antioxydants', 'Améliore la concentration'],
    ingredients: ['Thé noir Darjeeling 100%'],
    weight: '100g'
  }
];
