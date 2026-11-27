import type { Product, CategoryId, ProductSpecifications, ProductReview, FilterState } from '../types';
import { CATEGORIES_DATA } from './categoriesData';
import { BRANDS_DATA } from './brandsData';

// Curated high quality imagery for each category and subcategory
const CATEGORY_IMAGES: Record<CategoryId, string[]> = {
  'furniture': [
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1540518614846-7ede433c4ef4?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1580481077195-c3a9927b74b7?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80',
  ],
  'kitchen-appliances': [
    'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1588854337221-4cf9fa96059c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=800&q=80',
  ],
  'home-decor': [
    'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  ],
  'lighting': [
    'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
  ],
  'bedding': [
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1540518614846-7ede433c4ef4?auto=format&fit=crop&w=800&q=80',
  ],
  'wall-art': [
    'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1582561424760-0321d75e81fa?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1580136579312-94651dfd596d?auto=format&fit=crop&w=800&q=80',
  ]
};

// Luxury Materials dictionary for realistic specs
const CATEGORY_MATERIALS: Record<CategoryId, string[]> = {
  'furniture': ['Solid American Walnut', 'Smoked White Oak', 'Italian Full-Grain Aniline Leather', 'Bouclé Wool Blend', 'Brushed Champagne Brass', 'Teak & Natural Rattan'],
  'kitchen-appliances': ['Brushed 304 Stainless Steel', 'Matte Cast Iron & Brass', 'Borosilicate Glass & Cast Aluminium', 'Satin Black Metallic Finish', 'Treated Ceramic Quartz'],
  'home-decor': ['Hand-Blown Murano Crystal', 'Solid Carrara Marble', 'Antiqued Patinated Brass', 'Hand-Thrown Ceramic Stoneware', 'Natural Terracotta', 'Travertine Stone'],
  'lighting': ['Milled Solid Brass', 'Hand-Cut Bohemian Crystal', 'Frosted Opal Glass', 'Spun Aluminum & Bronze', 'Hand-Chiseled Alabaster'],
  'bedding': ['100% Giza Egyptian Long-Staple Cotton', 'Grade 6A Mulberry Silk', 'European Washed Flax Linen', 'Hungarian Goose Down', 'Luxe Bamboo Viscose Sateen'],
  'wall-art': ['Archival 400gsm Cotton Canvas', 'Hand-Hammered Patinated Bronze', 'Solid Walnut Float Frame', 'German Etching Rag Paper', 'Textured Mineral Plaster & Gold Leaf']
};

const CATEGORY_COLORS: Record<CategoryId, { name: string; hex: string }[]> = {
  'furniture': [
    { name: 'Warm Walnut', hex: '#38281E' },
    { name: 'Oatmeal Boucle', hex: '#EAE4DA' },
    { name: 'Cognac Leather', hex: '#9E5B32' },
    { name: 'Charcoal Linen', hex: '#2A2928' },
    { name: 'Ivory Sand', hex: '#FAF6EE' }
  ],
  'kitchen-appliances': [
    { name: 'Brushed Stainless', hex: '#D1D5DB' },
    { name: 'Matte Onyx Black', hex: '#1C1917' },
    { name: 'Champagne Brass', hex: '#C8A97E' },
    { name: 'Pure White Enamel', hex: '#F9FAFB' }
  ],
  'home-decor': [
    { name: 'Carrara White', hex: '#F5F5F4' },
    { name: 'Burnished Brass', hex: '#B38F5A' },
    { name: 'Smoke Amber', hex: '#785A3C' },
    { name: 'Travertine Ochre', hex: '#D6C7B2' },
    { name: 'Earthy Terracotta', hex: '#B35E44' }
  ],
  'lighting': [
    { name: 'Aged Milled Brass', hex: '#C8A97E' },
    { name: 'Matte Architectural Black', hex: '#18181B' },
    { name: 'Opaline White', hex: '#FFFFFF' },
    { name: 'Polished Nickel', hex: '#E2E8F0' }
  ],
  'bedding': [
    { name: 'Pristine Snow White', hex: '#FFFFFF' },
    { name: 'Warm Champagne', hex: '#EFE8DD' },
    { name: 'Muted Taupe', hex: '#9C9083' },
    { name: 'Sage Celadon', hex: '#9AA797' },
    { name: 'Midnight Charcoal', hex: '#24272B' }
  ],
  'wall-art': [
    { name: 'Tonal Mineral Ochre', hex: '#B08968' },
    { name: 'Raw Plaster White', hex: '#F4F1EA' },
    { name: 'Monochrome Ink', hex: '#18181B' },
    { name: 'Gilded Amber', hex: '#C59B27' },
    { name: 'Aegean Slate', hex: '#475569' }
  ]
};

// Realistic Luxury reviews pool
const SAMPLE_REVIEWS: ProductReview[] = [
  {
    id: 'rev-1',
    author: 'Eleanor Vance, Architectural Digest',
    rating: 5,
    date: '2 weeks ago',
    title: 'An heirloom centerpiece of flawless craftsmanship',
    comment: 'The tactile quality and balance of this piece exceed expectations. The joinery is invisible and the materials have a sublime organic warmth.',
    verifiedPurchase: true
  },
  {
    id: 'rev-2',
    author: 'Julian Thorne, Interior Architect',
    rating: 5,
    date: '1 month ago',
    title: 'Transformative presence in high-ceiling residential spaces',
    comment: 'Specified this for our latest Penthouse commission. Delivery was seamless and white-glove setup handled everything with absolute care.',
    verifiedPurchase: true
  },
  {
    id: 'rev-3',
    author: 'Claire Sterling',
    rating: 4.8,
    date: '2 months ago',
    title: 'Exquisite finish and comforting tactile luxury',
    comment: 'Remarkable finish that catches morning light gorgeously. You can immediately feel the difference in artisanal weight compared to mass-produced items.',
    verifiedPurchase: true
  }
];

// Product name adjectives and nouns
const LUXURY_ADJECTIVES = [
  'Artisanal', 'Bespoke', 'Architectural', 'Celestial', 'Imperial',
  'Minimalist', 'Monolithic', 'Sculptural', 'Heirloom', 'Sartorial',
  'Organic', 'Tuscan', 'Nordic', 'Fluted', 'Heritage',
  'Elysian', 'Symphonic', 'Contemporary', 'Sublime', 'Verona'
];

/**
 * Generate 6,000 structured realistic products (120 brands * 50 products)
 */
function generateCatalogue(): Product[] {
  const catalogue: Product[] = [];
  let globalIndex = 0;

  for (const brand of BRANDS_DATA) {
    const categoryInfo = CATEGORIES_DATA[brand.categoryId];
    const subcats = categoryInfo.subcategories;
    const imagesPool = CATEGORY_IMAGES[brand.categoryId] || CATEGORY_IMAGES['furniture'];
    const materialsPool = CATEGORY_MATERIALS[brand.categoryId];
    const colorsPool = CATEGORY_COLORS[brand.categoryId];

    for (let p = 0; p < 50; p++) {
      globalIndex++;
      const subcat = subcats[p % subcats.length];
      const adj = LUXURY_ADJECTIVES[(p + globalIndex) % LUXURY_ADJECTIVES.length];
      const primaryMaterial = materialsPool[(p + 3) % materialsPool.length];
      
      const productId = `RK-${brand.categoryId.toUpperCase().slice(0, 4)}-${String(globalIndex).padStart(5, '0')}`;
      const productName = `${brand.name} ${adj} ${subcat.replace(/s$/, '')} Series ${100 + (p * 5)}`;
      
      // Pricing logic: realistic luxury pricing based on category
      let basePrice = 280;
      if (brand.categoryId === 'furniture') basePrice = 850 + (p * 45);
      else if (brand.categoryId === 'kitchen-appliances') basePrice = 350 + (p * 35);
      else if (brand.categoryId === 'lighting') basePrice = 420 + (p * 30);
      else if (brand.categoryId === 'home-decor') basePrice = 160 + (p * 18);
      else if (brand.categoryId === 'bedding') basePrice = 210 + (p * 22);
      else if (brand.categoryId === 'wall-art') basePrice = 320 + (p * 28);

      const discountPercent = p % 3 === 0 ? 15 : (p % 5 === 0 ? 20 : (p % 7 === 0 ? 10 : 0));
      const regularPrice = basePrice;
      const discountedPrice = discountPercent > 0 ? Math.round(regularPrice * (1 - discountPercent / 100)) : regularPrice;
      
      const rating = Number((4.3 + ((p * 7) % 7) * 0.1).toFixed(1));
      const reviewCount = 18 + ((p * 13) % 180);

      // Select 3 rich photography images
      const img1 = imagesPool[(p + globalIndex) % imagesPool.length];
      const img2 = imagesPool[(p + globalIndex + 1) % imagesPool.length];
      const img3 = imagesPool[(p + globalIndex + 2) % imagesPool.length];

      // Build category-specific specifications
      const specs: ProductSpecifications = {
        dimensions: `${80 + (p % 10) * 8}cm x ${50 + (p % 6) * 5}cm x ${45 + (p % 8) * 6}cm`,
        weight: `${12 + (p % 15) * 2.5} kg`,
        material: primaryMaterial,
        finish: (p % 2 === 0) ? 'Matte Satin Hand-Waxed' : 'Natural Patinated Luster',
        warranty: '10-Year Comprehensive Craftsmanship Guarantee',
        careInstructions: 'Dust with soft micro-fiber cloth; condition natural surfaces bi-annually.'
      };

      if (brand.categoryId === 'furniture') {
        specs.upholstery = p % 2 === 0 ? 'Full-Grain Tuscan Aniline Leather' : 'Belgian High-Performance Bouclé Linen';
        specs.seatingCapacity = subcat.includes('Sofa') ? '3 - 5 Persons' : (subcat.includes('Dining') ? '6 - 8 Persons' : '1 - 2 Persons');
        specs.assemblyDetails = 'Complimentary Professional White-Glove Installation Included';
        specs.color = colorsPool[p % colorsPool.length].name;
      } else if (brand.categoryId === 'kitchen-appliances') {
        specs.capacity = `${1.8 + (p % 5) * 0.8} Litres / Volume Metric`;
        specs.power = `${1200 + (p % 6) * 200} Watts Ultra-Quiet Inverter`;
        specs.energyRating = '5-Star International Efficiency Certified';
        specs.keyFeatures = [
          'Eco-Intelligent Temperature Sensing',
          'Acoustic Motor Dampening (<45dB)',
          'SmartTouch OLED Integrated Interface',
          'Medical Grade Stainless Steel Contact Parts'
        ];
        specs.warranty = '5-Year Motor & Core Component Warranty';
      } else if (brand.categoryId === 'home-decor') {
        specs.color = colorsPool[p % colorsPool.length].name;
        specs.careInstructions = 'Wipe gently with clean lukewarm water and chamois leather; avoid harsh abrasives.';
      } else if (brand.categoryId === 'lighting') {
        specs.lightType = subcat.includes('Chandelier') ? 'Cascading Warm Ambient LED Array' : 'Sculptural Directional Luminaire';
        specs.wattage = `${24 + (p % 5) * 8}W High CRI (98+) Dimmable`;
        specs.bulbCompatibility = 'Integrated Solid-State Triac & 0-10V Warm-Dim 2200K-3000K';
        specs.voltage = 'Universal 110V - 240V Architectural Driver';
        specs.installationRequirements = 'Ceiling junction box compatible; adjustable brass suspension rods included.';
      } else if (brand.categoryId === 'bedding') {
        specs.fabric = '100% Certified Long-Staple Egyptian Giza Cotton';
        specs.size = p % 2 === 0 ? 'Super King (270 x 290 cm)' : 'Grand Queen (240 x 260 cm)';
        specs.threadCount = `${600 + (p % 5) * 100} TC Single-Ply Sateen Weave`;
        specs.washCare = 'Gentle machine wash cold with botanical detergent; tumble dry low.';
        specs.includedPieces = ['1 Oversized Fitted Sheet', '1 Tailored Flat Sheet', '2 Oxford Hemmed Pillow Shams'];
      } else if (brand.categoryId === 'wall-art') {
        specs.artworkStyle = subcat;
        specs.frameMaterial = 'Custom Milled Solid Walnut Float Frame';
        specs.orientation = p % 2 === 0 ? 'Vertical Portrait (120 x 90 cm)' : 'Horizontal Landscape (150 x 100 cm)';
        specs.medium = 'Natural Ochre & Mineral Pigments with Hand-Applied 24K Leaf';
        specs.mountingRequirements = 'Heavy-duty recessed French cleat hardware included for flush museum mounting.';
      }

      catalogue.push({
        id: productId,
        name: productName,
        categoryId: brand.categoryId,
        subcategoryId: subcat.toLowerCase().replace(/\s+/g, '-'),
        subcategoryName: subcat,
        brandId: brand.id,
        brandName: brand.name,
        regularPrice,
        discountedPrice,
        discountPercent,
        rating,
        reviewCount,
        images: [img1, img2, img3],
        description: `The ${productName} by ${brand.name} represents the quintessential dialogue between sculptural aesthetics and timeless ergonomic comfort. Engineered in ${brand.origin} using ${primaryMaterial}, each piece undergoes rigorous multi-stage hand finishing to honor natural grain, luster, and architectural proportion. Designed to anchor elevated residences with serene visual poise.`,
        shortDescription: `Artisanal ${subcat.toLowerCase()} in ${primaryMaterial} with handcrafted finishing and enduring comfort.`,
        specifications: specs,
        availableSizes: ['Standard', 'Grand Executive', 'Custom Bespoke'],
        availableColors: colorsPool.slice(0, 4),
        inStock: p % 14 !== 0,
        stockCount: 15 + ((p * 3) % 40),
        isFeatured: p < 4,
        isBestSeller: p >= 4 && p < 10,
        isTrending: p >= 10 && p < 16,
        isNewArrival: p >= 16 && p < 22,
        reviews: SAMPLE_REVIEWS
      });
    }
  }

  return catalogue;
}

// Global cached instance of all 6,000 products
let _cachedCatalogue: Product[] | null = null;

export function getAllProducts(): Product[] {
  if (!_cachedCatalogue) {
    _cachedCatalogue = generateCatalogue();
  }
  return _cachedCatalogue;
}

export function getProductById(id: string): Product | undefined {
  const all = getAllProducts();
  return all.find(p => p.id.toLowerCase() === id.toLowerCase());
}

export function getProductsByBrand(brandId: string, limit = 50): Product[] {
  const all = getAllProducts();
  return all.filter(p => p.brandId.toLowerCase() === brandId.toLowerCase()).slice(0, limit);
}

export function getProductsByCategory(
  categoryId: CategoryId,
  limit = 50,
  offset = 0
): { products: Product[]; total: number } {
  const all = getAllProducts();
  const filtered = all.filter(p => p.categoryId === categoryId);
  return {
    products: filtered.slice(offset, offset + limit),
    total: filtered.length
  };
}

export function getFeaturedProducts(categoryId?: CategoryId, limit = 8): Product[] {
  const all = getAllProducts();
  return all
    .filter(p => (!categoryId || p.categoryId === categoryId) && p.isFeatured)
    .slice(0, limit);
}

export function getBestSellers(categoryId?: CategoryId, limit = 8): Product[] {
  const all = getAllProducts();
  return all
    .filter(p => (!categoryId || p.categoryId === categoryId) && p.isBestSeller)
    .slice(0, limit);
}

export function getTrendingProducts(categoryId?: CategoryId, limit = 8): Product[] {
  const all = getAllProducts();
  return all
    .filter(p => (!categoryId || p.categoryId === categoryId) && p.isTrending)
    .slice(0, limit);
}

export function getNewArrivals(categoryId?: CategoryId, limit = 8): Product[] {
  const all = getAllProducts();
  return all
    .filter(p => (!categoryId || p.categoryId === categoryId) && p.isNewArrival)
    .slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const all = getAllProducts();
  return all
    .filter(p => p.id !== product.id && (p.subcategoryId === product.subcategoryId || p.brandId === product.brandId || p.categoryId === product.categoryId))
    .slice(0, limit);
}

export function filterAndSortProducts(
  products: Product[],
  filters: Partial<FilterState>,
  page = 1,
  pageSize = 16
): {
  items: Product[];
  total: number;
  totalPages: number;
  currentPage: number;
} {
  let result = [...products];

  // Category filter
  if (filters.categoryId) {
    result = result.filter(p => p.categoryId === filters.categoryId);
  }

  // Subcategories
  if (filters.subcategories && filters.subcategories.length > 0) {
    result = result.filter(p => filters.subcategories!.includes(p.subcategoryName));
  }

  // Brands
  if (filters.brands && filters.brands.length > 0) {
    result = result.filter(p => filters.brands!.includes(p.brandName));
  }

  // Price range
  if (filters.priceRange) {
    const [min, max] = filters.priceRange;
    result = result.filter(p => p.discountedPrice >= min && p.discountedPrice <= max);
  }

  // Rating
  if (filters.minRating && filters.minRating > 0) {
    result = result.filter(p => p.rating >= filters.minRating!);
  }

  // In stock
  if (filters.inStockOnly) {
    result = result.filter(p => p.inStock);
  }

  // Search query
  if (filters.searchQuery && filters.searchQuery.trim() !== '') {
    const q = filters.searchQuery.toLowerCase().trim();
    result = result.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.brandName.toLowerCase().includes(q) ||
      p.subcategoryName.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q)
    );
  }

  // Sort
  if (filters.sortBy) {
    switch (filters.sortBy) {
      case 'price-low':
        result.sort((a, b) => a.discountedPrice - b.discountedPrice);
        break;
      case 'price-high':
        result.sort((a, b) => b.discountedPrice - a.discountedPrice);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
        break;
      case 'popularity':
      default:
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }
  }

  const total = result.length;
  const totalPages = Math.ceil(total / pageSize);
  const startIndex = (page - 1) * pageSize;
  const items = result.slice(startIndex, startIndex + pageSize);

  return {
    items,
    total,
    totalPages: Math.max(1, totalPages),
    currentPage: page
  };
}

export function searchProductsLive(query: string, limit = 8): Product[] {
  if (!query || query.trim().length < 2) return [];
  const q = query.toLowerCase().trim();
  const all = getAllProducts();
  return all
    .filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brandName.toLowerCase().includes(q) ||
      p.subcategoryName.toLowerCase().includes(q)
    )
    .slice(0, limit);
}
