export type CategoryId = 
  | 'furniture'
  | 'kitchen-appliances'
  | 'home-decor'
  | 'lighting'
  | 'bedding'
  | 'wall-art';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  tagline: string;
  description: string;
  heroImage: string;
  secondaryImage: string;
  subcategories: string[];
  featuredBrands: string[];
  productCount: number;
  highlightSpecs: string[];
}

export interface BrandInfo {
  id: string;
  name: string;
  categoryId: CategoryId;
  tagline: string;
  description: string;
  origin: string;
  founded: number;
  logoText: string;
  bannerImage: string;
  rating: number;
  productCount: number;
  isFeatured?: boolean;
}

export interface ProductSpecifications {
  // Common
  dimensions?: string;
  weight?: string;
  color?: string;
  material?: string;
  finish?: string;
  warranty?: string;
  careInstructions?: string;

  // Furniture specific
  upholstery?: string;
  seatingCapacity?: string;
  assemblyDetails?: string;

  // Kitchen Appliances specific
  capacity?: string;
  power?: string;
  energyRating?: string;
  keyFeatures?: string[];

  // Lighting specific
  lightType?: string;
  wattage?: string;
  bulbCompatibility?: string;
  voltage?: string;
  installationRequirements?: string;

  // Bedding specific
  fabric?: string;
  size?: string;
  threadCount?: string;
  washCare?: string;
  includedPieces?: string[];

  // Wall Art specific
  artworkStyle?: string;
  frameMaterial?: string;
  orientation?: string;
  medium?: string;
  mountingRequirements?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  name: string;
  categoryId: CategoryId;
  subcategoryId: string;
  subcategoryName: string;
  brandId: string;
  brandName: string;
  regularPrice: number;
  discountedPrice: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  shortDescription: string;
  specifications: ProductSpecifications;
  availableSizes?: string[];
  availableColors?: { name: string; hex: string }[];
  inStock: boolean;
  stockCount: number;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
  isNewArrival?: boolean;
  reviews?: ProductReview[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export interface FilterState {
  categoryId?: CategoryId;
  subcategories: string[];
  brands: string[];
  priceRange: [number, number];
  materials: string[];
  colors: string[];
  sizes: string[];
  minRating: number;
  inStockOnly: boolean;
  searchQuery: string;
  sortBy: 'popularity' | 'price-low' | 'price-high' | 'rating' | 'newest';
}

export interface OrderDetails {
  orderId: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  shippingAddress: {
    fullName: string;
    email: string;
    phone: string;
    addressLine1: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: string;
  orderDate: string;
  estimatedDelivery: string;
}
