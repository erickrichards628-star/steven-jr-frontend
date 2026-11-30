'use client';

import { allPromotions } from '@/lib/data';
import { Ticket, Copy } from 'lucide-react';
import { useState } from 'react';

export default function CouponsPage() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="p-6 lg:p-8">
      <h1 className="font-serif text-3xl font-bold mb-6">My Coupons</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {allPromotions.map((promo) => (
          <div key={promo.id} className={`relative p-5 rounded-2xl border-2 border-dashed ${promo.active ? 'border-[#C89B3C] bg-[#C89B3C]/5' : 'border-gray-200 opacity-60'}`}>
            <div className="flex items-center gap-2 mb-3">
              <Ticket className="w-5 h-5 text-[#C89B3C]" />
              <span className="font-semibold">{promo.discount}% OFF</span>
            </div>
            <h3 className="font-medium mb-1">{promo.title}</h3>
            <p className="text-xs text-gray-500 mb-3">{promo.description}</p>
            <div className="flex items-center gap-2 bg-white rounded-lg p-2 border border-gray-200">
              <code className="flex-1 font-mono text-sm font-bold text-[#C89B3C]">{promo.code}</code>
              <button onClick={() => copy(promo.code)} className="text-xs px-2 py-1 bg-[#111111] text-white rounded hover:bg-[#C89B3C] transition-colors">
                {copied === promo.code ? 'Copied!' : <Copy className="w-3 h-3" />}
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2">Valid until: {new Date(promo.validUntil).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
