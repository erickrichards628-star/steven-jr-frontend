'use client';

import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '@/components/providers';
import { apiPost } from '@/lib/api';
import Link from 'next/link';
import { useState } from 'react';

type CouponResult = { code: string; type: string; discount: number; discountAmount: number };

export function CartDrawer() {
  const { cart, isCartOpen, closeCart, updateQuantity, removeFromCart, cartTotal } = useStore();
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

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl transition-transform duration-300 flex flex-col ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#C89B3C]" />
            <h2 className="font-serif text-xl font-semibold">Your Cart</h2>
            <span className="text-sm text-gray-500">({cart.length})</span>
          </div>
          <button onClick={closeCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 mb-6">Your cart is empty</p>
              <Link href="/shop" onClick={closeCart} className="btn-luxury inline-block">
                <span>Start Shopping</span>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 group">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate">{item.name}</h4>
                    {item.variant && <p className="text-xs text-gray-500">{item.variant}</p>}
                    <p className="text-[#C89B3C] font-semibold mt-1">KSh {item.price.toLocaleString()}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 border border-gray-200 rounded flex items-center justify-center hover:bg-gray-50"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 border border-gray-200 rounded flex items-center justify-center hover:bg-gray-50"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-auto p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t p-6 space-y-4">
            {/* Coupon */}
            <div className="flex gap-2">
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Coupon code"
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#C89B3C]"
              />
              <button onClick={() => void applyCoupon()} className="px-4 py-2 bg-[#111111] text-white rounded-lg text-sm hover:bg-[#C89B3C] transition-colors">
                Apply
              </button>
            </div>
            {couponResult && <p className="text-xs text-green-600">Coupon applied: {couponResult.type === 'fixed' ? `KSh ${couponResult.discount}` : `${couponResult.discount}%`} off</p>}
            {couponError && <p className="text-xs text-red-500">{couponError}</p>}

            {/* Summary */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>KSh {cartTotal.toLocaleString()}</span>
              </div>
              {couponResult && discountAmount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-KSh {discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `KSh ${shipping}`}</span>
              </div>
              <div className="flex justify-between font-semibold text-base pt-2 border-t">
                <span>Total</span>
                <span className="text-[#C89B3C]">KSh {finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="btn-luxury w-full flex items-center justify-center gap-2"
            >
              <span>Checkout</span>
              <ArrowRight className="w-4 h-4 relative z-10" />
            </Link>
            <Link href="/cart" onClick={closeCart} className="block text-center text-sm text-gray-600 hover:text-[#C89B3C] transition-colors">
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
