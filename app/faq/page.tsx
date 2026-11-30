'use client';

import { useEffect, useState } from 'react';
import { allFAQs } from '@/lib/data';
import { Search, ChevronDown, FileText, Truck, RotateCcw, Shield, Lock } from 'lucide-react';
import { apiGet } from '@/lib/api';

interface Policy { id: string; icon: string; title: string; content: string }
interface StoreInfo { contactEmail?: string; contactPhone?: string; policies?: Policy[] }
const iconMap: Record<string, typeof FileText> = { Lock, RotateCcw, Truck, Shield, FileText };

export default function FAQPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [openId, setOpenId] = useState<string | null>(null);
  const [activePolicy, setActivePolicy] = useState<string | null>(null);
  const [storeInfo, setStoreInfo] = useState<StoreInfo>({});
  useEffect(() => { void apiGet<StoreInfo>('/store/info').then(setStoreInfo).catch(() => undefined); }, []);
  const categories = ['All', ...Array.from(new Set(allFAQs.map((faq) => faq.category))).sort()];
  const policies = storeInfo.policies ?? [];

  const filtered = allFAQs.filter((faq) => {
    const matchCat = category === 'All' || faq.category === category;
    const matchSearch = !search || faq.question.toLowerCase().includes(search.toLowerCase()) || faq.answer.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-[#111111] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-[#C89B3C] uppercase tracking-[0.3em] text-sm mb-3">Help Center</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold">Frequently Asked Questions</h1>
          <p className="text-gray-400 mt-3">Find answers to common questions about our products and services.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          {/* Search */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions..."
              className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl text-lg focus:outline-none focus:border-[#C89B3C]"
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${category === cat ? 'bg-[#C89B3C] text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* FAQs */}
          <div className="space-y-3">
            {filtered.map((faq) => (
              <div key={faq.id} className="border border-gray-100 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="flex items-center justify-between w-full p-5 text-left"
                >
                  <span className="font-medium pr-4">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-[#C89B3C] shrink-0 transition-transform ${openId === faq.id ? 'rotate-180' : ''}`} />
                </button>
                {openId === faq.id && (
                  <div className="px-5 pb-5 text-gray-600 text-sm animate-fade-in">{faq.answer}</div>
                )}
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-500">No questions match your search.</div>
            )}
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-center mb-12">Our Policies</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {policies.map((policy) => {
              const Icon = iconMap[policy.icon] || FileText;
              return (
              <div key={policy.id} id={policy.id} className="bg-white p-6 rounded-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#C89B3C]/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#C89B3C]" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold">{policy.title}</h3>
                </div>
                <p className="text-sm text-gray-600">{policy.content}</p>
                <button
                  onClick={() => setActivePolicy(activePolicy === policy.id ? null : policy.id)}
                  className="text-[#C89B3C] text-sm mt-3 hover:underline"
                >
                  {activePolicy === policy.id ? 'Show less' : 'Read more'}
                </button>
                {activePolicy === policy.id && (
                  <p className="text-sm text-gray-600 mt-3 animate-fade-in">
                    For more details, please contact our customer service team{storeInfo.contactEmail ? ` at ${storeInfo.contactEmail}` : ''}{storeInfo.contactPhone ? ` or call ${storeInfo.contactPhone}` : ''}.
                  </p>
                )}
              </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
