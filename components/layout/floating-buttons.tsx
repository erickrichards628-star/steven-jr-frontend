'use client';

import { MessageCircle, Phone } from 'lucide-react';
import { storeInfo } from '@/lib/data';

export function FloatingButtons() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3">
      {storeInfo.whatsapp && <a
        href={`https://wa.me/${storeInfo.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] hover:bg-[#1da851] text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group relative"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute right-full mr-3 bg-[#111111] text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Chat on WhatsApp
        </span>
      </a>}
      {storeInfo.contactPhone && <a
        href={`tel:${storeInfo.contactPhone}`}
        className="w-14 h-14 bg-[#C89B3C] hover:bg-[#A07828] text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group relative sm:hidden"
        aria-label="Call us"
      >
        <Phone className="w-6 h-6" />
      </a>}
    </div>
  );
}
