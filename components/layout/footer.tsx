'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Youtube, Send } from 'lucide-react';
import { useState } from 'react';
import { apiPost } from '@/lib/api';
import { storeInfo } from '@/lib/data';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      try {
        await apiPost('/newsletter/subscribers', { email });
        setSubscribed(true);
        setEmail('');
        setTimeout(() => setSubscribed(false), 3000);
      } catch {
        setSubscribed(false);
      }
    }
  };

  return (
    <footer className="bg-[#111111] text-white">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-16">
          <div className="text-center max-w-2xl mx-auto">
            <p className="section-label text-[#C89B3C]">Stay Connected</p>
            <h2 className="font-serif text-3xl md:text-4xl mb-4">Join the Steve JNR Circle</h2>
            <p className="text-gray-400 mb-6">Subscribe for exclusive offers, new arrivals, and design inspiration delivered to your inbox.</p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-[#C89B3C]"
                required
              />
              <button type="submit" className="bg-[#C89B3C] hover:bg-[#A07828] px-6 py-3 rounded-lg font-medium tracking-wide uppercase text-sm transition-colors flex items-center justify-center gap-2">
                {subscribed ? 'Subscribed!' : 'Subscribe'}
                {!subscribed && <Send className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border-2 border-[#C89B3C]">
                <span className="text-[#C89B3C] font-serif text-lg font-bold">SJ</span>
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold leading-none">Steve JNR</h3>
                <p className="text-[10px] tracking-[0.3em] text-[#C89B3C] uppercase">Furnitures</p>
              </div>
            </Link>
            <p className="text-sm text-gray-400 mb-4">Crafting luxury furniture for modern living since 2011. Where elegance meets comfort.</p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C89B3C] flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-[#C89B3C]">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/shop" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link href="/shop?category=living-room" className="hover:text-white transition-colors">Living Room</Link></li>
              <li><Link href="/shop?category=bedroom" className="hover:text-white transition-colors">Bedroom</Link></li>
              <li><Link href="/shop?category=dining" className="hover:text-white transition-colors">Dining</Link></li>
              <li><Link href="/shop?category=sale" className="hover:text-white transition-colors">Sale</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-[#C89B3C]">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/projects" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-[#C89B3C]">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/faq#shipping" className="hover:text-white transition-colors">Shipping</Link></li>
              <li><Link href="/faq#returns" className="hover:text-white transition-colors">Returns</Link></li>
              <li><Link href="/faq#warranty" className="hover:text-white transition-colors">Warranty</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Track Order</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-[#C89B3C]">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-[#C89B3C] shrink-0" />
                <span>{storeInfo.contactAddress ?? ''}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C89B3C] shrink-0" />
                <span>{storeInfo.contactPhone ?? ''}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C89B3C] shrink-0" />
                <span>{storeInfo.contactEmail ?? ''}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">© 2026 Steve JNR Furnitures. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-gray-500">
            <Link href="/faq#privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/faq#terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/faq#returns" className="hover:text-white transition-colors">Return Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
