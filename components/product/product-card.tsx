'use client';

import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import Link from 'next/link';
import { Product } from '@/lib/types';
import { useStore } from '@/components/providers';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [imgIndex, setImgIndex] = useState(0);
  const [wishlistBusy, setWishlistBusy] = useState(false);
  const inWishlist = isInWishlist(product.id);

  const handleWishlist = async () => {
    if (wishlistBusy) return;
    setWishlistBusy(true);
    try {
      await toggleWishlist({ productId: product.id, name: product.name, price: product.price, image: product.images[0] });
    } catch (error) {
      console.error('Unable to update wishlist', error);
    } finally {
      setWishlistBusy(false);
    }
  };

  return (
    <div className="product-card group bg-white rounded-xl overflow-hidden border border-gray-100">
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 img-hover-zoom">
        <Link href={`/product/${product.slug}`}>
          <img
            src={product.images[imgIndex] || product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
            onMouseEnter={() => product.images[1] && setImgIndex(1)}
            onMouseLeave={() => setImgIndex(0)}
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && <span className="bg-[#111111] text-white text-[10px] px-2 py-1 rounded uppercase tracking-wider font-medium">New</span>}
          {product.isOnSale && <span className="bg-[#C89B3C] text-white text-[10px] px-2 py-1 rounded uppercase tracking-wider font-medium">Sale</span>}
          {product.isBestSeller && <span className="bg-green-600 text-white text-[10px] px-2 py-1 rounded uppercase tracking-wider font-medium">Best Seller</span>}
        </div>

        {/* Wishlist */}
        <button
          type="button"
          onClick={() => void handleWishlist()}
          disabled={wishlistBusy}
          aria-label={inWishlist ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur rounded-full flex items-center justify-center hover:bg-white shadow-sm transition-all"
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-[#C89B3C] text-[#C89B3C]' : 'text-gray-600'}`} />
        </button>

        {/* Quick actions */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/60 to-transparent">
          <div className="flex gap-2">
            <button
              onClick={() => addToCart({ productId: product.id, name: product.name, price: product.price, image: product.images[0], quantity: 1 })}
              className="flex-1 bg-white text-[#111111] text-xs font-medium uppercase tracking-wider py-2.5 rounded-lg hover:bg-[#C89B3C] hover:text-white transition-colors flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
            </button>
            {onQuickView && (
              <button
                onClick={() => onQuickView(product)}
                className="w-10 h-10 bg-white text-[#111111] rounded-lg hover:bg-[#C89B3C] hover:text-white flex items-center justify-center transition-colors"
              >
                <Eye className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {!product.inStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-[#111111] px-4 py-2 rounded-lg text-sm font-medium">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-1">{product.brand}</p>
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-serif text-base font-semibold mb-1 hover:text-[#C89B3C] transition-colors line-clamp-1">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-3.5 h-3.5 fill-[#C89B3C] text-[#C89B3C]" />
          <span className="text-xs text-gray-600">{product.rating} ({product.reviewCount})</span>
        </div>
        <div className="flex items-center gap-2">
            <span className="text-[#C89B3C] font-semibold">KSh {product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">KSh {product.originalPrice.toLocaleString()}</span>
          )}
        </div>
      </div>
    </div>
  );
}
