'use client';

import { blogPosts } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Calendar, Clock, ArrowLeft, Share2, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  const [likes, setLikes] = useState(0);

  if (!post) return notFound();

  const related = blogPosts.filter((p) => p.category === post.category && p.id !== post.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative h-[400px] overflow-hidden">
        <img src={post.image} alt={post.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 h-full flex items-end pb-12">
          <div className="max-w-4xl mx-auto px-4 text-white">
            <p className="text-[#C89B3C] uppercase tracking-wider text-sm mb-3">{post.category}</p>
            <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4">{post.title}</h1>
            <div className="flex items-center gap-4 text-sm text-gray-300">
              <span>By {post.author}</span>
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {new Date(post.date).toLocaleDateString()}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {post.readTime} min read</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-[#C89B3C]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/blog" className="hover:text-[#C89B3C]">Blog</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#111111] truncate">{post.title}</span>
        </div>

        <div className="prose prose-lg max-w-none">
          {post.content.split('\n').map((line, i) => {
            if (line.startsWith('# ')) return <h1 key={i} className="font-serif text-3xl font-bold mt-8 mb-4">{line.slice(2)}</h1>;
            if (line.startsWith('## ')) return <h2 key={i} className="font-serif text-2xl font-semibold mt-6 mb-3">{line.slice(3)}</h2>;
            if (line.startsWith('- ')) return <li key={i} className="ml-6 text-gray-600">{line.slice(2)}</li>;
            if (line.trim()) return <p key={i} className="text-gray-600 leading-relaxed mb-4">{line}</p>;
            return null;
          })}
        </div>

        {/* Share */}
        <div className="flex items-center gap-4 mt-12 pt-8 border-t">
          <button onClick={() => setLikes(likes + 1)} className="px-4 py-2 bg-gray-100 hover:bg-[#C89B3C] hover:text-white rounded-lg text-sm transition-colors">
            Like ({likes})
          </button>
          <button className="px-4 py-2 bg-gray-100 hover:bg-[#C89B3C] hover:text-white rounded-lg text-sm transition-colors flex items-center gap-2">
            <Share2 className="w-4 h-4" /> Share
          </button>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="bg-[#F5F5F5] py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="font-serif text-3xl font-bold mb-8">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link key={p.id} href={`/blog/${p.slug}`} className="group bg-white rounded-xl overflow-hidden">
                  <div className="aspect-[16/10] overflow-hidden img-hover-zoom">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-[#C89B3C] uppercase tracking-wider mb-1">{p.category}</p>
                    <h3 className="font-serif text-lg font-semibold group-hover:text-[#C89B3C] transition-colors line-clamp-2">{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
