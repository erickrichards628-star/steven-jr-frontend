'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { allCategories } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#111111] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-[#C89B3C] uppercase tracking-[0.3em] text-sm mb-3">Browse Collections</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold">All Categories</h1>
          <p className="text-gray-400 mt-3">Find the perfect furniture for every room and space.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden img-hover-zoom"
            >
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="font-serif text-2xl font-semibold mb-2 group-hover:text-[#C89B3C] transition-colors">{cat.name}</h3>
                <p className="text-sm text-gray-300 mb-3 line-clamp-2">{cat.description}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {cat.subcategories.slice(0, 3).map((sub) => (
                    <span key={sub} className="text-xs bg-white/10 backdrop-blur px-2 py-1 rounded">{sub}</span>
                  ))}
                </div>
                <span className="text-xs uppercase tracking-wider text-[#C89B3C] flex items-center gap-1">
                  {cat.productCount} Products <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
