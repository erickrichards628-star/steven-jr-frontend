'use client';

import { useEffect, useState } from 'react';
import { DollarSign, ShoppingCart, Users, Package, AlertTriangle, ArrowRight } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Link from 'next/link';
import { apiGet } from '@/lib/api';
import { AdminLoading } from '@/components/admin/admin-loading';
import { useToast } from '@/hooks/use-toast';

interface DashboardData {
  kpis: { totalRevenue: number; totalOrders: number; customers: number; products: number };
  monthly: Array<{ month: string; revenue: number; orders: number }>;
  lowStock: Array<{ id: string; name: string; stockCount: number; images: Array<{ url: string }> }>;
  recentOrders: Array<{ id: string; orderNumber: string; customerName: string; total: number | string; status: string; items: Array<{ image?: string; name: string }> }>;
  topProducts: Array<{ id: string; name: string; price: number | string; reviewCount: number; images: Array<{ url: string }> }>;
}
interface SalesData { categoryBreakdown: Array<{ name: string; sales: number }> }
const chartColors = ['#C89B3C', '#111111', '#E8C060', '#A07828', '#F5ECD7'];

export default function AdminDashboard() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [sales, setSales] = useState<SalesData>({ categoryBreakdown: [] });
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  useEffect(() => {
    void Promise.all([apiGet<DashboardData>('/admin/dashboard'), apiGet<SalesData>('/admin/sales')]).then(([data, salesData]) => { setDashboard(data); setSales(salesData); }).catch((error) => toast({ title: 'Could not load dashboard', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' })).finally(() => setLoading(false));
  }, []);
  const kpis = dashboard?.kpis ?? { totalRevenue: 0, totalOrders: 0, customers: 0, products: 0 };
  const categoryData = sales.categoryBreakdown.slice(0, 5).map((item, index) => ({ ...item, value: item.sales, color: chartColors[index % chartColors.length] }));

  if (loading) return <AdminLoading label="Loading dashboard…" />;

  return <div><h1 className="font-serif text-3xl font-bold mb-6">Dashboard Overview</h1>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">{[
      { icon: DollarSign, label: 'Total Revenue', value: `KSh ${Number(kpis.totalRevenue).toLocaleString()}`, color: 'bg-green-50 text-green-600' },
      { icon: ShoppingCart, label: 'Total Orders', value: kpis.totalOrders, color: 'bg-blue-50 text-blue-600' },
      { icon: Users, label: 'Customers', value: kpis.customers, color: 'bg-[#C89B3C]/10 text-[#C89B3C]' },
      { icon: Package, label: 'Products', value: kpis.products, color: 'bg-purple-50 text-purple-600' },
    ].map((kpi) => <div key={kpi.label} className="bg-white p-5 rounded-2xl border border-gray-100"><div className={`w-10 h-10 rounded-full ${kpi.color} flex items-center justify-center mb-3`}><kpi.icon className="w-5 h-5" /></div><p className="text-2xl font-bold">{kpi.value}</p><p className="text-sm text-gray-500">{kpi.label}</p></div>)}</div>

    <div className="grid lg:grid-cols-3 gap-6 mb-6"><div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100"><h2 className="font-serif text-xl font-semibold mb-4">Revenue Overview</h2><ResponsiveContainer width="100%" height={300}><AreaChart data={dashboard?.monthly ?? []}><defs><linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#C89B3C" stopOpacity={0.3} /><stop offset="100%" stopColor="#C89B3C" stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" /><XAxis dataKey="month" stroke="#999" fontSize={12} /><YAxis stroke="#999" fontSize={12} /><Tooltip /><Area type="monotone" dataKey="revenue" stroke="#C89B3C" strokeWidth={2} fill="url(#revGrad)" /></AreaChart></ResponsiveContainer></div>
      <div className="bg-white p-6 rounded-2xl border border-gray-100"><h2 className="font-serif text-xl font-semibold mb-4">Sales by Category</h2><ResponsiveContainer width="100%" height={250}><PieChart><Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={50}>{categoryData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer><div className="space-y-2 mt-4">{categoryData.map((category) => <div key={category.name} className="flex items-center justify-between text-sm"><span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full" style={{ background: category.color }} />{category.name}</span><span className="font-medium">{category.sales}</span></div>)}</div></div>
    </div>

    <div className="grid lg:grid-cols-3 gap-6 mb-6"><div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100"><h2 className="font-serif text-xl font-semibold mb-4">Orders Trend</h2><ResponsiveContainer width="100%" height={250}><BarChart data={dashboard?.monthly ?? []}><CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" /><XAxis dataKey="month" stroke="#999" fontSize={12} /><YAxis stroke="#999" fontSize={12} /><Tooltip /><Bar dataKey="orders" fill="#111111" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div>
      <div className="bg-white p-6 rounded-2xl border border-gray-100"><div className="flex items-center gap-2 mb-4"><AlertTriangle className="w-5 h-5 text-red-500" /><h2 className="font-serif text-xl font-semibold">Low Stock Alert</h2></div><div className="space-y-3">{(dashboard?.lowStock ?? []).slice(0, 5).map((product) => <div key={product.id} className="flex items-center gap-3"><img src={product.images[0]?.url} alt={product.name} className="w-10 h-10 rounded-lg object-cover" /><div className="flex-1 min-w-0"><p className="text-sm font-medium truncate">{product.name}</p><p className="text-xs text-red-500">{product.stockCount} left</p></div></div>)}</div><Link href="/admin/inventory" className="text-sm text-[#C89B3C] hover:underline mt-4 inline-flex items-center gap-1">View Inventory <ArrowRight className="w-3 h-3" /></Link></div>
    </div>

    <div className="grid lg:grid-cols-2 gap-6"><div className="bg-white p-6 rounded-2xl border border-gray-100"><div className="flex items-center justify-between mb-4"><h2 className="font-serif text-xl font-semibold">Recent Orders</h2><Link href="/admin/orders" className="text-sm text-[#C89B3C] hover:underline">View All</Link></div><div className="space-y-3">{(dashboard?.recentOrders ?? []).slice(0, 5).map((order) => <div key={order.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg"><img src={order.items[0]?.image} alt="" className="w-10 h-10 rounded-lg object-cover" /><div className="flex-1 min-w-0"><p className="text-sm font-medium">{order.orderNumber}</p><p className="text-xs text-gray-500">{order.customerName}</p></div><div className="text-right"><p className="text-sm font-semibold">KSh {Number(order.total).toLocaleString()}</p><span className="text-xs px-2 py-0.5 rounded bg-gray-100">{order.status}</span></div></div>)}</div></div>
      <div className="bg-white p-6 rounded-2xl border border-gray-100"><h2 className="font-serif text-xl font-semibold mb-4">Top Products</h2><div className="space-y-3">{(dashboard?.topProducts ?? []).slice(0, 5).map((product) => <div key={product.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg"><img src={product.images[0]?.url} alt={product.name} className="w-10 h-10 rounded-lg object-cover" /><div className="flex-1 min-w-0"><p className="text-sm font-medium truncate">{product.name}</p><p className="text-xs text-gray-500">{product.reviewCount} reviews</p></div><p className="text-sm font-semibold text-[#C89B3C]">KSh {Number(product.price).toLocaleString()}</p></div>)}</div></div></div>
  </div>;
}
