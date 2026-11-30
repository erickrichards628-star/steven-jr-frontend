'use client';

import { X, Star, ShoppingBag, Heart, Minus, Plus } from 'lucide-react';
import { Product } from '@/lib/types';
import { useStore } from '@/components/providers';
import { useState } from 'react';
import Link from 'next/link';

interface QuickViewProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickView({ product, onClose }: QuickViewProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [qty, setQty] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) return null;
  const inWishlist = isInWishlist(product.id);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in">
        <button onClick={onClose} className="absolute top-4 right-4 z-10 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center hover:bg-gray-100">
          <X className="w-5 h-5" />
        </button>
        <div className="grid md:grid-cols-2 gap-6 p-6">
          {/* Images */}
          <div>
            <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 mb-3">
              <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === i ? 'border-[#C89B3C]' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">{product.brand}</p>
            <h2 className="font-serif text-2xl font-bold mb-2">{product.name}</h2>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`w-4 h-4 ${s <= Math.round(product.rating) ? 'fill-[#C89B3C] text-[#C89B3C]' : 'text-gray-300'}`} />
                ))}
              </div>
              <span className="text-sm text-gray-600">{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl font-bold text-[#C89B3C]">KSh {product.price.toLocaleString()}</span>
                  {product.originalPrice && <span className="text-lg text-gray-400 line-through">KSh {product.originalPrice.toLocaleString()}</span>}
              {product.discount && <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded">-{product.discount}%</span>}
            </div>

            <p className="text-sm text-gray-600 mb-4 line-clamp-3">{product.description}</p>

            <div className="space-y-2 mb-4 text-sm">
              <div className="flex gap-2"><span className="text-gray-500">Material:</span><span className="font-medium">{product.material}</span></div>
              <div className="flex gap-2"><span className="text-gray-500">Dimensions:</span><span className="font-medium">{product.dimensions.width} × {product.dimensions.height} × {product.dimensions.depth}</span></div>
              <div className="flex gap-2"><span className="text-gray-500">Availability:</span><span className={`font-medium ${product.inStock ? 'text-green-600' : 'text-red-500'}`}>{product.inStock ? 'In Stock' : 'Out of Stock'}</span></div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-4">
              <span className="text-sm font-medium">Quantity:</span>
              <div className="flex items-center border border-gray-200 rounded-lg">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-2 hover:bg-gray-50"><Minus className="w-4 h-4" /></button>
                <span className="w-10 text-center">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="p-2 hover:bg-gray-50"><Plus className="w-4 h-4" /></button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  addToCart({ productId: product.id, name: product.name, price: product.price, image: product.images[0], quantity: qty });
                  onClose();
                }}
                className="flex-1 btn-luxury flex items-center justify-center gap-2"
              >
                <span className="flex items-center gap-2"><ShoppingBag className="w-4 h-4" /> Add to Cart</span>
              </button>
              <button
                onClick={() => toggleWishlist({ productId: product.id, name: product.name, price: product.price, image: product.images[0] })}
                className="w-12 h-12 border border-gray-200 rounded-lg flex items-center justify-center hover:border-[#C89B3C] transition-colors"
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-[#C89B3C] text-[#C89B3C]' : ''}`} />
              </button>
            </div>
            <Link href={`/product/${product.slug}`} onClick={onClose} className="block text-center text-sm text-gray-600 hover:text-[#C89B3C] mt-3 transition-colors">
              View Full Details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
