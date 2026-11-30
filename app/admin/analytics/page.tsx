'use client';

import { useEffect, useState } from 'react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { apiGet } from '@/lib/api';
import { AdminLoading } from '@/components/admin/admin-loading';
import { useToast } from '@/hooks/use-toast';

interface MonthlyMetric { month: string; revenue: number; orders: number; }

export default function AdminAnalyticsPage() {
  const [monthlyData, setMonthlyData] = useState<MonthlyMetric[]>([]);
  const [loading, setLoading] = useState(true); const { toast } = useToast();
  useEffect(() => { void apiGet<MonthlyMetric[]>('/admin/analytics').then(setMonthlyData).catch((error) => { setMonthlyData([]); toast({ title: 'Could not load analytics', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' }); }).finally(() => setLoading(false)); }, []);
  if (loading) return <AdminLoading label="Loading analytics…" />;
  return <div><h1 className="font-serif text-3xl font-bold mb-6">Analytics</h1><div className="grid lg:grid-cols-2 gap-6 mb-6"><div className="bg-white p-6 rounded-2xl border border-gray-100"><h2 className="font-serif text-xl font-semibold mb-4">Sales Trend</h2><ResponsiveContainer width="100%" height={300}><AreaChart data={monthlyData}><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#C89B3C" stopOpacity={0.3} /><stop offset="100%" stopColor="#C89B3C" stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" /><XAxis dataKey="month" stroke="#999" fontSize={12} /><YAxis stroke="#999" fontSize={12} /><Tooltip /><Area type="monotone" dataKey="revenue" stroke="#C89B3C" strokeWidth={2} fill="url(#g1)" /></AreaChart></ResponsiveContainer></div><div className="bg-white p-6 rounded-2xl border border-gray-100"><h2 className="font-serif text-xl font-semibold mb-4">Orders</h2><ResponsiveContainer width="100%" height={300}><LineChart data={monthlyData}><CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" /><XAxis dataKey="month" stroke="#999" fontSize={12} /><YAxis stroke="#999" fontSize={12} /><Tooltip /><Line type="monotone" dataKey="orders" stroke="#111111" strokeWidth={2} /></LineChart></ResponsiveContainer></div></div><div className="bg-white p-6 rounded-2xl border border-gray-100"><h2 className="font-serif text-xl font-semibold mb-4">Monthly Comparison</h2><ResponsiveContainer width="100%" height={300}><BarChart data={monthlyData}><CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" /><XAxis dataKey="month" stroke="#999" fontSize={12} /><YAxis stroke="#999" fontSize={12} /><Tooltip /><Bar dataKey="revenue" fill="#C89B3C" radius={[8, 8, 0, 0]} /><Bar dataKey="orders" fill="#111111" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div></div>;
}
