'use client';

import { useEffect, useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Award } from 'lucide-react';
import { apiGet } from '@/lib/api';
import { useStore } from '@/components/providers';

interface CurrentUser { name: string; email: string; phone?: string | null; avatar?: string | null; createdAt: string; }
interface CustomerOrder { total: number | string; }
interface Address { address: string; city: string; country: string; }

export default function ProfilePage() {
  const { wishlist } = useStore();
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [address, setAddress] = useState<Address | null>(null);
  useEffect(() => {
    void Promise.all([apiGet<CurrentUser>('/auth/me'), apiGet<CustomerOrder[]>('/orders'), apiGet<Address[]>('/addresses')]).then(([currentUser, customerOrders, addresses]) => { setUser(currentUser); setOrders(customerOrders); setAddress(addresses[0] ?? null); }).catch(() => undefined);
  }, []);
  const totalSpent = orders.reduce((sum, order) => sum + Number(order.total), 0);

  return <div className="p-6 lg:p-8"><h1 className="font-serif text-3xl font-bold mb-6">My Profile</h1><div className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-6"><div className="h-32 bg-gradient-to-r from-[#111111] to-[#1a1a1a] relative"><div className="absolute -bottom-12 left-6">{user?.avatar ? <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full border-4 border-white" /> : <div className="w-24 h-24 rounded-full border-4 border-white bg-[#C89B3C] text-white flex items-center justify-center text-3xl font-serif">{user?.name?.slice(0, 1).toUpperCase() ?? 'U'}</div>}</div></div><div className="pt-16 p-6"><h2 className="font-serif text-2xl font-bold">{user?.name ?? 'Account'}</h2><p className="text-[#C89B3C] flex items-center gap-1"><Award className="w-4 h-4" /> Customer</p><div className="grid md:grid-cols-2 gap-4 mt-6"><div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"><Mail className="w-5 h-5 text-[#C89B3C]" /><span className="text-sm">{user?.email ?? ''}</span></div><div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"><Phone className="w-5 h-5 text-[#C89B3C]" /><span className="text-sm">{user?.phone || 'No phone added'}</span></div><div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"><MapPin className="w-5 h-5 text-[#C89B3C]" /><span className="text-sm">{address ? `${address.address}, ${address.city}, ${address.country}` : 'No address added'}</span></div><div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"><Calendar className="w-5 h-5 text-[#C89B3C]" /><span className="text-sm">Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</span></div></div></div></div><div className="grid grid-cols-2 md:grid-cols-3 gap-4">{[{ label: 'Total Orders', value: orders.length }, { label: 'Total Spent', value: `KSh ${totalSpent.toLocaleString()}` }, { label: 'Wishlist Items', value: wishlist.length }].map((stat) => <div key={stat.label} className="bg-white p-5 rounded-2xl border border-gray-100 text-center"><p className="text-2xl font-bold text-[#C89B3C]">{stat.value}</p><p className="text-sm text-gray-500">{stat.label}</p></div>)}</div></div>;
}
