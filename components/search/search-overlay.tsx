'use client';

import { X, Search, TrendingUp, Clock } from 'lucide-react';
import { useStore } from '@/components/providers';
import { allCategories, products } from '@/lib/data';
import Link from 'next/link';
import { useState, useMemo, useEffect } from 'react';

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState<string[]>([]);
  const trendingSearches = products.slice(0, 5).map((product) => product.name);
  const popularCategories = allCategories.slice(0, 5).map((category) => category.name);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('sjnr_recent_searches');
      if (saved) setRecent(JSON.parse(saved));
    } catch {}
  }, []);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return products
      .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.category.includes(query.toLowerCase()))
      .slice(0, 6);
  }, [query, products.length]);

  const saveSearch = (term: string) => {
    const updated = [term, ...recent.filter((r) => r !== term)].slice(0, 5);
    setRecent(updated);
    try { localStorage.setItem('sjnr_recent_searches', JSON.stringify(updated)); } catch {}
  };

  const handleClose = () => {
    if (query) saveSearch(query);
    setQuery('');
    closeSearch();
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/60 z-[80] transition-opacity duration-300 ${
          isSearchOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={handleClose}
      />
      <div
        className={`fixed top-0 left-0 right-0 bg-white z-[90] shadow-2xl transition-transform duration-300 ${
          isSearchOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-semibold">Search</h2>
            <button onClick={handleClose} className="p-2 hover:bg-gray-100 rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleClose()}
              autoFocus={isSearchOpen}
              placeholder="Search for furniture, categories, brands..."
              className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl text-lg focus:outline-none focus:border-[#C89B3C] transition-colors"
            />
          </div>

          {/* Results */}
          {results.length > 0 && (
            <div className="mt-6">
              <p className="text-xs uppercase tracking-wider text-gray-500 mb-3">Products</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {results.map((p) => (
                  <Link
                    key={p.id}
                    href={`/product/${p.slug}`}
                    onClick={handleClose}
                    className="flex gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors group"
                  >
                    <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                      <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate group-hover:text-[#C89B3C] transition-colors">{p.name}</p>
                      <p className="text-xs text-[#C89B3C] font-semibold">KSh {p.price.toLocaleString()}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* No query - show suggestions */}
          {!query && (
            <div className="mt-6 space-y-6">
              {recent.length > 0 && (
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Recent
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {recent.map((r) => (
                      <button
                        key={r}
                        onClick={() => setQuery(r)}
                        className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm transition-colors"
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> Trending
                </p>
                <div className="flex flex-wrap gap-2">
                  {trendingSearches.map((s) => (
                    <button
                      key={s}
                      onClick={() => setQuery(s)}
                      className="px-4 py-2 bg-[#111111] text-white hover:bg-[#C89B3C] rounded-full text-sm transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500 mb-3">Popular Categories</p>
                <div className="flex flex-wrap gap-2">
                  {popularCategories.map((c) => (
                    <Link
                      key={c}
                      href={`/shop?category=${c.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={handleClose}
                      className="px-4 py-2 border border-gray-200 hover:border-[#C89B3C] hover:text-[#C89B3C] rounded-full text-sm transition-colors"
                    >
                      {c}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
