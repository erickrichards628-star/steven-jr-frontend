'use client';

import Link from 'next/link';
import { Package, Heart, Ticket, TrendingUp, ShoppingBag, Eye, ArrowRight } from 'lucide-react';
import { orders, products, allPromotions } from '@/lib/data';
import { ProductCard } from '@/components/product/product-card';
import { useStore } from '@/components/providers';

export default function DashboardHome() {
  const { cartCount, wishlist } = useStore();
  const myOrders = orders.slice(0, 5);
  const recommended = products.filter((p) => p.isFeatured).slice(0, 4);
  const totalSpent = orders.reduce((sum, order) => sum + Number(order.total), 0);

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold mb-2">Account Overview</h1>
        <p className="text-gray-500">Here&apos;s what&apos;s happening with your account.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: Package, label: 'Total Orders', value: orders.length, color: 'bg-blue-50 text-blue-600' },
          { icon: ShoppingBag, label: 'In Cart', value: cartCount, color: 'bg-[#C89B3C]/10 text-[#C89B3C]' },
          { icon: Heart, label: 'Wishlist', value: wishlist.length, color: 'bg-red-50 text-red-500' },
          { icon: TrendingUp, label: 'Total Spent', value: `KSh ${totalSpent.toLocaleString()}`, color: 'bg-green-50 text-green-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100">
            <div className={`w-10 h-10 rounded-full ${stat.color} flex items-center justify-center mb-3`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent orders */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl font-semibold">Recent Orders</h2>
            <Link href="/dashboard/orders" className="text-sm text-[#C89B3C] hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {myOrders.map((order) => (
              <div key={order.id} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                <img src={order.items[0]?.image} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{order.orderNumber}</p>
                  <p className="text-xs text-gray-500">{new Date(order.date).toLocaleDateString()} • {order.items.length} items</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-sm">KSh {order.total.toLocaleString()}</p>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                    order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                    order.status === 'Processing' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>{order.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Coupons */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl font-semibold">Your Coupons</h2>
            <Ticket className="w-5 h-5 text-[#C89B3C]" />
          </div>
          <div className="space-y-3">
            {allPromotions.filter((p) => p.active).slice(0, 3).map((promo) => (
              <div key={promo.id} className="p-3 border border-dashed border-[#C89B3C]/30 rounded-lg bg-[#C89B3C]/5">
                <p className="text-sm font-medium">{promo.title}</p>
                <p className="text-xs text-gray-500 mt-1">Code: <span className="font-mono font-bold text-[#C89B3C]">{promo.code}</span></p>
                <p className="text-xs text-gray-400 mt-1">Expires: {new Date(promo.validUntil).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-xl font-semibold">Recommended for You</h2>
          <Link href="/shop" className="text-sm text-[#C89B3C] hover:underline flex items-center gap-1">
            Shop All <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {recommended.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
