'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Package, Heart, MessageSquare, MapPin, Ticket, FileText, Truck, Bell, Settings, LifeBuoy, User, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { apiGet } from '@/lib/api';
import { RouteGuard } from '@/components/auth/route-guard';
import { SignOutButton } from '@/components/auth/sign-out-button';

const sidebarItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'My Orders', href: '/dashboard/orders', icon: Package },
  { label: 'Wishlist', href: '/dashboard/wishlist', icon: Heart },
  { label: 'Messages', href: '/dashboard/messages', icon: MessageSquare },
  { label: 'Addresses', href: '/dashboard/addresses', icon: MapPin },
  { label: 'Coupons', href: '/dashboard/coupons', icon: Ticket },
  { label: 'Invoices', href: '/dashboard/invoices', icon: FileText },
  { label: 'Order Tracking', href: '/dashboard/tracking', icon: Truck },
  { label: 'Notifications', href: '/dashboard/notifications', icon: Bell },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
  { label: 'Support', href: '/dashboard/support', icon: LifeBuoy },
  { label: 'Profile', href: '/dashboard/profile', icon: User },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [user, setUser] = useState<{ name: string; email: string; avatar?: string | null; roles?: Array<{ role: { code: string } }> } | null>(null);
  useEffect(() => { void apiGet<{ name: string; email: string; avatar?: string | null; roles?: Array<{ role: { code: string } }> }>('/auth/me').then(setUser).catch(() => undefined); }, []);
  const isAdmin = user?.roles?.some((item) => item.role.code === 'ADMIN') ?? false;
  const visibleSidebarItems = isAdmin
    ? [...sidebarItems, { label: 'Admin Panel', href: '/admin', icon: ShieldCheck }]
    : sidebarItems;

  return (
    <RouteGuard role="CUSTOMER"><div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 hidden lg:flex flex-col fixed h-screen">
        <div className="p-6 border-b">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-[#111111] flex items-center justify-center border-2 border-[#C89B3C]">
              <span className="text-[#C89B3C] font-serif text-lg font-bold">SJ</span>
            </div>
            <div>
              <h1 className="font-serif text-lg font-bold leading-none">Steve JNR</h1>
              <p className="text-[10px] tracking-[0.3em] text-[#C89B3C] uppercase">Dashboard</p>
            </div>
          </Link>
        </div>

        <div className="p-4 border-b">
          <div className="flex items-center gap-3">
            {user?.avatar ? <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" /> : <div className="w-10 h-10 rounded-full bg-[#111111] text-[#C89B3C] flex items-center justify-center font-medium">{user?.name?.slice(0, 1).toUpperCase() ?? 'U'}</div>}
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{user?.name ?? 'Account'}</p>
              <p className="text-xs text-[#C89B3C] truncate">{user?.email ?? ''}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {visibleSidebarItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`admin-sidebar-item ${active ? 'active' : ''}`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t">
          <SignOutButton className="admin-sidebar-item text-red-500 hover:bg-red-50 w-full" />
        </div>
      </aside>

      {/* Mobile top nav */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b p-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#111111] flex items-center justify-center border border-[#C89B3C]">
            <span className="text-[#C89B3C] font-serif text-sm font-bold">SJ</span>
          </div>
          <span className="font-serif font-bold">Dashboard</span>
        </Link>
        <select
          onChange={(e) => window.location.href = e.target.value}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2"
        >
          {visibleSidebarItems.map((item) => (
            <option key={item.href} value={item.href}>{item.label}</option>
          ))}
        </select>
      </div>

      {/* Main */}
      <div className="flex-1 lg:ml-64 pt-16 lg:pt-0">
        {children}
      </div>
    </div></RouteGuard>
  );
}
