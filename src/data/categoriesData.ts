import type { CategoryInfo, CategoryId } from '../types';

export const CATEGORIES_DATA: Record<CategoryId, CategoryInfo> = {
  'furniture': {
    id: 'furniture',
    name: 'Furniture',
    tagline: 'Timeless Architectural Furniture for Elevated Living',
    description: 'Explore our master-crafted furniture collection spanning Italian leather sectionals, solid American walnut dining sets, bespoke bed frames, and artisanal accent seating engineered for enduring elegance.',
    heroImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
    subcategories: [
      'Sofas and Sectionals',
      'Beds and Bed Frames',
      'Wardrobes',
      'Dining Tables',
      'Dining Chairs',
      'Coffee Tables',
      'TV Units',
      'Study Tables',
      'Office Furniture',
      'Bookshelves',
      'Storage Cabinets',
      'Recliners',
      'Accent Chairs',
      'Outdoor Furniture'
    ],
    featuredBrands: ['IKEA', 'Godrej Interio', 'Durian', 'Wakefit', 'Nilkamal', 'Pepperfry', 'Urban Ladder', 'Home Centre', 'WoodenStreet', 'Ashley Furniture'],
    productCount: 1000,
    highlightSpecs: ['FSC Certified Hardwoods', 'Full Grain Aniline Leather', 'Mortise & Tenon Joinery', '10-Year Craftsmanship Guarantee']
  },

  'kitchen-appliances': {
    id: 'kitchen-appliances',
    name: 'Kitchen Appliances',
    tagline: 'Culinary Precision Meets Modern Architectural Aesthetics',
    description: 'Discover high-performance luxury kitchen appliances crafted for gourmet culinary masters and modern luxury homes, featuring European induction systems, whisper-quiet dishwashers, and artisanal espresso machinery.',
    heroImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=2000&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80',
    subcategories: [
      'Refrigerators',
      'Microwave Ovens',
      'Air Fryers',
      'Mixer Grinders',
      'Juicers',
      'Coffee Machines',
      'Electric Kettles',
      'Toasters',
      'Induction Cooktops',
      'Dishwashers',
      'OTG Ovens',
      'Food Processors',
      'Chimneys',
      'Water Purifiers'
    ],
    featuredBrands: ['Bosch', 'LG', 'Samsung', 'Philips', 'Havells', 'Prestige', 'Bajaj', 'Crompton', 'Faber', 'Wonderchef'],
    productCount: 1000,
    highlightSpecs: ['Inverter BLDC Motors', 'Italian Cast Iron & Brass Burners', 'Precision Thermal Control', 'Ultra-Quiet Acoustic Dampening']
  },

  'home-decor': {
    id: 'home-decor',
    name: 'Home Decor',
    tagline: 'Artisanal Objects, Sculptural Accents & Refined Curiosities',
    description: 'Transform your sanctuaries with hand-blown crystal vases, brushed brass trays, handcrafted ceramic urns, organic indoor planters, and sculptural accents hand-finished by master craft studios.',
    heroImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=2000&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80',
    subcategories: [
      'Decorative Vases',
      'Showpieces',
      'Decorative Trays',
      'Artificial Plants',
      'Indoor Planters',
      'Clocks',
      'Mirrors',
      'Sculptures',
      'Photo Frames',
      'Decorative Accessories',
      'Table Decor',
      'Luxury Home Accessories'
    ],
    featuredBrands: ['Atelier Vane', 'Sona Studio', 'Marmo Luxury', 'Aura Botanica', 'Verona Living', 'Luxe Forme', 'Nordic Casa', 'Terra Cotta Co', 'Zephyr Object', 'Elysian Craft'],
    productCount: 1000,
    highlightSpecs: ['Hand-Blown Murano Glass', 'Solid Carrara Marble', 'Antiqued Brass Patina', 'Handcrafted Ceramic Stoneware']
  },

  'lighting': {
    id: 'lighting',
    name: 'Lighting',
    tagline: 'Luminous Architecture & Sculptural Statement Illuminations',
    description: 'Illuminate your residence with celestial chandeliers, minimalist architectural pendant lights, brushed brass floor fixtures, and ambient bedside lamps engineered with museum-grade CRI 98+ illumination.',
    heroImage: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=2000&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1200&q=80',
    subcategories: [
      'Chandeliers',
      'Pendant Lights',
      'Table Lamps',
      'Floor Lamps',
      'Wall Lights',
      'Ceiling Lights',
      'LED Lighting',
      'Decorative Lighting',
      'Outdoor Lighting',
      'Smart Lighting',
      'Modern Designer Lamps'
    ],
    featuredBrands: ['Flos Lumiere', 'Artemis Lighting', 'Luce Plan', 'Baccarat Maison', 'Aromas del Campo', 'Fontana Arte', 'Ochre Studios', 'Vibia Modern', 'Tom Dixon Studio', 'Foscarini Italia'],
    productCount: 1000,
    highlightSpecs: ['Hand-Cut Optical Crystals', 'Warm Dimming 2200K-3000K', 'Solid Milled Brass Bodies', 'Zero-Flicker Architectural Drivers']
  },

  'bedding': {
    id: 'bedding',
    name: 'Bedding',
    tagline: 'Sublime Sleep Architecture & Heirloom Organic Textiles',
    description: 'Surrender to supreme restorative slumber with 1000-thread-count Giza Egyptian cotton sheets, mulberry silk pillowcases, Hungarian goose down duvets, and textured linen throws of unmatched softness.',
    heroImage: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=2000&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1200&q=80',
    subcategories: [
      'Bedsheets',
      'Comforters',
      'Quilts',
      'Blankets',
      'Pillows',
      'Pillow Covers',
      'Mattress Protectors',
      'Duvet Covers',
      'Bed Covers',
      'Cushions',
      'Premium Bedding Sets',
      'Luxury Linen'
    ],
    featuredBrands: ['Frette Milano', 'Boll & Branch', 'Yves Delorme', 'Brooklinen Lux', 'Sferra 1891', 'Matouk Fine Linen', 'Peacock Alley', 'Linoto Pure', 'The White Company', 'Kassatex New York'],
    productCount: 1000,
    highlightSpecs: ['1000TC Giza Egyptian Cotton', 'OEKO-TEX Standard 100', 'Grade 6A Mulberry Silk', 'Hypoallergenic European Goose Down']
  },

  'wall-art': {
    id: 'wall-art',
    name: 'Wall Art',
    tagline: 'Curated Gallery Canvases & Contemporary Sculptural Installations',
    description: 'Elevate your vertical architecture with limited-edition textured abstract oils, museum-mounted minimalist giclée prints, hand-hammered patinated bronze wall reliefs, and gallery curation sets.',
    heroImage: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=2000&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=80',
    subcategories: [
      'Canvas Paintings',
      'Abstract Art',
      'Modern Wall Art',
      'Nature Paintings',
      'Landscape Art',
      'Framed Prints',
      'Metal Wall Art',
      'Decorative Wall Panels',
      'Wall Sculptures',
      'Traditional Artwork',
      'Minimalist Art',
      'Gallery Wall Collections'
    ],
    featuredBrands: ['Galerie Moderne', 'Atelier Monochrome', 'Solstice Art House', 'Lumina Canvas', 'Metropolis Prints', 'Aura Fine Art', 'Verve Sculptural', 'Artisan Guild', 'Palazzo Gallery', 'Abstracta Collective'],
    productCount: 1000,
    highlightSpecs: ['Museum Grade 400gsm Cotton Canvas', 'Archival Pigment Inks (100+ yr)', 'Custom Solid Walnut Float Frames', 'Hand-Applied Gold & Bronze Leafing']
  }
};

export const CATEGORIES_LIST = Object.values(CATEGORIES_DATA);
