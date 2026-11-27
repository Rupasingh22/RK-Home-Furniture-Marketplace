import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  Star,
  ShieldCheck,
  Truck,
  Sparkles,
  Check,
  Package,
  MapPin
} from 'lucide-react';
import { getProductById, getRelatedProducts, getAllProducts } from '../data/productsData';
import { CATEGORIES_DATA } from '../data/categoriesData';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ProductCard } from '../components/common/ProductCard';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import type { Product } from '../types';

export const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const { addToCart, openCheckout } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const allProducts = useMemo(() => getAllProducts(), []);
  const product = useMemo(() => {
    return (productId ? getProductById(productId) : undefined) || allProducts[0];
  }, [productId, allProducts]);

  const category = CATEGORIES_DATA[product.categoryId];
  const relatedProducts = useMemo(() => getRelatedProducts(product, 4), [product]);

  // Gallery State
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.availableColors?.[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(product.availableSizes?.[0] || 'Standard');
  const [quantity, setQuantity] = useState(1);

  // Delivery Estimator State
  const [pincode, setPincode] = useState('');
  const [deliveryEstimate, setDeliveryEstimate] = useState<string | null>(null);

  // Active Specifications Tab
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews' | 'delivery'>('specs');

  // Recently Viewed State
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedImage(product.images[0]);
    if (product.availableColors?.[0]) setSelectedColor(product.availableColors[0].name);
    if (product.availableSizes?.[0]) setSelectedSize(product.availableSizes[0]);
    setQuantity(1);

    // Track Recently Viewed in localStorage
    try {
      const saved = localStorage.getItem('rk_recently_viewed_v1');
      let list: Product[] = saved ? JSON.parse(saved) : [];
      list = list.filter((p) => p.id !== product.id);
      list.unshift(product);
      list = list.slice(0, 5);
      localStorage.setItem('rk_recently_viewed_v1', JSON.stringify(list));
      setRecentlyViewed(list.filter((p) => p.id !== product.id).slice(0, 4));
    } catch {}
  }, [product]);

  const handleEstimateDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.trim().length >= 4) {
      const date = new Date();
      date.setDate(date.getDate() + 4);
      setDeliveryEstimate(`White-glove arrival by ${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} to ${pincode}`);
    } else {
      showToast('Please enter a valid postal code', 'info');
    }
  };

  const inWishlist = isInWishlist(product.id);

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    openCheckout();
  };

  return (
    <div className="w-full bg-[#FAF8F5]">
      {/* Breadcrumbs */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-6">
        <Breadcrumbs
          items={[
            { label: category.name, path: `/category/${category.id}` },
            { label: product.subcategoryName, path: `/category/${category.id}` },
            { label: product.name }
          ]}
        />
      </div>

      {/* Main Product Showcase Section */}
      <section className="py-8 sm:py-12 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Left Column: Multi-Image Gallery (7 cols) */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails row/column */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto max-h-[580px] scrollbar-none flex-shrink-0">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                    selectedImage === img
                      ? 'border-[#C8A97E] shadow-md scale-95'
                      : 'border-[#EFE8DD] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Large Main Showcase Image */}
            <div className="flex-1 rounded-3xl overflow-hidden bg-white border border-[#EFE8DD] shadow-lg relative aspect-square sm:aspect-[4/3] lg:aspect-[4/3.8]">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              {/* Badges Overlay */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.discountPercent > 0 && (
                  <span className="px-3 py-1.5 bg-[#38281E] text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-md">
                    Save {product.discountPercent}%
                  </span>
                )}
                {product.isFeatured && (
                  <span className="px-3 py-1.5 bg-[#C8A97E] text-[#1A130E] text-xs font-bold uppercase tracking-wider rounded-lg shadow-md">
                    Signature Edition
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Product Details & Purchase Actions (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              {/* Brand, Subcategory, ID */}
              <div className="flex items-center justify-between text-xs tracking-widest uppercase text-[#8C7E72] pb-2 border-b border-[#F4EFE6]">
                <Link
                  to={`/brand/${product.brandId}`}
                  className="text-[#C8A97E] font-semibold hover:underline"
                >
                  {product.brandName}
                </Link>
                <span>ID: {product.id}</span>
              </div>

              {/* Title */}
              <h1 className="font-serif text-2xl sm:text-4xl font-medium text-[#2B1D15] mt-3 leading-tight">
                {product.name}
              </h1>

              {/* Rating & Reviews summary */}
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center text-[#C8A97E]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-[#2B1D15]">{product.rating}</span>
                <span className="text-xs text-[#8C7E72]">({product.reviewCount} verified collector ratings)</span>
              </div>

              {/* Pricing Display */}
              <div className="mt-5 p-4 rounded-2xl bg-white border border-[#EFE8DD] flex items-baseline justify-between shadow-sm">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-3xl font-bold text-[#2B1D15]">
                      ${product.discountedPrice.toLocaleString()}
                    </span>
                    {product.discountPercent > 0 && (
                      <span className="text-base text-[#8C7E72] line-through">
                        ${product.regularPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#8C7E72] mt-0.5">
                    Taxes calculated at checkout &bull; White-glove assembly included
                  </p>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-semibold rounded-full border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>In Stock ({product.stockCount} Available)</span>
                  </span>
                </div>
              </div>

              {/* Short Editorial Description */}
              <p className="text-xs sm:text-sm text-[#706357] mt-4 leading-relaxed font-light">
                {product.description}
              </p>

              {/* Color / Finish Swatches */}
              {product.availableColors && product.availableColors.length > 0 && (
                <div className="mt-6">
                  <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-[#706357] mb-2">
                    <span>Select Finish / Hue:</span>
                    <span className="text-[#2B1D15] font-serif font-bold">{selectedColor}</span>
                  </div>
                  <div className="flex gap-2.5">
                    {product.availableColors.map((color, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedColor(color.name)}
                        className={`w-9 h-9 rounded-full border-2 transition-all flex items-center justify-center ${
                          selectedColor === color.name
                            ? 'border-[#38281E] scale-110 shadow-md'
                            : 'border-transparent opacity-80 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      >
                        {selectedColor === color.name && (
                          <Check className="w-4 h-4 text-white mix-blend-difference" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selector */}
              {product.availableSizes && product.availableSizes.length > 0 && (
                <div className="mt-5">
                  <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-[#706357] mb-2">
                    <span>Available Sizing:</span>
                    <span className="text-[#2B1D15] font-serif font-bold">{selectedSize}</span>
                  </div>
                  <div className="flex gap-2">
                    {product.availableSizes.map((size, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all border ${
                          selectedSize === size
                            ? 'bg-[#38281E] text-white border-[#38281E] shadow-sm'
                            : 'bg-white text-[#706357] border-[#EFE8DD] hover:border-[#C8A97E]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="mt-6 flex items-center gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#706357]">
                  Quantity:
                </span>
                <div className="flex items-center border border-[#EFE8DD] rounded-xl bg-white shadow-sm">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3.5 py-2 text-sm text-[#706357] hover:text-[#C8A97E]"
                  >
                    -
                  </button>
                  <span className="px-3 text-xs font-bold text-[#2B1D15]">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))}
                    className="px-3.5 py-2 text-sm text-[#706357] hover:text-[#C8A97E]"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons: Add to Bag, Buy Now, Wishlist */}
            <div className="space-y-3 pt-6 border-t border-[#F4EFE6]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => addToCart(product, quantity, selectedColor, selectedSize)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#38281E] hover:bg-[#C8A97E] active:scale-[0.99] text-white text-xs font-bold tracking-widest uppercase rounded-xl transition-all shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Shopping Bag</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#C8A97E] hover:bg-[#B38F5A] active:scale-[0.99] text-[#1A130E] text-xs font-bold tracking-widest uppercase rounded-xl transition-all shadow-md"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Bespoke Buy Now</span>
                </button>
              </div>

              {/* Wishlist button */}
              <button
                onClick={() => toggleWishlist(product)}
                className={`w-full flex items-center justify-center gap-2 py-3 border rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors ${
                  inWishlist
                    ? 'border-[#C8A97E] bg-[#FAF6EE] text-[#C8A97E]'
                    : 'border-[#EFE8DD] bg-white text-[#38281E] hover:bg-[#FAF8F5]'
                }`}
              >
                <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
                <span>{inWishlist ? 'Saved in Wishlist' : 'Add to Wishlist Portfolio'}</span>
              </button>

              {/* White-glove delivery estimator */}
              <form onSubmit={handleEstimateDelivery} className="pt-3">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <MapPin className="w-4 h-4 text-[#C8A97E] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="Enter Delivery Postal Code..."
                      className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#EFE8DD] rounded-xl focus:outline-none focus:border-[#C8A97E]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#FAF8F5] border border-[#EFE8DD] hover:bg-[#EFE8DD] text-xs font-semibold uppercase tracking-wider text-[#38281E] rounded-xl transition-colors"
                  >
                    Check
                  </button>
                </div>
                {deliveryEstimate && (
                  <p className="text-xs text-emerald-800 font-medium mt-2 flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5" />
                    <span>{deliveryEstimate}</span>
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SPECIFICATIONS & VERIFIED REVIEWS TABS
          ======================================================== */}
      <section className="py-12 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="bg-white rounded-3xl border border-[#EFE8DD] p-6 sm:p-10 shadow-sm">
          {/* Tabs Nav */}
          <div className="flex gap-8 border-b border-[#F4EFE6] pb-4 mb-8 text-sm uppercase tracking-widest font-semibold">
            <button
              onClick={() => setActiveTab('specs')}
              className={`pb-2 transition-colors relative ${
                activeTab === 'specs' ? 'text-[#C8A97E]' : 'text-[#8C7E72] hover:text-[#2B1D15]'
              }`}
            >
              Architectural Specifications
              {activeTab === 'specs' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8A97E]" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-2 transition-colors relative ${
                activeTab === 'reviews' ? 'text-[#C8A97E]' : 'text-[#8C7E72] hover:text-[#2B1D15]'
              }`}
            >
              Verified Collector Reviews ({product.reviewCount})
              {activeTab === 'reviews' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8A97E]" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('delivery')}
              className={`pb-2 transition-colors relative ${
                activeTab === 'delivery' ? 'text-[#C8A97E]' : 'text-[#8C7E72] hover:text-[#2B1D15]'
              }`}
            >
              White-Glove Shipping &amp; Care
              {activeTab === 'delivery' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8A97E]" />
              )}
            </button>
          </div>

          {/* Tab 1: Detailed Specifications */}
          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm">
              <div className="space-y-4">
                <h4 className="font-serif text-lg font-semibold text-[#2B1D15] mb-2">
                  Material &amp; Structural Dimensions
                </h4>
                <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                  <span className="text-[#8C7E72]">Primary Material</span>
                  <span className="font-medium text-[#2B1D15]">{product.specifications.material}</span>
                </div>
                <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                  <span className="text-[#8C7E72]">Dimensions</span>
                  <span className="font-medium text-[#2B1D15]">{product.specifications.dimensions}</span>
                </div>
                <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                  <span className="text-[#8C7E72]">Artisanal Finish</span>
                  <span className="font-medium text-[#2B1D15]">{product.specifications.finish}</span>
                </div>
                <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                  <span className="text-[#8C7E72]">Product Weight</span>
                  <span className="font-medium text-[#2B1D15]">{product.specifications.weight}</span>
                </div>
              </div>

              {/* Category-Specific Specifications */}
              <div className="space-y-4">
                <h4 className="font-serif text-lg font-semibold text-[#2B1D15] mb-2">
                  Category Certified Engineering ({category.name})
                </h4>

                {product.categoryId === 'furniture' && (
                  <>
                    <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                      <span className="text-[#8C7E72]">Upholstery Grade</span>
                      <span className="font-medium text-[#2B1D15]">{product.specifications.upholstery}</span>
                    </div>
                    <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                      <span className="text-[#8C7E72]">Seating Capacity</span>
                      <span className="font-medium text-[#2B1D15]">{product.specifications.seatingCapacity}</span>
                    </div>
                    <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                      <span className="text-[#8C7E72]">Assembly</span>
                      <span className="font-medium text-[#2B1D15]">{product.specifications.assemblyDetails}</span>
                    </div>
                  </>
                )}

                {product.categoryId === 'kitchen-appliances' && (
                  <>
                    <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                      <span className="text-[#8C7E72]">Volume / Capacity</span>
                      <span className="font-medium text-[#2B1D15]">{product.specifications.capacity}</span>
                    </div>
                    <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                      <span className="text-[#8C7E72]">Motor Power Rating</span>
                      <span className="font-medium text-[#2B1D15]">{product.specifications.power}</span>
                    </div>
                    <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                      <span className="text-[#8C7E72]">Energy Efficiency</span>
                      <span className="font-medium text-[#2B1D15]">{product.specifications.energyRating}</span>
                    </div>
                  </>
                )}

                {product.categoryId === 'lighting' && (
                  <>
                    <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                      <span className="text-[#8C7E72]">Light Source Array</span>
                      <span className="font-medium text-[#2B1D15]">{product.specifications.lightType}</span>
                    </div>
                    <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                      <span className="text-[#8C7E72]">Wattage &amp; CRI</span>
                      <span className="font-medium text-[#2B1D15]">{product.specifications.wattage}</span>
                    </div>
                    <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                      <span className="text-[#8C7E72]">Bulb &amp; Dimming</span>
                      <span className="font-medium text-[#2B1D15]">{product.specifications.bulbCompatibility}</span>
                    </div>
                  </>
                )}

                {product.categoryId === 'bedding' && (
                  <>
                    <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                      <span className="text-[#8C7E72]">Fabric &amp; Weave</span>
                      <span className="font-medium text-[#2B1D15]">{product.specifications.fabric}</span>
                    </div>
                    <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                      <span className="text-[#8C7E72]">Thread Count</span>
                      <span className="font-medium text-[#2B1D15]">{product.specifications.threadCount}</span>
                    </div>
                    <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                      <span className="text-[#8C7E72]">Wash Care</span>
                      <span className="font-medium text-[#2B1D15]">{product.specifications.washCare}</span>
                    </div>
                  </>
                )}

                {product.categoryId === 'wall-art' && (
                  <>
                    <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                      <span className="text-[#8C7E72]">Art Medium</span>
                      <span className="font-medium text-[#2B1D15]">{product.specifications.medium}</span>
                    </div>
                    <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                      <span className="text-[#8C7E72]">Gallery Frame</span>
                      <span className="font-medium text-[#2B1D15]">{product.specifications.frameMaterial}</span>
                    </div>
                    <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                      <span className="text-[#8C7E72]">Mounting Hardware</span>
                      <span className="font-medium text-[#2B1D15]">{product.specifications.mountingRequirements}</span>
                    </div>
                  </>
                )}

                <div className="grid grid-cols-2 py-2 border-b border-[#F4EFE6]">
                  <span className="text-[#8C7E72]">Warranty Period</span>
                  <span className="font-medium text-[#2B1D15]">{product.specifications.warranty}</span>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Reviews */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#F4EFE6]">
                <div>
                  <h4 className="font-serif text-xl font-medium text-[#2B1D15]">
                    Collector Impressions &amp; Feedback
                  </h4>
                  <p className="text-xs text-[#8C7E72]">
                    Rated {product.rating} / 5.0 across {product.reviewCount} verified residential acquisitions
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-serif font-bold text-[#C8A97E]">{product.rating}</span>
                </div>
              </div>

              <div className="space-y-4">
                {product.reviews?.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EFE8DD]">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h5 className="font-serif font-semibold text-sm text-[#2B1D15]">{rev.title}</h5>
                        <p className="text-[11px] text-[#8C7E72]">{rev.author} &bull; {rev.date}</p>
                      </div>
                      <div className="flex text-[#C8A97E]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-[#706357] leading-relaxed italic">
                      "{rev.comment}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: White-Glove Delivery */}
          {activeTab === 'delivery' && (
            <div className="space-y-4 text-xs sm:text-sm text-[#706357] leading-relaxed">
              <h4 className="font-serif text-lg font-semibold text-[#2B1D15]">
                Complimentary White-Glove Installation Protocol
              </h4>
              <p>
                Every piece valued above $500 includes our signature White-Glove residential service. Two uniformed master technicians schedule a 2-hour arrival window, carry the piece to your room of choice, assemble all architectural joinery, test stability, and recycle all packaging materials.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#EFE8DD]">
                  <Truck className="w-5 h-5 text-[#C8A97E] mb-2" />
                  <h5 className="font-semibold text-[#2B1D15]">Insured Transit</h5>
                  <p className="text-[11px] text-[#8C7E72] mt-1">Direct temperature-controlled vehicle dispatch.</p>
                </div>
                <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#EFE8DD]">
                  <Package className="w-5 h-5 text-[#C8A97E] mb-2" />
                  <h5 className="font-semibold text-[#2B1D15]">Zero-Waste Unboxing</h5>
                  <p className="text-[11px] text-[#8C7E72] mt-1">100% packaging removal and green recycling.</p>
                </div>
                <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#EFE8DD]">
                  <ShieldCheck className="w-5 h-5 text-[#C8A97E] mb-2" />
                  <h5 className="font-semibold text-[#2B1D15]">10-Year Warranty</h5>
                  <p className="text-[11px] text-[#8C7E72] mt-1">Craftsmanship inspection certificate signed upon delivery.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Products Carousel */}
      <section className="py-16 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C8A97E] font-semibold">
              Harmonious Complements
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#2B1D15] mt-1">
              Related Pieces in {product.subcategoryName}
            </h3>
          </div>
          <Link
            to={`/category/${product.categoryId}`}
            className="text-xs font-semibold uppercase tracking-wider text-[#38281E] hover:text-[#C8A97E]"
          >
            Explore All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Recently Viewed Products */}
      {recentlyViewed.length > 0 && (
        <section className="py-12 bg-[#FAF6EE] border-t border-[#EFE8DD]">
          <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
            <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#2B1D15] mb-6">
              Recently Viewed by You
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentlyViewed.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
