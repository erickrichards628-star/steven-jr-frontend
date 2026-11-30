'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Star, Heart, ShoppingBag, Minus, Plus, Share2, Truck, Shield, RotateCcw, MessageCircle, ChevronRight, Check } from 'lucide-react';
import { products, reviews, storeInfo } from '@/lib/data';
import { apiGet } from '@/lib/api';
import { useStore } from '@/components/providers';
import { ProductCard } from '@/components/product/product-card';
import { SectionHeading } from '@/components/section-heading';
import type { Product, Review } from '@/lib/types';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const [apiProduct, setApiProduct] = useState<Product | null>(null);
  const [apiReviews, setApiReviews] = useState<Review[]>([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [zoom, setZoom] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [recentlyViewed, setRecentlyViewed] = useState<typeof products>([]);
  const product = apiProduct ?? products.find((p) => p.slug === slug);

  useEffect(() => {
    void Promise.all([apiGet<Product>(`/products/${slug}`), apiGet<Review[]>(`/products/${slug}/reviews`)]).then(([remoteProduct, remoteReviews]) => {
      setApiProduct(remoteProduct);
      setApiReviews(remoteReviews.map((review: any) => ({ ...review, date: review.date ?? review.createdAt, avatar: review.avatar ?? '' })));
    }).catch(() => undefined);
  }, [slug]);

  useEffect(() => {
    const viewed = JSON.parse(localStorage.getItem('sjnr_recently_viewed') || '[]');
    if (product) {
      const updated = [product.id, ...viewed.filter((id: string) => id !== product.id)].slice(0, 6);
      localStorage.setItem('sjnr_recently_viewed', JSON.stringify(updated));
      const rvIds = updated.filter((id: string) => id !== product.id).slice(0, 4);
      setRecentlyViewed(rvIds.map((id: string) => products.find((p) => p.id === id)).filter(Boolean) as typeof products);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl mb-4">Product Not Found</h1>
          <Link href="/shop" className="text-[#C89B3C] hover:underline">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const productReviews = apiReviews.length ? apiReviews : reviews.filter((r) => r.productId === product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const frequentlyBought = products.filter((p) => p.category !== product.category).slice(0, 3);
  const inWishlist = isInWishlist(product.id);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-[#C89B3C]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/shop" className="hover:text-[#C89B3C]">Shop</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href={`/shop?category=${product.category}`} className="hover:text-[#C89B3C] capitalize">{product.category.replace(/-/g, ' ')}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#111111] truncate">{product.name}</span>
        </div>
      </div>

      {/* Product main */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <div
              className="aspect-square rounded-2xl overflow-hidden bg-gray-100 relative cursor-zoom-in"
              onMouseEnter={() => setZoom(true)}
              onMouseLeave={() => setZoom(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-200"
                style={zoom ? { transform: `scale(2)`, transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` } : {}}
              />
              {product.isOnSale && <span className="absolute top-4 left-4 bg-[#C89B3C] text-white text-xs px-3 py-1.5 rounded uppercase tracking-wider">-{product.discount}%</span>}
            </div>
            <div className="flex gap-3 mt-4">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${selectedImage === i ? 'border-[#C89B3C]' : 'border-gray-200'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
              <div className="w-20 h-20 rounded-lg border-2 border-dashed border-gray-200 flex items-center justify-center text-xs text-gray-400">
                360°
              </div>
              <div className="w-20 h-20 rounded-lg border-2 border-dashed border-gray-200 flex items-center justify-center text-xs text-gray-400">
                Video
              </div>
            </div>
          </div>

          {/* Info */}
          <div>
            <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">{product.brand}</p>
            <h1 className="font-serif text-3xl md:text-4xl font-bold mb-3">{product.name}</h1>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`w-4 h-4 ${s <= Math.round(product.rating) ? 'fill-[#C89B3C] text-[#C89B3C]' : 'text-gray-300'}`} />
                ))}
              </div>
              <span className="text-sm text-gray-600">{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-[#C89B3C]">KSh {product.price.toLocaleString()}</span>
              {product.originalPrice && <span className="text-xl text-gray-400 line-through">KSh {product.originalPrice.toLocaleString()}</span>}
              {product.discount && <span className="bg-red-100 text-red-600 text-sm px-2 py-1 rounded">Save {product.discount}%</span>}
            </div>

            <p className="text-gray-600 mb-6">{product.description}</p>

            {/* Colors */}
            <div className="mb-6">
              <p className="text-sm font-medium mb-2">Color: <span className="text-gray-500">{product.color}</span></p>
              <div className="flex gap-2">
                {product.colors.map((c) => (
                  <button key={c} className="w-8 h-8 rounded-full border-2 border-gray-200 hover:border-[#C89B3C] transition-colors" style={{ background: c.toLowerCase() }} title={c} />
                ))}
              </div>
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              {product.inStock ? (
                <><Check className="w-5 h-5 text-green-600" /><span className="text-green-600 font-medium">In Stock — {product.stockCount} available</span></>
              ) : (
                <span className="text-red-500 font-medium">Out of Stock</span>
              )}
            </div>

            {/* Quantity & Actions */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-gray-200 rounded-lg">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 hover:bg-gray-50"><Minus className="w-4 h-4" /></button>
                <span className="w-12 text-center font-medium">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="p-3 hover:bg-gray-50"><Plus className="w-4 h-4" /></button>
              </div>
              <button
                onClick={() => addToCart({ productId: product.id, name: product.name, price: product.price, image: product.images[0], quantity: qty })}
                className="flex-1 btn-luxury"
              >
                <span className="flex items-center justify-center gap-2"><ShoppingBag className="w-4 h-4" /> Add to Cart</span>
              </button>
              <button
                onClick={() => toggleWishlist({ productId: product.id, name: product.name, price: product.price, image: product.images[0] })}
                className="w-12 h-12 border border-gray-200 rounded-lg flex items-center justify-center hover:border-[#C89B3C] transition-colors"
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-[#C89B3C] text-[#C89B3C]' : ''}`} />
              </button>
              <button className="w-12 h-12 border border-gray-200 rounded-lg flex items-center justify-center hover:border-[#C89B3C] transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Buy Now & WhatsApp */}
            <div className="flex gap-3 mb-6">
              <Link href="/checkout" className="flex-1 bg-[#111111] text-white py-4 rounded-lg text-center font-medium uppercase tracking-wider text-xs hover:bg-[#C89B3C] transition-colors">
                Buy Now
              </Link>
              {storeInfo.whatsapp && <a href={`https://wa.me/${storeInfo.whatsapp}?text=I'm interested in ${product.name}`} target="_blank" rel="noopener" className="flex-1 bg-[#25D366] text-white py-4 rounded-lg text-center font-medium uppercase tracking-wider text-xs hover:bg-[#1da851] transition-colors flex items-center justify-center gap-2">
                <MessageCircle className="w-4 h-4" /> WhatsApp Order
              </a>}
            </div>

            <button className="w-full border border-gray-200 rounded-lg py-4 text-sm font-medium uppercase tracking-wider hover:bg-gray-50 transition-colors mb-6">
              Request a Quote
            </button>

            {/* Trust */}
            <div className="grid grid-cols-3 gap-4 py-6 border-t border-b">
              {[
                { icon: Truck, label: 'Free Delivery', sub: 'Over KSh 1,000' },
                { icon: RotateCcw, label: '30-Day Returns', sub: 'Hassle-free' },
                { icon: Shield, label: '5-Year Warranty', sub: 'Full coverage' },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <item.icon className="w-6 h-6 mx-auto text-[#C89B3C] mb-2" />
                  <p className="text-xs font-medium">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.sub}</p>
                </div>
              ))}
            </div>

            {/* Delivery info */}
            <div className="mt-6 text-sm text-gray-600">
              <p className="flex items-center gap-2 mb-1"><Truck className="w-4 h-4 text-[#C89B3C]" /> Estimated delivery: <strong>{product.deliveryTime}</strong></p>
              <p className="flex items-center gap-2"><Shield className="w-4 h-4 text-[#C89B3C]" /> Warranty: <strong>{product.warranty}</strong></p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex gap-8 border-b mb-8 overflow-x-auto">
            {['description', 'specifications', 'features', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-medium uppercase tracking-wider whitespace-nowrap transition-colors border-b-2 ${
                  activeTab === tab ? 'border-[#C89B3C] text-[#C89B3C]' : 'border-transparent text-gray-500 hover:text-[#111111]'
                }`}
              >
                {tab === 'reviews' ? `Reviews (${productReviews.length})` : tab}
              </button>
            ))}
          </div>

          <div className="max-w-4xl">
            {activeTab === 'description' && (
              <div className="prose prose-lg">
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
                <p className="text-gray-600 leading-relaxed mt-4">
                  The {product.name} is a testament to Steve JNR Furnitures' commitment to excellence. Each piece is meticulously crafted by our master artisans, ensuring that every detail meets our exacting standards. The {product.material.toLowerCase()} construction provides both durability and aesthetic appeal, making it a perfect addition to any luxury interior.
                </p>
              </div>
            )}
            {activeTab === 'specifications' && (
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { label: 'Width', value: product.dimensions.width },
                  { label: 'Height', value: product.dimensions.height },
                  { label: 'Depth', value: product.dimensions.depth },
                  { label: 'Weight', value: product.weight },
                  { label: 'Material', value: product.material },
                  { label: 'Brand', value: product.brand },
                  { label: 'Color', value: product.color },
                  { label: 'Warranty', value: product.warranty },
                ].map((spec, i) => (
                  <div key={i} className="flex justify-between py-3 border-b">
                    <span className="text-gray-500">{spec.label}</span>
                    <span className="font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'features' && (
              <ul className="space-y-3">
                {product.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#C89B3C]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            )}
            {activeTab === 'reviews' && (
              <div>
                {/* Summary */}
                <div className="grid md:grid-cols-3 gap-8 mb-8 p-6 bg-gray-50 rounded-xl">
                  <div className="text-center">
                    <p className="font-serif text-5xl font-bold text-[#C89B3C]">{product.rating}</p>
                    <div className="flex justify-center my-2">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`w-5 h-5 ${s <= Math.round(product.rating) ? 'fill-[#C89B3C] text-[#C89B3C]' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <p className="text-sm text-gray-500">{productReviews.length} reviews</p>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    {[5, 4, 3, 2, 1].map((star) => {
                      const count = productReviews.filter((r) => r.rating === star).length;
                      const pct = productReviews.length ? (count / productReviews.length) * 100 : 0;
                      return (
                        <div key={star} className="flex items-center gap-2 text-sm">
                          <span className="w-12">{star} stars</span>
                          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-[#C89B3C]" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="w-8 text-right text-gray-500">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Reviews list */}
                <div className="space-y-6">
                  {productReviews.map((review) => (
                    <div key={review.id} className="border-b pb-6">
                      <div className="flex items-start gap-4">
                        <img src={review.avatar} alt={review.author} className="w-12 h-12 rounded-full" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold">{review.author}</h4>
                            {review.verified && <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded">Verified</span>}
                          </div>
                          <div className="flex mb-2">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star key={s} className={`w-4 h-4 ${s <= review.rating ? 'fill-[#C89B3C] text-[#C89B3C]' : 'text-gray-300'}`} />
                            ))}
                          </div>
                          <p className="font-medium mb-1">{review.title}</p>
                          <p className="text-gray-600 text-sm">{review.comment}</p>
                          <p className="text-xs text-gray-400 mt-2">{new Date(review.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Frequently bought together */}
        <div className="mt-16">
          <SectionHeading label="Bundle & Save" title="Frequently Bought Together" center={false} />
          <div className="flex flex-wrap items-center gap-4">
            <div className="w-32">
              <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-xs mt-2 truncate">{product.name}</p>
                <p className="text-sm text-[#C89B3C] font-semibold">KSh {product.price}</p>
            </div>
            {frequentlyBought.map((p) => (
              <div key={p.id} className="flex items-center gap-4">
                <span className="text-2xl text-gray-300">+</span>
                <div className="w-32">
                  <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <p className="text-xs mt-2 truncate">{p.name}</p>
                  <p className="text-sm text-[#C89B3C] font-semibold">KSh {p.price}</p>
                </div>
              </div>
            ))}
            <div className="ml-auto text-right">
              <p className="text-sm text-gray-500">Total Price:</p>
              <p className="text-2xl font-bold text-[#C89B3C]">KSh {(product.price + frequentlyBought.reduce((s, p) => s + p.price, 0)).toLocaleString()}</p>
              <button className="btn-luxury mt-2"><span>Add All to Cart</span></button>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16">
            <SectionHeading label="You May Also Like" title="Related Products" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* Recently viewed */}
        {recentlyViewed.length > 0 && (
          <div className="mt-16">
            <SectionHeading label="Pick Up Where You Left Off" title="Recently Viewed" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {recentlyViewed.map((p: any) => p && <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
