'use client';

import { useStore } from '@/components/providers';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function WishlistPage() {
  const { wishlist, addToCart, removeFromWishlist } = useStore();

  return (
    <div className="p-6 lg:p-8">
      <h1 className="font-serif text-3xl font-bold mb-6">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 mb-4">Your wishlist is empty</p>
          <Link href="/shop" className="text-[#C89B3C] hover:underline">Browse Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {wishlist.map((item) => (
            <div key={item.id} className="overflow-hidden rounded-xl border border-gray-100 bg-white">
              <Link href={`/product/${item.slug ?? item.productId}`} className="block aspect-[4/5] overflow-hidden bg-gray-100">
                <img src={item.image || '/images/brand/IMG-20260704-WA0030(1).jpg'} alt={item.name} className="h-full w-full object-cover transition-transform duration-300 hover:scale-105" />
              </Link>
              <div className="p-4">
                <Link href={`/product/${item.slug ?? item.productId}`}>
                  <h3 className="line-clamp-2 font-serif text-base font-semibold transition-colors hover:text-[#C89B3C]">{item.name}</h3>
                </Link>
                <p className="mt-2 font-semibold text-[#C89B3C]">KSh {Number(item.price).toLocaleString()}</p>
                <div className="mt-4 flex gap-2">
                  <button type="button" onClick={() => void addToCart({ productId: item.productId, name: item.name, price: item.price, image: item.image, quantity: 1 })} className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-[#111111] px-3 py-2 text-xs font-medium text-white hover:bg-[#C89B3C]">
                    <ShoppingBag className="h-3.5 w-3.5" /> Cart
                  </button>
                  <button type="button" onClick={() => void removeFromWishlist(item.id)} className="rounded-lg border border-red-200 px-3 py-2 text-red-500 hover:bg-red-50" aria-label={`Remove ${item.name} from wishlist`}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
