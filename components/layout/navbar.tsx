'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, ShoppingBag, Heart, User, Menu, X, ChevronDown } from 'lucide-react';
import { useStore } from '@/components/providers';
import { allCategories } from '@/lib/data';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop', hasMega: true },
  { label: 'Categories', href: '/categories' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
  { label: 'Admin Panel', href: '/admin' },
];

export function Navbar({ hideContact = false }: { hideContact?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { openCart, openSearch, wishlist, cartCount } = useStore();
  const pathname = usePathname();
  const links = hideContact ? navLinks.filter((link) => link.label !== 'Contact') : navLinks;

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#111111] text-white text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <p className="tracking-wider">Free delivery on orders over KSh 1,000 — East Africa wide</p>
          <div className="flex items-center gap-4">
            <Link href="/faq" className="hover:text-[#C89B3C] transition-colors">FAQ</Link>
            {!hideContact && <Link href="/contact" className="hover:text-[#C89B3C] transition-colors">Track Order</Link>}
            <Link href="/dashboard" className="hover:text-[#C89B3C] transition-colors">My Account</Link>
          </div>
        </div>
      </div>

      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 md:top-7',
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/80 backdrop-blur-sm'
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="w-9 h-9 rounded-full bg-[#111111] flex items-center justify-center border-2 border-[#C89B3C]">
                <span className="text-[#C89B3C] font-serif text-base font-bold">SJ</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-serif text-lg font-bold text-[#111111] leading-none">Steve JNR</h1>
                <p className="text-[10px] tracking-[0.3em] text-[#C89B3C] uppercase">Furnitures</p>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {links.map((link) => (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => link.hasMega && setMegaOpen(true)}
                  onMouseLeave={() => link.hasMega && setMegaOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      'px-2.5 py-1.5 text-xs font-medium tracking-wide uppercase transition-colors hover:text-[#C89B3C] xl:px-3 xl:text-sm',
                      mounted && pathname === link.href && 'text-[#C89B3C]'
                    )}
                  >
                    {link.label}
                    {link.hasMega && <ChevronDown className="inline w-3 h-3 ml-1" />}
                  </Link>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={openSearch}
                className="p-1.5 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <Link href="/dashboard/wishlist" className="p-1.5 hover:bg-gray-100 rounded-full transition-colors relative hidden sm:block">
                <Heart className="w-5 h-5" />
                {mounted && wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#C89B3C] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <button
                onClick={openCart}
                className="p-1.5 hover:bg-gray-100 rounded-full transition-colors relative"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {mounted && cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#C89B3C] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <Link href="/dashboard" className="p-1.5 hover:bg-gray-100 rounded-full transition-colors hidden sm:block">
                <User className="w-5 h-5" />
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-1.5 hover:bg-gray-100 rounded-full transition-colors lg:hidden"
                aria-label="Menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mega menu */}
          {megaOpen && (
            <div
              className="absolute left-0 right-0 top-full bg-white shadow-2xl border-t border-gray-100 hidden lg:block"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="grid grid-cols-5 gap-6">
                  {allCategories.slice(0, 5).map((cat) => (
                    <Link key={cat.id} href={`/shop?category=${cat.slug}`} className="group">
                      <div className="aspect-square rounded-lg overflow-hidden mb-3 img-hover-zoom">
                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                      </div>
                      <h4 className="font-serif text-lg font-semibold group-hover:text-[#C89B3C] transition-colors">{cat.name}</h4>
                      <p className="text-xs text-gray-500 mt-1">{cat.productCount} products</p>
                    </Link>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-gray-100 flex flex-wrap gap-4">
                  {allCategories.slice(5).map((cat) => (
                    <Link key={cat.id} href={`/shop?category=${cat.slug}`} className="text-sm text-gray-600 hover:text-[#C89B3C] transition-colors">
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 max-h-[80vh] overflow-y-auto">
            <div className="px-4 py-4 space-y-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-4 py-3 text-sm font-medium uppercase tracking-wide hover:bg-gray-50 hover:text-[#C89B3C] rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/dashboard" className="block px-4 py-3 text-sm font-medium uppercase tracking-wide hover:bg-gray-50 hover:text-[#C89B3C] rounded-lg transition-colors">
                My Account
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
