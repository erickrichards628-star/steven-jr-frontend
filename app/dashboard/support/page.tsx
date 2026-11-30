'use client';

import { LifeBuoy, MessageSquare, Mail, Phone, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { allFAQs, storeInfo } from '@/lib/data';

export default function SupportPage() {
  const supportItems = [
    { icon: MessageSquare, title: 'Live Chat', desc: 'Chat with our support team', action: 'Start Chat' },
    { icon: Mail, title: 'Email Support', desc: storeInfo.contactEmail ?? '', action: 'Send Email' },
    { icon: Phone, title: 'Phone Support', desc: storeInfo.contactPhone ?? '', action: 'Call Now' },
  ];
  return (
    <div className="p-6 lg:p-8">
      <h1 className="font-serif text-3xl font-bold mb-6">Support Center</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {supportItems.map((item) => (
          <div key={item.title} className="bg-white p-6 rounded-2xl border border-gray-100">
            <div className="w-12 h-12 rounded-full bg-[#C89B3C]/10 flex items-center justify-center mb-4">
              <item.icon className="w-6 h-6 text-[#C89B3C]" />
            </div>
            <h3 className="font-serif text-lg font-semibold mb-1">{item.title}</h3>
            <p className="text-sm text-gray-500 mb-4">{item.desc}</p>
            <button className="text-[#C89B3C] text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">{item.action} <ChevronRight className="w-4 h-4" /></button>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="font-serif text-xl font-semibold mb-4 flex items-center gap-2"><LifeBuoy className="w-5 h-5 text-[#C89B3C]" /> Quick Help</h2>
        <div className="space-y-2">
          {allFAQs.slice(0, 5).map((faq) => (
            <Link key={faq.id} href="/faq" className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <span className="text-sm">{faq.question}</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
