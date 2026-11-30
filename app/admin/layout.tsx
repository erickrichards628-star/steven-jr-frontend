'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ShoppingCart, Package, Boxes, Users, DollarSign, Ticket, Megaphone, Star, FileText, BarChart3, UserCog, Settings, Bell, Calendar, CheckSquare, Activity, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { apiGet } from '@/lib/api';
import { RouteGuard } from '@/components/auth/route-guard';
import { SignOutButton } from '@/components/auth/sign-out-button';

const sidebarItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
  { label: 'Orders', href: '/admin/orders', icon: ShoppingCart },
  { label: 'Products', href: '/admin/products', icon: Package },
  { label: 'Inventory', href: '/admin/inventory', icon: Boxes },
  { label: 'Customers', href: '/admin/customers', icon: Users },
  { label: 'Sales', href: '/admin/sales', icon: DollarSign },
  { label: 'Coupons', href: '/admin/coupons', icon: Ticket },
  { label: 'Marketing', href: '/admin/marketing', icon: Megaphone },
  { label: 'Reviews', href: '/admin/reviews', icon: Star },
  { label: 'Blogs', href: '/admin/blogs', icon: FileText },
  { label: 'Reports', href: '/admin/reports', icon: BarChart3 },
  { label: 'Employees', href: '/admin/employees', icon: UserCog },
  { label: 'Calendar', href: '/admin/calendar', icon: Calendar },
  { label: 'Tasks', href: '/admin/tasks', icon: CheckSquare },
  { label: 'Activity', href: '/admin/activity', icon: Activity },
  { label: 'Notifications', href: '/admin/notifications', icon: Bell },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; avatar?: string | null } | null>(null);
  useEffect(() => { void apiGet<{ name: string; avatar?: string | null }>('/auth/me').then(setUser).catch(() => undefined); }, []);

  return (
    <RouteGuard role="ADMIN"><div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 bottom-0 w-64 bg-[#111111] text-white z-50 transition-transform ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 border-b border-white/10">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border-2 border-[#C89B3C]">
              <span className="text-[#C89B3C] font-serif text-lg font-bold">SJ</span>
            </div>
            <div>
              <h1 className="font-serif text-lg font-bold leading-none">Steve JNR</h1>
              <p className="text-[10px] tracking-[0.3em] text-[#C89B3C] uppercase">Admin Panel</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-0.5 max-h-[calc(100vh-200px)]">
          {sidebarItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${active ? 'bg-[#C89B3C] text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10">
          <SignOutButton className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors w-full" />
        </div>
      </aside>

      {/* Overlay */}
      {open && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Main */}
      <div className="lg:ml-64">
        {/* Top bar */}
        <header className="bg-white border-b sticky top-0 z-30">
          <div className="flex items-center justify-between p-4">
            <button onClick={() => setOpen(!open)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="hidden lg:block">
              <p className="text-sm text-gray-500">Welcome back, <span className="font-medium text-gray-900">{user?.name ?? 'Administrator'}</span></p>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-full relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#C89B3C] rounded-full" />
              </button>
              {user?.avatar ? <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full" /> : <div className="w-9 h-9 rounded-full bg-[#111111] text-[#C89B3C] flex items-center justify-center font-medium">{user?.name?.slice(0, 1).toUpperCase() ?? 'A'}</div>}
            </div>
          </div>
        </header>

        <main className="p-6 lg:p-8">{children}</main>
      </div>
    </div></RouteGuard>
  );
}
