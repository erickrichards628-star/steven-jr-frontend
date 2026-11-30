'use client';

import { useState } from 'react';
import { blogPosts } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';
import { Search, Calendar, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function BlogPage() {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const categories = ['All', ...Array.from(new Set(blogPosts.map((post) => post.category))).sort()];

  const filtered = blogPosts.filter((post) => {
    const matchCat = filter === 'All' || post.category === filter;
    const matchSearch = !search || post.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-[#111111] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-[#C89B3C] uppercase tracking-[0.3em] text-sm mb-3">Insights & Inspiration</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold">The Steve JNR Blog</h1>
          <p className="text-gray-400 mt-3">Design tips, buying guides, and the latest in furniture trends.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Search & filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-12">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === cat ? 'bg-[#C89B3C] text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Featured post */}
          {filtered.length > 0 && (
            <Link href={`/blog/${filtered[0].slug}`} className="group block mb-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="aspect-[16/10] rounded-2xl overflow-hidden img-hover-zoom">
                  <img src={filtered[0].image} alt={filtered[0].title} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-xs text-[#C89B3C] uppercase tracking-wider mb-2">Featured • {filtered[0].category}</p>
                  <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 group-hover:text-[#C89B3C] transition-colors">{filtered[0].title}</h2>
                  <p className="text-gray-600 mb-4">{filtered[0].excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{filtered[0].author}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {new Date(filtered[0].date).toLocaleDateString()}</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {filtered[0].readTime} min</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[#C89B3C] mt-4 group-hover:gap-2 transition-all">Read More <ArrowRight className="w-4 h-4" /></span>
                </div>
              </div>
            </Link>
          )}

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.slice(1).map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group">
                <div className="aspect-[16/10] rounded-xl overflow-hidden mb-4 img-hover-zoom">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                </div>
                <p className="text-xs text-[#C89B3C] uppercase tracking-wider mb-2">{post.category}</p>
                <h3 className="font-serif text-xl font-semibold mb-2 group-hover:text-[#C89B3C] transition-colors line-clamp-2">{post.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-3">{post.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span>{post.author}</span>
                  <span>•</span>
                  <span>{post.readTime} min read</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
