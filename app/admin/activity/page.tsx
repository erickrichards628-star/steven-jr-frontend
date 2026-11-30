'use client';

import { useEffect, useState } from 'react';
import { Activity, User, Package, ShoppingCart, Settings, Star } from 'lucide-react';
import { apiGet } from '@/lib/api';
import { AdminLoading } from '@/components/admin/admin-loading';
import { useToast } from '@/hooks/use-toast';

interface ActivityEntry { id: string; type: string; text: string; createdAt: string; }
const iconMap: Record<string, typeof Activity> = { order: ShoppingCart, product: Package, user: User, review: Star, settings: Settings };
const colorMap: Record<string, string> = { order: 'text-blue-600 bg-blue-50', product: 'text-[#C89B3C] bg-[#C89B3C]/10', user: 'text-green-600 bg-green-50', review: 'text-purple-600 bg-purple-50', settings: 'text-gray-600 bg-gray-100' };

export default function AdminActivityPage() {
  const [activities, setActivities] = useState<ActivityEntry[]>([]);
  const [loading, setLoading] = useState(true); const { toast } = useToast();
  useEffect(() => { void apiGet<ActivityEntry[]>('/admin/activity').then(setActivities).catch((error) => { setActivities([]); toast({ title: 'Could not load activity', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' }); }).finally(() => setLoading(false)); }, []);

  if (loading) return <AdminLoading label="Loading activity…" />;

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold mb-6">Activity Feed</h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="space-y-4">
          {activities.length === 0 && <p className="text-sm text-gray-500">No activity has been recorded.</p>}
          {activities.map((entry) => { const Icon = iconMap[entry.type] || Activity; return (
            <div key={entry.id} className="flex items-start gap-4 pb-4 border-b last:border-0">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${colorMap[entry.type] || 'text-gray-600 bg-gray-100'}`}><Icon className="w-5 h-5" /></div>
              <div className="flex-1"><p className="text-sm">{entry.text}</p><p className="text-xs text-gray-400 mt-1">{new Date(entry.createdAt).toLocaleString()}</p></div>
            </div>
          ); })}
        </div>
      </div>
    </div>
  );
}
