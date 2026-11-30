'use client';

import { useStore } from '@/components/providers';
import { apiPost } from '@/lib/api';
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight, Tag, Truck } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

type CouponResult = { code: string; type: string; discount: number; discountAmount: number };

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useStore();
  const [coupon, setCoupon] = useState('');
  const [couponResult, setCouponResult] = useState<CouponResult | null>(null);
  const [couponError, setCouponError] = useState('');

  const applyCoupon = async () => {
    if (!coupon.trim()) {
      setCouponResult(null);
      setCouponError('Enter a coupon code.');
      return;
    }
    try {
      const result = await apiPost<CouponResult>('/coupons/validate', { code: coupon, subtotal: cartTotal });
      setCouponResult(result);
      setCouponError('');
    } catch (error) {
      setCouponResult(null);
      setCouponError(error instanceof Error ? error.message : 'Coupon could not be applied.');
    }
  };

  const shipping = cartTotal > 1000 ? 0 : 50;
  const discountAmount = couponResult
    ? couponResult.type === 'fixed' ? Math.min(couponResult.discount, cartTotal) : (cartTotal * couponResult.discount) / 100
    : 0;
  const finalTotal = cartTotal - discountAmount + shipping;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-20 h-20 mx-auto text-gray-300 mb-6" />
          <h1 className="font-serif text-3xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-gray-500 mb-6">Discover our luxury furniture collection.</p>
          <Link href="/shop" className="btn-luxury inline-block"><span>Start Shopping</span></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="font-serif text-4xl font-bold mb-8">Shopping Cart</h1>
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-2xl border border-gray-100 flex gap-4">
                <Link href={`/product/${item.productId}`} className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1">
                  <Link href={`/product/${item.productId}`}><h3 className="font-medium hover:text-[#C89B3C] transition-colors">{item.name}</h3></Link>
                  {item.variant && <p className="text-sm text-gray-500">{item.variant}</p>}
                  <p className="text-[#C89B3C] font-semibold mt-1">KSh {item.price.toLocaleString()}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center border border-gray-200 rounded-lg">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-gray-50"><Minus className="w-4 h-4" /></button>
                      <span className="w-10 text-center text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-gray-50"><Plus className="w-4 h-4" /></button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-600 text-sm flex items-center gap-1"><Trash2 className="w-4 h-4" /> Remove</button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">KSh {(item.price * item.quantity).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-gray-100">
              <h2 className="font-serif text-xl font-semibold mb-4">Order Summary</h2>
              <div className="flex gap-2 mb-4">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input type="text" value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#C89B3C]" />
                </div>
                <button onClick={() => void applyCoupon()} className="px-4 py-2 bg-[#111111] text-white rounded-lg text-sm hover:bg-[#C89B3C]">Apply</button>
              </div>
              {couponResult && <p className="text-xs text-green-600 mb-3">Coupon applied: {couponResult.type === 'fixed' ? `KSh ${couponResult.discount}` : `${couponResult.discount}%`} off</p>}
              {couponError && <p className="text-xs text-red-500 mb-3">{couponError}</p>}
              <div className="space-y-2 text-sm border-t pt-4">
                <div className="flex justify-between"><span className="text-gray-600">Subtotal</span><span>KSh {cartTotal.toLocaleString()}</span></div>
                {couponResult && discountAmount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-KSh {discountAmount.toFixed(2)}</span></div>}
                <div className="flex justify-between"><span className="text-gray-600">Shipping</span><span>{shipping === 0 ? 'Free' : `KSh ${shipping}`}</span></div>
                <div className="flex justify-between font-semibold text-base pt-2 border-t"><span>Total</span><span className="text-[#C89B3C]">KSh {finalTotal.toFixed(2)}</span></div>
              </div>
              <Link href="/checkout" className="btn-luxury w-full mt-4 flex items-center justify-center gap-2"><span className="flex items-center gap-2">Proceed to Checkout <ArrowRight className="w-4 h-4" /></span></Link>
              <Link href="/shop" className="block text-center text-sm text-gray-600 hover:text-[#C89B3C] mt-3">Continue Shopping</Link>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center gap-3">
              <Truck className="w-6 h-6 text-[#C89B3C]" />
              <p className="text-sm text-gray-600">Free shipping on orders over KSh 1,000</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
