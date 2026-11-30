'use client';

import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { apiGet } from '@/lib/api';
import { AdminLoading } from '@/components/admin/admin-loading';
import { useToast } from '@/hooks/use-toast';

interface SalesData { totalOrders: number; totalSales: number; averageOrderValue: number; paymentBreakdown: Array<{ name: string; value: number }>; categoryBreakdown: Array<{ name: string; sales: number }> }
const paymentColors = ['#25D366', '#1A1F71', '#EB001B', '#003087', '#C89B3C'];

export default function AdminSalesPage() {
  const [sales, setSales] = useState<SalesData>({ totalOrders: 0, totalSales: 0, averageOrderValue: 0, paymentBreakdown: [], categoryBreakdown: [] });
  const [loading, setLoading] = useState(true); const { toast } = useToast();
  useEffect(() => { void apiGet<SalesData>('/admin/sales').then(setSales).catch((error) => toast({ title: 'Could not load sales', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' })).finally(() => setLoading(false)); }, []);
  if (loading) return <AdminLoading label="Loading sales…" />;
  return <div><h1 className="font-serif text-3xl font-bold mb-6">Sales Report</h1><div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">{[{ label: 'Total Sales', value: `KSh ${Number(sales.totalSales).toLocaleString()}` }, { label: 'Average Order Value', value: `KSh ${Number(sales.averageOrderValue).toLocaleString()}` }, { label: 'Total Orders', value: sales.totalOrders.toLocaleString() }].map((stat) => <div key={stat.label} className="bg-white p-5 rounded-2xl border border-gray-100"><p className="text-2xl font-bold text-[#C89B3C]">{stat.value}</p><p className="text-sm text-gray-500">{stat.label}</p></div>)}</div><div className="grid lg:grid-cols-2 gap-6"><div className="bg-white p-6 rounded-2xl border border-gray-100"><h2 className="font-serif text-xl font-semibold mb-4">Payment Methods</h2><ResponsiveContainer width="100%" height={300}><PieChart><Pie data={sales.paymentBreakdown} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>{sales.paymentBreakdown.map((entry, index) => <Cell key={entry.name} fill={paymentColors[index % paymentColors.length]} />)}</Pie><Tooltip /><Legend /></PieChart></ResponsiveContainer></div><div className="bg-white p-6 rounded-2xl border border-gray-100"><h2 className="font-serif text-xl font-semibold mb-4">Top Selling Categories</h2><ResponsiveContainer width="100%" height={300}><BarChart data={sales.categoryBreakdown}><CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" /><XAxis dataKey="name" stroke="#999" fontSize={11} /><YAxis stroke="#999" fontSize={12} /><Tooltip /><Bar dataKey="sales" fill="#C89B3C" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div></div></div>;
}
