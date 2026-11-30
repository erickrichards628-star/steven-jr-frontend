'use client';

import { allNotifications } from '@/lib/data';
import { Bell, Package, AlertCircle, Tag, MessageSquare } from 'lucide-react';

const iconMap: Record<string, any> = { order: Package, system: AlertCircle, promotion: Tag, message: MessageSquare };

export default function NotificationsPage() {
  return (
    <div className="p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-3xl font-bold">Notifications</h1>
        <button className="text-sm text-[#C89B3C] hover:underline">Mark all as read</button>
      </div>
      <div className="space-y-3">
        {allNotifications.map((notif) => {
          const Icon = iconMap[notif.type] || Bell;
          return (
            <div key={notif.id} className={`bg-white p-4 rounded-2xl border flex items-start gap-4 ${!notif.read ? 'border-l-4 border-l-[#C89B3C]' : 'border-gray-100'}`}>
              <div className="w-10 h-10 rounded-full bg-[#C89B3C]/10 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-[#C89B3C]" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-medium">{notif.title}</p>
                  <span className="text-xs text-gray-400">{new Date(notif.date).toLocaleDateString()}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
              </div>
              {!notif.read && <span className="w-2 h-2 bg-[#C89B3C] rounded-full mt-2" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
