'use client';

import { useEffect, useState } from 'react';
import { Bell, Package, AlertCircle, Tag, MessageSquare, Check } from 'lucide-react';
import { apiGet, apiPost } from '@/lib/api';
import { AdminLoading } from '@/components/admin/admin-loading';
import { useToast } from '@/hooks/use-toast';

interface Notification { id: string; title: string; message: string; type: string; createdAt: string; read: boolean; }
const iconMap: Record<string, typeof Bell> = { ORDER: Package, SYSTEM: AlertCircle, PROMOTION: Tag, MESSAGE: MessageSquare };

export default function AdminNotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true); const { toast } = useToast();
  const load = () => { void apiGet<Notification[]>('/admin/notifications').then(setNotifications).catch((error) => { setNotifications([]); toast({ title: 'Could not load notifications', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' }); }).finally(() => setLoading(false)); };
  useEffect(load, []);
  const markAll = async () => { try { await apiPost('/admin/notifications/read-all', {}); setNotifications((current) => current.map((notification) => ({ ...notification, read: true }))); toast({ title: 'Notifications marked as read' }); } catch (error) { toast({ title: 'Could not update notifications', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' }); } };
  if (loading) return <AdminLoading label="Loading notifications…" />;
  return <div><div className="flex items-center justify-between mb-6"><h1 className="font-serif text-3xl font-bold">Notifications</h1><button onClick={() => void markAll()} className="text-sm text-[#C89B3C] hover:underline">Mark all as read</button></div><div className="space-y-3">{notifications.map((notification) => { const Icon = iconMap[notification.type] || Bell; return <div key={notification.id} className={`bg-white p-4 rounded-2xl border flex items-start gap-4 ${!notification.read ? 'border-l-4 border-l-[#C89B3C]' : 'border-gray-100'}`}><div className="w-10 h-10 rounded-full bg-[#C89B3C]/10 flex items-center justify-center shrink-0"><Icon className="w-5 h-5 text-[#C89B3C]" /></div><div className="flex-1"><div className="flex items-center justify-between"><p className="font-medium">{notification.title}</p><span className="text-xs text-gray-400">{new Date(notification.createdAt).toLocaleDateString()}</span></div><p className="text-sm text-gray-600 mt-1">{notification.message}</p></div>{!notification.read && <Check className="w-4 h-4 text-gray-400" />}</div>; })}</div>{notifications.length === 0 && <p className="text-sm text-gray-500">No notifications found.</p>}</div>;
}
